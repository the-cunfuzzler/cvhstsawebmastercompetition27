const path = window.location.pathname;

let quizData;
if (path.includes("practicalTools")) {
  quizData = [
    {
      question: "Which language runs in a web browser?",
      options: ["Java", "C", "Python", "JavaScript"],
      correct: 3
    },
    {
      question: "What does CSS stand for?",
      options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets"],
      correct: 1
    }
  ];
}

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const questionEl = document.getElementById("question-text");
const optionsEl = document.getElementById("options-container");
const quizEl = document.getElementById("quiz");

function loadQuestion() {
  selectedOption = null;
  const current = quizData[currentQuestion];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";
  current.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("quiz-option");
    btn.onclick = () => selectOption(btn, index);
    optionsEl.appendChild(btn);
  });
}

function selectOption(button, index) {
  document.querySelectorAll(".quiz-option").forEach(btn => btn.classList.remove("selected"));
  button.classList.add("selected");
  selectedOption = index;
}

function nextQuestion() {
  if (selectedOption === null) {
    alert("Please select an answer first.");
    return;
  }
  if (selectedOption === quizData[currentQuestion].correct) {
    score++;
  }
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    quizEl.innerHTML = `<h3>You scored ${score} out of ${quizData.length}!</h3>
                        <button id="next-btn" onclick="location.reload()">Restart Quiz</button>`;
  }
}

loadQuestion();
