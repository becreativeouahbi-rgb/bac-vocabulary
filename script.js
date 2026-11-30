
const categories = {
    1: {
        name: "Science, Technology and Environment",
        color: "#e4ecdf",
        vocabulary: [
            "Research",
            "Diagnose",
            "Innovation",
            "Prototype",
            "Sensors",
            "Artificial intelligence",
            "Drought",
            "Emissions",
            "Sustainable",
            "Pollution"
        ],
        question: "Can artificial intelligence make our lives easier? How?"
    },

    2: {
        name: "Society, Equality and Human Development",
        color: "#f5e2e8",
        vocabulary: [
            "Poverty",
            "Income",
            "Vulnerable",
            "Literacy",
            "Confidence",
            "Equality",
            "Responsibilities",
            "Treatment",
            "Emergency",
            "Transfusion"
        ],
        question: "Why is education important for young people?"
    },

    3: {
        name: "Culture, Globalisation and Social Engagement",
        color: "#ebe2f3",
        vocabulary: [
            "Culture",
            "Customs",
            "Migration",
            "Identity",
            "Hospitality",
            "Voluntary",
            "Community",
            "Solidarity",
            "Employment",
            "Workforce"
        ],
        question: "What can we learn from other cultures?"
    }
};

let selectedCategory = null;

function selectCategory(categoryId) {

    selectedCategory = categoryId;

    const category = categories[categoryId];

    document.getElementById("selected-category").textContent =
        category.name;

    const vocabularyPanel =
        document.getElementById("vocabulary-panel");

    vocabularyPanel.style.background = category.color;

    vocabularyPanel.innerHTML = `
        <h3>Vocabulary Reminder</h3>
        <p>Try to use at least five familiar words during your conversation.</p>

        <div class="vocabulary-tags">
            ${category.vocabulary.map(word =>
                `<span class="vocabulary-tag">${word}</span>`
            ).join("")}
        </div>
    `;

    document.getElementById("chat-container").innerHTML = `
        <h3>Vocabulary Practice Partner</h3>

        <div class="chat-message bot-message">
            <strong>Practice Partner ♡</strong>
            <p>Hello! Welcome to your fluency practice.</p>
            <p>Don't worry about making mistakes. Just try your best and express your ideas.</p>
            <p>${category.question}</p>
        </div>
    `;

    document.getElementById("student-answer").value = "";

    document.getElementById("student-answer").disabled = false;

    document.getElementById("send-button").disabled = false;

    document.querySelectorAll(".category-card").forEach(card => {
        card.classList.remove("active-category");
    });

    document.querySelectorAll(".category-card")[categoryId - 1]
        .classList.add("active-category");

    document.getElementById("practice").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("send-button").addEventListener("click", function () {

    const answerBox = document.getElementById("student-answer");
    const answer = answerBox.value.trim();

    if (!answer || !selectedCategory) {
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
