
const quizData = {
    "Present Simple": [
        { q: "She ___ to school every day.", a: ["go", "goes", "going"], c: 1 },
        { q: "I ___ football on Sundays.", a: ["plays", "play", "playing"], c: 1 },
        { q: "He ___ like coffee.", a: ["don't", "doesn't", "isn't"], c: 1 },
        { q: "___ you speak English?", a: ["Do", "Does", "Are"], c: 0 },
        { q: "My mum ___ dinner every evening.", a: ["cook", "cooks", "cooking"], c: 1 },
        { q: "They ___ in London.", a: ["lives", "live", "living"], c: 1 },
        { q: "Tom ___ TV every night.", a: ["watch", "watches", "watching"], c: 1 },
        { q: "We ___ like rainy weather.", a: ["doesn't", "aren't", "don't"], c: 2 },
        { q: "___ she work here?", a: ["Do", "Does", "Is"], c: 1 },
        { q: "The sun ___ in the east.", a: ["rise", "rises", "rising"], c: 1 }
    ],

    "Present Continuous": [
        { q: "She ___ reading a book now.", a: ["is", "are", "am"], c: 0 },
        { q: "They ___ playing football.", a: ["is", "are", "am"], c: 1 },
        { q: "I ___ watching TV.", a: ["is", "are", "am"], c: 2 },
        { q: "He is ___ dinner.", a: ["cook", "cooks", "cooking"], c: 2 },
        { q: "We ___ studying English now.", a: ["is", "are", "am"], c: 1 },
        { q: "Look! The baby ___.", a: ["sleep", "is sleeping", "sleeps"], c: 1 },
        { q: "Are you ___ to music?", a: ["listen", "listens", "listening"], c: 2 },
        { q: "My friends ___ swimming.", a: ["is", "are", "am"], c: 1 },
        { q: "She isn't ___ now.", a: ["work", "works", "working"], c: 2 },
        { q: "___ he watching TV?", a: ["Are", "Is", "Am"], c: 1 }
    ],

    "Past Simple": [
        { q: "Yesterday I ___ to school.", a: ["go", "went", "gone"], c: 1 },
        { q: "She ___ a cake yesterday.", a: ["make", "made", "makes"], c: 1 },
        { q: "They ___ football last Sunday.", a: ["played", "play", "plays"], c: 0 },
        { q: "He ___ at home yesterday.", a: ["was", "were", "is"], c: 0 },
        { q: "We ___ a film last night.", a: ["watch", "watched", "watches"], c: 1 },
        { q: "Did you ___ your homework?", a: ["did", "do", "does"], c: 1 },
        { q: "She didn't ___ to school.", a: ["went", "go", "goes"], c: 1 },
        { q: "I ___ my friend yesterday.", a: ["see", "saw", "seen"], c: 1 },
        { q: "They ___ happy yesterday.", a: ["was", "were", "are"], c: 1 },
        { q: "___ he visit his grandma?", a: ["Did", "Does", "Was"], c: 0 }
    ],

    "Future Simple": [
        { q: "I ___ help you tomorrow.", a: ["will", "am", "was"], c: 0 },
        { q: "She ___ come to the party.", a: ["will", "does", "is"], c: 0 },
        { q: "They will ___ football.", a: ["played", "play", "plays"], c: 1 },
        { q: "He ___ be a doctor.", a: ["will", "is", "was"], c: 0 },
        { q: "I think it ___ rain tomorrow.", a: ["will", "does", "is"], c: 0 },
        { q: "We ___ travel next summer.", a: ["will", "are", "did"], c: 0 },
        { q: "Will you ___ me?", a: ["help", "helps", "helped"], c: 0 },
        { q: "She won't ___ late.", a: ["is", "be", "was"], c: 1 },
        { q: "___ they come tomorrow?", a: ["Do", "Will", "Are"], c: 1 },
        { q: "I ___ forget you.", a: ["won't", "don't", "didn't"], c: 0 }
    ],

    "Present Perfect": [
        { q: "I ___ finished my homework.", a: ["has", "have", "am"], c: 1 },
        { q: "She ___ visited London.", a: ["have", "has", "is"], c: 1 },
        { q: "They have ___ their lunch.", a: ["eat", "ate", "eaten"], c: 2 },
        { q: "He hasn't ___ the film.", a: ["see", "saw", "seen"], c: 2 },
        { q: "___ you ever been to Paris?", a: ["Have", "Has", "Did"], c: 0 },
        { q: "She has ___ her keys.", a: ["lose", "lost", "loses"], c: 1 },
        { q: "We ___ never seen snow.", a: ["has", "have", "are"], c: 1 },
        { q: "Has he finished? Yes, he ___.", a: ["has", "have", "did"], c: 0 },
        { q: "I have lived here ___ 2020.", a: ["for", "since", "ago"], c: 1 },
        { q: "She has worked here ___ five years.", a: ["since", "for", "ago"], c: 1 }
    ],

    "Past Continuous": [
        { q: "I ___ watching TV at 8 pm.", a: ["was", "were", "am"], c: 0 },
        { q: "They ___ playing football.", a: ["was", "were", "are"], c: 1 },
        { q: "She was ___ dinner.", a: ["cook", "cooked", "cooking"], c: 2 },
        { q: "We ___ sleeping when you called.", a: ["was", "were", "are"], c: 1 },
        { q: "___ he reading a book?", a: ["Was", "Were", "Is"], c: 0 },
        { q: "I wasn't ___ yesterday evening.", a: ["study", "studied", "studying"], c: 2 },
        { q: "What ___ you doing at 7 pm?", a: ["was", "were", "are"], c: 1 },
        { q: "The children ___ playing outside.", a: ["was", "were", "is"], c: 1 },
        { q: "It was ___ when we left.", a: ["rain", "rained", "raining"], c: 2 },
        { q: "He ___ working at that time.", a: ["was", "were", "is"], c: 0 }
    ],

    "Comparatives": [
        { q: "A lion is ___ than a cat.", a: ["big", "bigger", "biggest"], c: 1 },
        { q: "This book is ___ than that one.", a: ["interesting", "more interesting", "most interesting"], c: 1 },
        { q: "My bag is ___ than yours.", a: ["heavy", "heavier", "heaviest"], c: 1 },
        { q: "Today is ___ than yesterday.", a: ["hot", "hotter", "hottest"], c: 1 },
        { q: "A car is ___ than a bicycle.", a: ["fast", "faster", "fastest"], c: 1 },
        { q: "This test is ___ than the last one.", a: ["easy", "easier", "easiest"], c: 1 },
        { q: "Maths is ___ for me than English.", a: ["difficult", "more difficult", "most difficult"], c: 1 },
        { q: "My sister is ___ than me.", a: ["young", "younger", "youngest"], c: 1 },
        { q: "This is the ___ day of my life.", a: ["happy", "happier", "happiest"], c: 2 },
        { q: "A plane is ___ than a bus.", a: ["fast", "faster", "fastest"], c: 1 }
    ],

    "Have Got / Has Got": [
        { q: "I ___ got a new bike.", a: ["has", "have", "am"], c: 1 },
        { q: "She ___ got long hair.", a: ["have", "has", "is"], c: 1 },
        { q: "You ___ got a beautiful bag.", a: ["have", "has", "is"], c: 0 },
        { q: "He ___ got a new phone.", a: ["have", "has", "are"], c: 1 },
        { q: "___ you got a brother?", a: ["Has", "Are", "Have"], c: 2 },
        { q: "___ she got a pet?", a: ["Have", "Are", "Has"], c: 2 },
        { q: "We ___ got two cats.", a: ["has", "are", "have"], c: 2 },
        { q: "My mum ___ got green eyes.", a: ["have", "has", "are"], c: 1 },
        { q: "Have they got a car? Yes, they ___.", a: ["has", "have", "does"], c: 1 },
        { q: "He hasn't ___ a car.", a: ["has", "have", "got"], c: 2 },
        { q: "Has he got a bike? No, he ___.", a: ["haven't", "hasn't", "don't"], c: 1 },
        { q: "The children ___ got new toys.", a: ["has", "have", "is"], c: 1 }
    ],

    "Conditional Sentences": [
        { q: "If it rains, I ___ at home.", a: ["stay", "will stay", "stayed"], c: 1 },
        { q: "If you heat water to 100°C, it ___.", a: ["boils", "will boil", "boiled"], c: 0 },
        { q: "If I have time, I ___ you.", a: ["called", "will call", "calls"], c: 1 },
        { q: "If she studied harder, she ___ better marks.", a: ["gets", "will get", "would get"], c: 2 },
        { q: "If I were rich, I ___ a big house.", a: ["would buy", "will buy", "buy"], c: 0 },
        { q: "If you don't hurry, you ___ the bus.", a: ["miss", "will miss", "missed"], c: 1 },
        { q: "If he ___ early, he will catch the train.", a: ["leaves", "will leave", "left"], c: 0 },
        { q: "If I had a dog, I ___ it every day.", a: ["walk", "will walk", "would walk"], c: 2 },
        { q: "Plants die if they ___ water.", a: ["don't get", "won't get", "didn't get"], c: 0 },
        { q: "If we don't protect nature, the planet ___ in danger.", a: ["is", "will be", "would be"], c: 1 }
    ]
};


