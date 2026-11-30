
const conversationTopics = {

    "Science and Scientific Innovation": {
        questions: [
            "Why is scientific research important?",
            "How can medical inventions help people?",
            "Can you give an example of an important scientific innovation?",
            "What difficulties can scientists face?",
            "Would you like to become a scientist? Why?"
        ],
        simple: [
            "Why is science important?",
            "How can inventions help us?",
            "Can you name a useful invention?",
            "What problems do scientists have?",
            "Do you want to be a scientist? Why?"
        ],
        hints: [
            "Research, innovation, diagnose",
            "Accessibility, specialist, innovative",
            "Research, efficient, innovation",
            "Funding, determination, guarantees",
            "Academic, pursue, contributions"
        ]
    },

    "Technology and Artificial Intelligence": {
        questions: [
            "Can artificial intelligence make our lives easier? How?",
            "How can technology help people with disabilities?",
            "What are the advantages of using robots?",
            "Can technology create problems for workers?",
            "How do you imagine technology in the future?"
        ],
        simple: [
            "How can AI help us?",
            "How can technology help people?",
            "Why are robots useful?",
            "Can robots take people's jobs?",
            "What will technology be like in the future?"
        ],
        hints: [
            "Artificial intelligence, efficient, innovation",
            "Accessibility, sensors, independently",
            "Robotics, humanoid, advancement",
            "Replace, consequences, ethical",
            "Transform, ambitious, innovation"
        ]
    },

    "Environment and Sustainable Development": {
        questions: [
            "How can we protect the environment?",
            "What problems can drought cause?",
            "Why should we reduce harmful emissions?",
            "How can young people fight climate change?",
            "What sustainable practices can we adopt at home?"
        ],
        simple: [
            "How can we protect nature?",
            "What happens when there is no rain?",
            "Why is dirty air a problem?",
            "How can young people help the planet?",
            "How can we help nature at home?"
        ],
        hints: [
            "Pollution, sustainable, responsibility",
            "Drought, scarcity, water shortage",
            "Emissions, ecosystems, climate change",
            "Initiative, demonstrations, responsibility",
            "Resources, sustainable, practices"
        ]
    },

    "Poverty and Social Inequality": {
        questions: [
            "What problems can people living in poverty face?",
            "How can education reduce poverty?",
            "Why are some children forced to leave school?",
            "How can communities support vulnerable people?",
            "What can governments do to reduce inequality?"
        ],
        simple: [
            "What problems do poor people have?",
            "How can school help poor people?",
            "Why do some children leave school?",
            "How can we help people in need?",
            "How can governments help poor people?"
        ],
        hints: [
            "Poverty, income, conditions",
            "Opportunity, numeracy, independent",
            "Drop out, responsibilities, poverty",
            "Assistance, vulnerable, opportunities",
            "Income, exploitation, conditions"
        ]
    },

    "Education and Literacy": {
        questions: [
            "Why is education important for young people?",
            "How can literacy improve someone's life?",
            "What makes a good teacher?",
            "How can schools develop students' confidence?",
            "What would you change about education?"
        ],
        simple: [
            "Why is school important?",
            "Why is reading important?",
            "What is a good teacher like?",
            "How can teachers help students?",
            "How would you improve schools?"
        ],
        hints: [
            "Importance, achievement, confidence",
            "Literacy, access, self-reliant",
            "Encourage, critical thinking, confidence",
            "Encourage, achievement, intellectual",
            "Access, finance, technical assistance"
        ]
    },

    "Women and Gender Equality": {
        questions: [
            "Why should women and men have equal opportunities?",
            "What barriers can women face in education?",
            "How can society support women's success?",
            "Should men and women share responsibilities at home?",
            "Can you describe a successful woman who inspires you?"
        ],
        simple: [
            "Why should everyone have equal rights?",
            "What problems can girls face at school?",
            "How can we help women succeed?",
            "Should everyone help at home?",
            "Who is a woman you admire?"
        ],
        hints: [
            "Equality, opportunities, inequality",
            "Barriers, poverty, drop out",
            "Contributions, investing, equality",
            "Responsibilities, expectations, equality",
            "Determination, prestigious, success"
        ]
    },

    "Health and Lifestyle": {
        questions: [
            "How can people take care of their health?",
            "Why are sports activities important?",
            "How can technology help during medical emergencies?",
            "What healthy habits should students develop?",
            "How can healthcare improve in remote areas?"
        ],
        simple: [
            "How can we stay healthy?",
            "Why is exercise good?",
            "How can technology help sick people?",
            "What healthy things should students do?",
            "How can doctors help people far away?"
        ],
        hints: [
            "Health, environment, sports activities",
            "Confidence, disciplined, health",
            "Drones, emergency, transfusion",
            "Disciplined, health, sports activities",
            "Remote, delivery, treatment"
        ]
    },

    "Globalisation and Cultural Diversity": {
        questions: [
            "What can we learn from other cultures?",
            "Why is cultural diversity important?",
            "How can people overcome a language barrier?",
            "What Moroccan customs would you share with visitors?",
            "What challenges can people face in a new country?"
        ],
        simple: [
            "What can other cultures teach us?",
            "Why are different cultures important?",
            "How can we communicate in another language?",
            "What Moroccan traditions do you like?",
            "What problems can people have in a new country?"
        ],
        hints: [
            "Culture, customs, identity",
            "Communities, culture, identity",
            "Language barrier, fluent, integrate",
            "Hospitality, generosity, customs",
            "Culture shock, unfamiliar, adapting"
        ]
    },

    "Volunteering and Social Responsibility": {
        questions: [
            "How can volunteering help a community?",
            "Why should young people become volunteers?",
            "What voluntary activities would you enjoy?",
            "How can people protect endangered animals?",
            "What social project would you organise?"
        ],
        simple: [
            "How can volunteers help people?",
            "Why should young people volunteer?",
            "What volunteer work would you like to do?",
            "How can we protect animals?",
            "What project would you start to help people?"
        ],
        hints: [
            "Community, solidarity, cooperation",
            "Volunteer, development, well-being",
            "Voluntary, charities, conservation",
            "Endangered, conservation, cooperation",
            "Initiatives, community, development"
        ]
    },

    "Youth and Employment": {
        questions: [
            "Why do some young people find it difficult to get employment?",
            "What skills are important when looking for a job?",
            "Would you like to become an entrepreneur?",
            "How can education improve employment opportunities?",
            "What is your dream job and why?"
        ],
        simple: [
            "Why is finding a job sometimes difficult?",
            "What skills do workers need?",
            "Would you like to start a business?",
            "How can school help you find a job?",
            "What job would you like to have?"
        ],
        hints: [
            "Employment, opportunities, qualified",
            "Qualified, specialised, workforce",
            "Entrepreneurs, financially, technical assistance",
            "Opportunities, qualified, employment",
            "Employment, wages, specialised"
        ]
    }
};

