
let completedReport = null;

async function generateAIFeedback(report, history) {

    if (!history.some(item => item.role === "user")) {
        report.aiFeedback = "Not enough conversation to provide feedback.";
        return;
    }

    reportButton.disabled = true;

    reportStatus.textContent =
        "Your Practice Partner is preparing your feedback...";

    try {

        const response = await fetch("/.netlify/functions/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                topic: report.topic,
                vocabulary: report.words.join(", "),
                history: history.slice(-12),
                mode: "feedback"
            })
        });

        const data = await response.json();

        if (!response.ok || !data.reply) {
            throw new Error("Feedback unavailable");
        }

        report.aiFeedback = data.reply.replace(/\*\*/g, "");

    } catch (error) {

        report.aiFeedback =
            "AI feedback is temporarily unavailable. Please complete your self-assessment.";

    } finally {

        if (completedReport === report) {

            reportButton.disabled = false;

            reportStatus.style.whiteSpace = "pre-wrap";

            reportStatus.textContent =
                "YOUR PERSONALISED FEEDBACK\n\n" +
                report.aiFeedback +
                "\n\nComplete your reflection before downloading your report.";
        }
    }
}


const reportButton =
    document.getElementById("download-report");

const reportStatus =
    document.getElementById("report-status");

const assessmentQuestions = [
    "I used at least five vocabulary words.",
    "I answered using complete sentences.",
    "I expressed my own ideas and opinions.",
    "I understood most of the questions."
];

function getRadioValue(name) {

    const selected = document.querySelector(
        `input[name="${name}"]:checked`
    );

    return selected ? selected.value : "Not answered";
}

function clearReflection() {

    document.querySelectorAll(
        "#reflection input[type='radio']"
    ).forEach(input => {
        input.checked = false;
    });

    document.getElementById("learning-goal").value = "";

    completedReport = null;

    reportButton.disabled = true;

    reportStatus.textContent =
        "Complete a fluency session to unlock your practice report.";
}

const reportPreviousReset = resetSession;

resetSession = function () {

    reportPreviousReset();

    clearReflection();
};

const reportPreviousEnd = endSession;

endSession = function () {

    if (!sessionActive) return;

    reportPreviousEnd();

    const elapsed =
        Number(durationSelect.value) * 60 -
        remainingSeconds;

    completedReport = {
        date: new Date().toLocaleDateString("en-GB"),
        category: categories[selectedCategory].name,
        topic: selectedTopic,
        duration: elapsed,
        answers: answersGiven,
        words: Array.from(usedVocabulary)
    };

    reportButton.disabled = false;

    reportStatus.textContent =
        "Your session report is ready. Complete your reflection before downloading.";
    generateAIFeedback(completedReport, aiHistory.slice());
};

endButton.removeEventListener(
    "click",
    reportPreviousEnd
);

endButton.addEventListener(
    "click",
    endSession
);

reportButton.addEventListener("click", function () {

    if (!completedReport) return;

    const report = completedReport;

    const minutes = Math.floor(report.duration / 60);
    const seconds = report.duration % 60;

    const assessment = assessmentQuestions.map(
        (question, index) =>
            question + "\nAnswer: " +
            getRadioValue("assessment" + (index + 1))
    ).join("\n\n");

    const confidence = getRadioValue("confidence");

    const goal = document.getElementById(
        "learning-goal"
    ).value.trim();

    const content = `
THE VOCABULARY STUDIO
Vocabulary Practice Partner
Strand 4 - Fluency Development

========================================

STUDENT PRACTICE REPORT

Date: ${report.date}

Category: ${report.category}

Topic: ${report.topic}

Practice time: ${minutes} min ${seconds} sec

Answers submitted: ${report.answers}

Target vocabulary detected: ${report.words.length}

Vocabulary goal: ${
    report.words.length >= 5
        ? "Achieved"
        : "Not yet achieved"
}

VOCABULARY DETECTED

${report.words.length
    ? report.words.join(", ")
    : "No target words detected."}

========================================
PERSONALISED AI FEEDBACK

${report.aiFeedback || "No AI feedback available."}

========================================
SELF-ASSESSMENT

${assessment}

Confidence level: ${confidence}

MY NEXT LEARNING GOAL

${goal || "Not completed"}

========================================

Keep practising. Every conversation is a
step towards greater confidence.

The Vocabulary Studio

Note: Vocabulary detection measures word
matches, not grammatical accuracy or
correct contextual usage.
`;

    const file = new Blob(
        [content],
        { type: "text/plain;charset=utf-8" }
    );

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;
    link.download = "My-Vocabulary-Practice-Report.txt";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);

    reportStatus.textContent =
        "Your practice report has been prepared for download.";
});

document.getElementById("new-practice")
    .addEventListener("click", function () {

        if (sessionActive &&
            !confirm("Leave your current session?")) {
            return;
        }

        if (selectedCategory) {
            selectCategory(selectedCategory);
        } else {
            resetSession();
        }

        document.getElementById("categories")
            .scrollIntoView({
                behavior: "smooth"
            });
    });

