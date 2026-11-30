
let sessionTimer = null;
let sessionDeadline = 0;
let remainingSeconds = 300;
let sessionActive = false;
let answersGiven = 0;
let usedVocabulary = new Set();

const durationSelect =
    document.getElementById("session-duration");

const startButton =
    document.getElementById("start-session");

const endButton =
    document.getElementById("end-session");

const timerDisplay =
    document.getElementById("timer-display");

const answerInput =
    document.getElementById("student-answer");

const sendButton =
    document.getElementById("send-button");

function updateTimerDisplay() {

    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

    timerDisplay.classList.toggle(
        "timer-warning",
        sessionActive && remainingSeconds <= 60
    );
}

function updateProgress() {

    const count = usedVocabulary.size;

    document.getElementById("words-used-count")
        .textContent = count + " / 5";

    document.getElementById("answers-count")
        .textContent = answersGiven;

    document.getElementById("vocabulary-progress")
        .style.width = Math.min(count / 5 * 100, 100) + "%";

    const message =
        document.getElementById("progress-message");

    if (count === 0) {
        message.textContent =
            "Your vocabulary journey starts here.";
    } else if (count < 5) {
        message.textContent =
            "Great progress! Try using " +
            (5 - count) +
            " more target words.";
    } else {
        message.textContent =
            "Wonderful! You have reached your vocabulary goal.";
    }
}

function resetSession() {

    clearInterval(sessionTimer);

    sessionActive = false;
    answersGiven = 0;
    usedVocabulary.clear();

    remainingSeconds =
        Number(durationSelect.value) * 60;

    durationSelect.disabled = false;
    startButton.disabled = !selectedTopic;
    endButton.disabled = true;

    answerInput.disabled = true;
    sendButton.disabled = true;

    document.getElementById("session-feedback")
        .hidden = true;

    document.getElementById("session-status")
        .textContent = selectedTopic
            ? "Ready? Start your fluency session."
            : "Select a conversation topic to get started.";

    updateTimerDisplay();
    updateProgress();
}

function startSession() {

    if (!selectedCategory || !selectedTopic || sessionActive) {
        return;
    }

    selectTopic(selectedTopic);

    resetSession();

    sessionActive = true;

    remainingSeconds =
        Number(durationSelect.value) * 60;

    sessionDeadline =
        Date.now() + remainingSeconds * 1000;

    durationSelect.disabled = true;
    startButton.disabled = true;
    endButton.disabled = false;

    answerInput.disabled = false;
    sendButton.disabled = false;

    document.getElementById("session-status")
        .textContent = "Your fluency session is in progress.";

    updateTimerDisplay();

    sessionTimer = setInterval(function () {

        remainingSeconds = Math.max(
            0,
            Math.ceil((sessionDeadline - Date.now()) / 1000)
        );

        updateTimerDisplay();

        if (remainingSeconds === 0) {
            endSession();
        }

    }, 250);

    answerInput.focus();
}

function trackVocabulary(answer) {

    if (!sessionActive || !selectedTopic) {
        return;
    }

    const words = Object.keys(
        vocabularyDatabase[selectedCategory][selectedTopic].words
    );

    const normalise = text =>
        text.toLowerCase()
            .replace(/[^a-z0-9\s]/g, " ")
            .replace(/\s+/g, " ")
            .trim();

    const cleanAnswer = " " + normalise(answer) + " ";

    words.forEach(function (word) {

        const target = " " + normalise(word) + " ";

        if (cleanAnswer.includes(target)) {
            usedVocabulary.add(word);
        }

    });

    answersGiven++;

    updateProgress();
}

function endSession() {

    if (!sessionActive) {
        return;
    }

    clearInterval(sessionTimer);

    sessionActive = false;

    remainingSeconds = Math.max(
        0,
        Math.ceil((sessionDeadline - Date.now()) / 1000)
    );

    updateTimerDisplay();

    answerInput.disabled = true;
    sendButton.disabled = true;

    startButton.disabled = false;
    endButton.disabled = true;
    durationSelect.disabled = false;

    document.getElementById("session-status")
        .textContent = "Session completed. Well done!";

    const elapsed =
        Number(durationSelect.value) * 60 - remainingSeconds;

    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;

    const feedback =
        document.getElementById("session-feedback");

    feedback.hidden = false;

    feedback.innerHTML = `
        <h3>Session Complete! ♡</h3>

        <p>Well done for taking time to practise your English.</p>

        <p><strong>Topic:</strong> ${selectedTopic}</p>

        <p><strong>Practice time:</strong>
        ${minutes} min ${seconds} sec</p>

        <p><strong>Answers submitted:</strong>
        ${answersGiven}</p>

        <p><strong>Target vocabulary detected:</strong>
        ${usedVocabulary.size}</p>

        <h4>Your vocabulary</h4>

        <p>${usedVocabulary.size > 0
            ? Array.from(usedVocabulary).join(", ")
            : "No target words detected yet."}</p>

        <p>${usedVocabulary.size >= 5
            ? "Congratulations! You reached your vocabulary target."
            : "Next time, try to include more familiar vocabulary in your answers."}</p>

        <p>Complete the self-assessment below to reflect on your progress.</p>

        <button onclick="document.getElementById('reflection').scrollIntoView({behavior:'smooth'})">
            Continue to Self-Assessment →
        </button>
    `;

    feedback.scrollIntoView({
        behavior: "smooth"
    });
}

durationSelect.addEventListener("change", function () {

    if (!sessionActive) {
        remainingSeconds =
            Number(durationSelect.value) * 60;

        updateTimerDisplay();
    }
});

startButton.addEventListener("click", startSession);

endButton.addEventListener("click", endSession);

const originalSelectCategory = selectCategory;

selectCategory = function (categoryId) {

    if (sessionActive &&
        !confirm("Changing category will end your current session. Continue?")) {
        return;
    }

    originalSelectCategory(categoryId);

    resetSession();
};

const originalSelectTopic = selectTopic;

selectTopic = function (topic) {

    if (sessionActive &&
        !confirm("Changing topic will end your current session. Continue?")) {

        document.getElementById("topic-select").value =
            selectedTopic;

        return;
    }

    originalSelectTopic(topic);

    resetSession();
};

sendButton.addEventListener("click", function () {

    if (sessionActive && answerInput.value.trim()) {
        trackVocabulary(answerInput.value.trim());
    }

}, true);

resetSession();
