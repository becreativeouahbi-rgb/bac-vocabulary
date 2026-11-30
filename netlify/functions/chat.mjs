

export default async function handler(request) {

    const json = (data, status = 200) =>
        new Response(JSON.stringify(data), {
            status,
            headers: {
                "Content-Type": "application/json",
                "Cache-Control": "no-store"
            }
        });

    if (request.method !== "POST") {
        return json({ status: "Vocabulary Studio AI is online" });
    }

    try {

        const apiKey = process.env.OPENROUTER_API_KEY;

        if (!apiKey) {
            return json({ error: "API key not configured." }, 500);
        }

        const raw = await request.text();

        if (raw.length > 20000) {
            return json({ error: "Request too long." }, 400);
        }

        const body = JSON.parse(raw);

        const topic = String(body.topic || "General conversation").slice(0, 200);
        const vocabulary = String(body.vocabulary || "").slice(0, 4000);
        const message = String(body.message || "").slice(0, 2000);
        const mode = body.mode || "conversation";

        const history = Array.isArray(body.history)
            ? body.history.slice(-12)
                .filter(item => ["user", "assistant"].includes(item.role))
                .map(item => ({
                    role: item.role,
                    content: String(item.content || "").slice(0, 2000)
                }))
            : [];

        const systemPrompt = `
You are the Vocabulary Practice Partner at The Vocabulary Studio.

You support Strand 4: Fluency Development, inspired by Paul Nation's Four Strands of language learning.

The learner is practising English at beginner to lower-intermediate level.

Selected topic: ${topic}

Familiar vocabulary: ${vocabulary}

YOUR RULES:

- Use simple, natural English.
- Ask only one question at a time.
- Adapt your questions to the learner's previous answers.
- Encourage complete sentences.
- Encourage opinions, explanations and examples.
- Recycle familiar vocabulary.
- Do not introduce difficult new vocabulary.
- Be friendly, supportive and encouraging.
- Correct important mistakes gently.
- Do not correct every mistake.
- Do not turn the conversation into a grammar lesson.
- Keep normal replies under 60 words.
- Stay focused on the selected educational topic.
- Do not request personal information.

If the learner needs help, offer a simple hint,
a sentence starter or a simpler question.

If asked for final feedback, provide:

1. Familiar vocabulary used correctly.
2. Two or three positive comments.
3. One or two important mistakes with corrections,
   if present.
4. One simple suggestion for improvement.

Base feedback only on the actual conversation.
Do not invent mistakes or achievements.
`;

        const instruction = mode === "feedback"
            ? "Give the learner their final session feedback."
            : message || "Start the conversation with one simple question.";

        const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json",
                    "X-Title": "Vocabulary Studio"
                },
                body: JSON.stringify({
                    model: "google/gemini-3.1-flash-lite",
                    messages: [
                        {
                            role: "system",
                            content: systemPrompt
                        },
                        ...history,
                        {
                            role: "user",
                            content: instruction
                        }
                    ],
                    temperature: 0.7,
                    max_tokens: mode === "feedback" ? 500 : 200
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return json({
                error: "OpenRouter request failed.",
                providerStatus: response.status
            }, 502);
        }

        const reply = data.choices?.[0]?.message?.content;

        if (!reply) {
            return json({ error: "No AI response received." }, 502);
        }

        return json({ reply });

    } catch (error) {

        return json({
            error: "Unable to complete the AI request."
        }, 500);

    }
}