let questionIndex = 0;

const hintButton = document.getElementById("hint-button");
const starterButton = document.getElementById("starter-button");
const simplifyButton = document.getElementById("simplify-button");
const helpPanel = document.getElementById("conversation-help");
const chatWindow = document.getElementById("chat-container");

function addPartnerMessage(text) {

    const message = document.createElement("div");
    message.className = "chat-message bot-message";

    const label = document.createElement("strong");
    label.textContent = "Practice Partner ♡";

    const paragraph = document.createElement("p");
    paragraph.textContent = text;

    message.appendChild(label);
    message.appendChild(paragraph);

    chatWindow.appendChild(message);

    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function updateConversationTools() {

    hintButton.disabled = !sessionActive;
    starterButton.disabled = !sessionActive;
    simplifyButton.disabled = !sessionActive;

    if (!sessionActive) {
        helpPanel.hidden = true;
    }
}

function showHelp(text) {

    helpPanel.textContent = text;
    helpPanel.hidden = false;
}

hintButton.addEventListener("click", function () {

    if (!sessionActive) return;

    const topic = conversationTopics[selectedTopic];

    showHelp(
        "Try using these familiar words: " +
        topic.hints[questionIndex]
    );
});

starterButton.addEventListener("click", function () {

    if (!sessionActive) return;

    const starters = [
        "In my opinion, ...",
        "I think that ... because ...",
        "One example is ...",
        "We can improve this by ...",
        "I believe that ..."
    ];

    showHelp(
        "Try starting your answer with: " +
        starters[questionIndex % starters.length]
    );
});

simplifyButton.addEventListener("click", function () {

    if (!sessionActive) return;

    const topic = conversationTopics[selectedTopic];

    showHelp(
        "Simpler question: " +
        topic.simple[questionIndex]
    );
});


let pendingReply = false;
let capturedAnswer = "";
let aiBusy = false;
let conversationVersion = 0;
let aiHistory = [];

function resetAIConversation() {
    conversationVersion++;
    aiHistory = [];
    aiBusy = false;
    pendingReply = false;
    capturedAnswer = "";
}

sendButton.addEventListener("click", function (event) {

    if (aiBusy) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
    }

    capturedAnswer = answerInput.value.trim();
    pendingReply = sessionActive && capturedAnswer !== "";

}, true);

