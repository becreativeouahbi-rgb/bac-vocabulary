
const categories = {
    1: {
        name: "Science, Technology and Environment",
        color: "#e4ecdf"
    },
    2: {
        name: "Society, Equality and Human Development",
        color: "#f5e2e8"
    },
    3: {
        name: "Culture, Globalisation and Social Engagement",
        color: "#ebe2f3"
    }
};

let selectedCategory = null;
let selectedTopic = null;

function selectCategory(categoryId) {

    selectedCategory = categoryId;

    const category = categories[categoryId];
    const topics = Object.keys(vocabularyDatabase[categoryId]);

    document.getElementById("selected-category").textContent =
        category.name;

    const panel = document.getElementById("vocabulary-panel");

    panel.style.background = category.color;

    panel.innerHTML = `
        <h3>Choose Your Topic</h3>

        <select id="topic-select" onchange="selectTopic(this.value)">
            <option value="">Select a topic...</option>
            ${topics.map(topic =>
                `<option value="${topic}">${topic}</option>`
            ).join("")}
        </select>

        <div id="topic-vocabulary"></div>
    `;

    selectedTopic = null;

    document.getElementById("chat-container").innerHTML = `
        <h3>Vocabulary Practice Partner</h3>
        <p>Please select a topic to begin your conversation.</p>
    `;

    document.getElementById("student-answer").value = "";
    document.getElementById("student-answer").disabled = true;
    document.getElementById("send-button").disabled = true;

    document.querySelectorAll(".category-card").forEach(card => {
        card.classList.remove("active-category");
    });

    document.querySelectorAll(".category-card")[categoryId - 1]
        .classList.add("active-category");

    document.getElementById("practice").scrollIntoView({
        behavior: "smooth"
    });
}

function selectTopic(topic) {

    selectedTopic = topic;

    const vocabularyArea =
        document.getElementById("topic-vocabulary");

    document.getElementById("student-answer").value = "";

    if (!topic) {
        vocabularyArea.innerHTML = "";

        document.getElementById("chat-container").innerHTML = `
            <h3>Vocabulary Practice Partner</h3>
            <p>Please select a topic to begin.</p>
        `;

        document.getElementById("student-answer").disabled = true;
        document.getElementById("send-button").disabled = true;

        return;
    }

    const topicData =
        vocabularyDatabase[selectedCategory][topic];

    vocabularyArea.innerHTML = `
        <details class="vocabulary-details">
            <summary>
                Vocabulary Reminder
                (${Object.keys(topicData.words).length} words)
            </summary>

            <p>Click a familiar word to reveal its meaning.</p>

            <div class="vocabulary-tags" id="word-tags"></div>

            <div id="word-definition">
                Select a word to see its definition.
            </div>
        </details>
    `;

    Object.keys(topicData.words).forEach(word => {

        const button = document.createElement("button");

        button.className = "vocabulary-tag";
        button.textContent = word;

        button.addEventListener("click", function () {

            document.getElementById("word-definition").textContent =
                word + " — " + topicData.words[word];

            document.querySelectorAll(".vocabulary-tag").forEach(tag => {
                tag.classList.remove("selected-word");
            });

            button.classList.add("selected-word");
        });

        document.getElementById("word-tags").appendChild(button);
    });

    document.getElementById("chat-container").innerHTML = `
        <h3>Vocabulary Practice Partner</h3>

        <div class="chat-message bot-message">
            <strong>Practice Partner ♡</strong>

            <p>Hello! Welcome to your fluency practice.</p>

            <p>Try to use familiar vocabulary and express your own ideas.</p>

            <p>${topicData.question}</p>
        </div>
    `;

    document.getElementById("student-answer").disabled = false;
    document.getElementById("send-button").disabled = false;
}

document.getElementById("send-button").addEventListener("click", function () {

    const answerBox = document.getElementById("student-answer");
    const answer = answerBox.value.trim();

    if (!answer || !selectedCategory || !selectedTopic) {
        return;
    }

    const message = document.createElement("div");
    message.className = "chat-message student-message";

    const label = document.createElement("strong");
    label.textContent = "You";

    const paragraph = document.createElement("p");
    paragraph.textContent = answer;

    message.appendChild(label);
    message.appendChild(paragraph);

    document.getElementById("chat-container").appendChild(message);

    answerBox.value = "";
    answerBox.focus();
});
