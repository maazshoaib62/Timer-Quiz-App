const quizData = [
    { question: "What is the capital of Pakistan?", options: ["Karachi", "Lahore", "Islamabad", "Peshawar"], answer: "Islamabad" },
    { question: "Which is the national flower of Pakistan?", options: ["Rose", "Jasmine", "Sunflower", "Tulip"], answer: "Jasmine" },
    { question: "When did Pakistan become independent?", options: ["1945", "1947", "1950", "1939"], answer: "1947" },
    { question: "Who was the founder of Pakistan?", options: ["Allama Iqbal", "Liaquat Ali Khan", "Muhammad Ali Jinnah", "Benazir Bhutto"], answer: "Muhammad Ali Jinnah" },
    { question: "What is the national language of Pakistan?", options: ["Urdu", "Punjabi", "Pashto", "English"], answer: "Urdu" },
    { question: "Which is the highest mountain in Pakistan?", options: ["K2", "Nanga Parbat", "Mount Everest", "Broad Peak"], answer: "K2" },
    { question: "Which ocean is Pakistan located on?", options: ["Atlantic", "Arctic", "Indian", "Pacific"], answer: "Indian" },
    { question: "Which city is known as the City of Lights?", options: ["Lahore", "Karachi", "Islamabad", "Multan"], answer: "Karachi" },
    { question: "What currency is used in Pakistan?", options: ["Rupee", "Taka", "Dollar", "Dinar"], answer: "Rupee" },
    { question: "Who wrote the national anthem of Pakistan?", options: ["Hafeez Jullundhri", "Faiz Ahmed Faiz", "Ahmed Faraz", "Allama Iqbal"], answer: "Hafeez Jullundhri" }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 20;
let timerInterval;

const timerEl = document.getElementById('time');
const questionEl = document.querySelector('.question');
const optionsEl = document.querySelector('.options');
const resultEl = document.querySelector('.result');
const scoreEl = document.getElementById('score');
const restartBtn = document.querySelector('.restart-btn');
const currentEl = document.getElementById('current');
const totalEl = document.getElementById('total');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

totalEl.textContent = quizData.length;

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft;
        if (timeLeft === 0) {
            clearInterval(timerInterval);
            autoNextQuestion();
        }
    }, 1000);
}

function loadQuestion() {
    if (currentQuestion >= quizData.length) {
        endQuiz();
        return;
    }

    clearInterval(timerInterval);
    timeLeft = 20;
    timerEl.textContent = timeLeft;
    startTimer();

    const currentQuiz = quizData[currentQuestion];
    questionEl.textContent = currentQuiz.question;
    optionsEl.innerHTML = '';
    currentEl.textContent = currentQuestion + 1;

    currentQuiz.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('option');
        button.textContent = option;
        button.onclick = () => {
            checkAnswer(option);
        };
        optionsEl.appendChild(button);
    });

    prevBtn.disabled = currentQuestion === 0;
    nextBtn.disabled = currentQuestion === quizData.length - 1;
}

function checkAnswer(selected) {
    const correct = quizData[currentQuestion].answer;
    if (selected === correct) {
        score++;
        scoreEl.textContent = score;
    }
    autoNextQuestion();
}

function autoNextQuestion() {
    currentQuestion++;
    loadQuestion();
}

function endQuiz() {
    clearInterval(timerInterval);
    questionEl.style.display = 'none';
    optionsEl.style.display = 'none';
    document.querySelector('.navigation').style.display = 'none';
    resultEl.style.display = 'block';
    restartBtn.style.display = 'block';
}

restartBtn.addEventListener('click', () => {
    currentQuestion = 0;
    score = 0;
    scoreEl.textContent = score;
    questionEl.style.display = 'block';
    optionsEl.style.display = 'flex';
    document.querySelector('.navigation').style.display = 'flex';
    resultEl.style.display = 'none';
    restartBtn.style.display = 'none';
    loadQuestion();
});

prevBtn.addEventListener('click', () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    }
});

loadQuestion();