// ELEMENTS

const menuScreen = document.getElementById("menu-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionNumber = document.getElementById("question-number");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const timerElement = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");

const nextBtn = document.getElementById("next-btn");
const retryBtn = document.getElementById("retry-btn");
const backBtn = document.getElementById("back-btn");


// QUIZ VARIABLES

let selectedTopic = "";
let questions = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = 300;
let timerInterval = null;
let answered = false;


// SELECT TOPIC

document.querySelectorAll(".topic-card").forEach(button => {
    button.addEventListener("click", () => {
        selectedTopic = button.dataset.topic;
        startQuiz();
    });
});


// START QUIZ

function startQuiz() {
    clearInterval(timerInterval);

    questions = quizData[selectedTopic];
    currentQuestion = 0;
    score = 0;
    timeLeft = 300;

    menuScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    timerElement.textContent = "05:00";

    showQuestion();
    startTimer();
}


// TIMER - 5 MINUTES

function startTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        timerElement.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");

        if (timeLeft <= 0) {
            finishQuiz();
        }
    }, 1000);
}


// SHOW QUESTION

function showQuestion() {
    answered = false;

    const question = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    questionElement.textContent = question.q;

    progressBar.style.width =
        (currentQuestion / questions.length * 100) + "%";

    answersElement.innerHTML = "";

    nextBtn.disabled = true;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "FINISH QUIZ"
            : "NEXT QUESTION →";

    question.a.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        answersElement.appendChild(button);
    });
}