sendButton.addEventListener("click", async function () {

    if (!pendingReply || !sessionActive || aiBusy) return;

    pendingReply = false;
    helpPanel.hidden = true;

    const topicName = selectedTopic;
    const topic = conversationTopics[topicName];
    const studentAnswer = capturedAnswer;
    const version = conversationVersion;

    if (!topic) return;

    aiBusy = true;
    sendButton.disabled = true;
    sendButton.textContent = "Thinking...";

    if (aiHistory.length === 0) {
        aiHistory.push({
            role: "assistant",
            content: topic.questions[questionIndex]
        });
    }

    const vocabulary = [
        ...new Set(
            topic.hints.join(",").split(",")
                .map(word => word.trim())
                .filter(Boolean)
        )
    ].join(", ");

    let reply;

    try {

        const response = await fetch(
            "/.netlify/functions/chat",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    topic: topicName,
                    vocabulary: vocabulary,
                    message: studentAnswer,
                    history: aiHistory.slice(-12),
                    mode: "conversation"
                })
            }
        );

        const data = await response.json();

        if (!response.ok || !data.reply) {
            throw new Error("AI unavailable");
        }

        reply = data.reply;

    } catch (error) {

        const nextIndex =
            (questionIndex + 1) % topic.questions.length;

        reply =
            "AI is temporarily unavailable. Let's continue with a practice question. " +
            topic.questions[nextIndex];

    } finally {

        if (version === conversationVersion) {

            aiBusy = false;
            sendButton.disabled = !sessionActive;
            sendButton.textContent = "Send Answer";

        }
    }

    if (
        version !== conversationVersion ||
        !sessionActive ||
        selectedTopic !== topicName
    ) return;

    questionIndex =
        (questionIndex + 1) % topic.questions.length;

    aiHistory.push({
        role: "user",
        content: studentAnswer
    });

    aiHistory.push({
        role: "assistant",
        content: reply
    });

    addPartnerMessage(reply);

});

answerInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();

        if (sessionActive && !aiBusy) {
            sendButton.click();
        }
    }
});

const previousStartSession = startSession;

startSession = function () {

    if (sessionActive) return;

    resetAIConversation();

    previousStartSession();

    if (!sessionActive) return;

    questionIndex = 0;
    helpPanel.hidden = true;
    sendButton.textContent = "Send Answer";

    updateConversationTools();
};

startButton.removeEventListener("click", previousStartSession);
startButton.addEventListener("click", startSession);

const previousResetSession = resetSession;

resetSession = function () {

    previousResetSession();

    resetAIConversation();

    questionIndex = 0;
    sendButton.textContent = "Send Answer";

    updateConversationTools();
};

const previousEndSession = endSession;

endSession = function () {

    conversationVersion++;
    aiBusy = false;
    pendingReply = false;

    previousEndSession();

    sendButton.textContent = "Send Answer";

    updateConversationTools();
};

endButton.removeEventListener("click", previousEndSession);
endButton.addEventListener("click", endSession);

updateConversationTools();