// SELECT ANSWER

function selectAnswer(index) {
    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];
    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === question.c) {
            button.classList.add("correct");
        }

        if (i === index && index !== question.c) {
            button.classList.add("wrong");
        }
    });

    if (index === question.c) {
        score++;
    }

    nextBtn.disabled = false;
}


// NEXT QUESTION

nextBtn.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
});


// FINISH QUIZ

function finishQuiz() {
    clearInterval(timerInterval);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    progressBar.style.width = "100%";

    document.getElementById("result-text").textContent =
        `Your result: ${score} / ${questions.length} correct answers!`;
}


// RETRY QUIZ

retryBtn.addEventListener("click", startQuiz);


// BACK TO MENU

backBtn.addEventListener("click", () => {
    clearInterval(timerInterval);

    resultScreen.classList.add("hidden");
    menuScreen.classList.remove("hidden");
});


// SECRET SNOWFLAKE GAME

let totalSnowflakes =
    Number(localStorage.getItem("totalSnowflakes")) || 0;

let snowflakeWinShown =
    localStorage.getItem("snowflakeWinShown") === "true";

const snowflake = document.getElementById("snowflake");
const snowflakeCounter = document.getElementById("snowflake-counter");
const winPopup = document.getElementById("win-popup");
const closePopup = document.getElementById("close-popup");


// UPDATE COUNTER

function updateSnowflakeCounter() {
    snowflakeCounter.textContent = `❄️ ${totalSnowflakes} / 50`;
}

updateSnowflakeCounter();


// SHOW SNOWFLAKE

function showSnowflake() {
    if (totalSnowflakes >= 50) return;

    const maxX = Math.max(0, window.innerWidth - 60);
    const maxY = Math.max(0, window.innerHeight - 100);

    snowflake.style.left = Math.random() * maxX + "px";
    snowflake.style.top = Math.random() * maxY + "px";

    snowflake.textContent = "❄️";
    snowflake.style.display = "block";

    setTimeout(() => {
        snowflake.style.display = "none";
    }, 2000);
}


// NEW SNOWFLAKE EVERY 15 SECONDS

setInterval(showSnowflake, 15000);


// CLICK SNOWFLAKE

snowflake.addEventListener("click", () => {
    if (totalSnowflakes >= 50) return;

    totalSnowflakes++;

    localStorage.setItem("totalSnowflakes", totalSnowflakes);

    updateSnowflakeCounter();

    snowflake.style.display = "none";

    if (totalSnowflakes >= 50 && !snowflakeWinShown) {
        snowflakeWinShown = true;

        localStorage.setItem("snowflakeWinShown", "true");

        winPopup.classList.remove("hidden");
    }
});


// CLOSE WIN POPUP

closePopup.addEventListener("click", () => {
    winPopup.classList.add("hidden");
});


// DARK / LIGHT THEME

const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
    const isDark = theme === "dark";

    document.body.classList.toggle("dark-theme", isDark);

    themeToggle.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";
}

// Завантаження збереженої теми

const savedTheme = localStorage.getItem("englishUpTheme") || "light";

applyTheme(savedTheme);

// Перемикання теми після натискання кнопки

themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark-theme");

    const newTheme = isDark ? "light" : "dark";

    applyTheme(newTheme);

    localStorage.setItem("englishUpTheme", newTheme);
});
