/* French Christmas Challenge — quiz data and interface logic */
"use strict";

const questions = [
  {
    question: "What is the capital of France?",
    answers: ["Guyancourt", "Aubevoye", "Paris"],
    correct: 2
  },
  {
    question: "What is the famous French bread called?",
    answers: ["Pita bread", "Baguette", "Naan bread"],
    correct: 1
  },
  {
    question: "Where does Camembert cheese come from?",
    answers: ["Normandy", "Brittany", "Alsace"],
    correct: 0
  },
  {
    question: "What does the sentence “Le sandwich est mon plat préféré” mean?",
    answers: [
      "A sandwich is my favourite meal.",
      "I can eat sandwiches every day.",
      "Sandwiches are only for snacks."
    ],
    correct: 0
  },
  {
    question: "How do you say “I would like a perfect tea” in French?",
    answers: [
      "Je veux un thé parfait.",
      "Je voudrais un thé parfait.",
      "J'ai un thé parfait."
    ],
    correct: 1
  },
  {
    question: "What does the sentence “Les Français adorent porter la barbe” mean?",
    answers: [
      "French people love wearing hats.",
      "French people love growing beards.",
      "French people hate shaving."
    ],
    correct: 1
  },
  {
    question: "How do you say “Sometimes, Indian women can be rude” in French?",
    answers: [
      "Parfois, les femmes indiennes peuvent être désagréables.",
      "Les femmes indiennes sont toujours gentilles.",
      "Les femmes indiennes aiment voyager."
    ],
    correct: 0
  },
  {
    question: "What does the sentence “Duolingo est toujours content” mean?",
    answers: [
      "Duolingo is always happy.",
      "Duolingo is always tired.",
      "Duolingo is always hungry."
    ],
    correct: 0
  }
];

const elements = {
  welcome: document.getElementById("welcomeScreen"),
  quiz: document.getElementById("quizScreen"),
  result: document.getElementById("resultScreen"),
  start: document.getElementById("startButton"),
  quit: document.getElementById("quitButton"),
  question: document.getElementById("questionText"),
  answers: document.getElementById("answerList"),
  progressCopy: document.getElementById("progressCopy"),
  progressTrack: document.getElementById("progressTrack"),
  progressFill: document.getElementById("progressFill"),
  liveScore: document.getElementById("liveScore"),
  feedback: document.getElementById("feedbackPanel"),
  feedbackIcon: document.getElementById("feedbackIcon"),
  feedbackTitle: document.getElementById("feedbackTitle"),
  feedbackMessage: document.getElementById("feedbackMessage"),
  continue: document.getElementById("continueButton"),
  finalPercent: document.getElementById("finalPercent"),
  resultCount: document.getElementById("resultCount"),
  resultMessage: document.getElementById("resultMessage"),
  playAgain: document.getElementById("playAgainButton"),
  backHome: document.getElementById("backHomeButton"),
  homeBrand: document.getElementById("homeBrand"),
  toast: document.getElementById("toast")
};

let currentQuestion = 0;
let score = 0;
let answered = false;
let toastTimeout;

/** Show one screen and hide the others. */
function showScreen(screenName) {
  elements.welcome.hidden = screenName !== "welcome";
  elements.quiz.hidden = screenName !== "quiz";
  elements.result.hidden = screenName !== "result";
}

/** Start a fresh run of the quiz. */
function startQuiz() {
  currentQuestion = 0;
  score = 0;
  answered = false;
  elements.liveScore.textContent = "0";
  showScreen("quiz");
  renderQuestion();
}

/** Render the current question and its three answer buttons. */
function renderQuestion() {
  const item = questions[currentQuestion];
  answered = false;

  elements.progressCopy.textContent = `QUESTION ${currentQuestion + 1} / ${questions.length}`;
  elements.progressFill.style.width = `${(currentQuestion / questions.length) * 100}%`;
  elements.progressTrack.setAttribute("aria-valuenow", String(currentQuestion));
  elements.question.textContent = item.question;
  elements.answers.replaceChildren();
  elements.feedback.hidden = true;
  elements.feedback.classList.remove("is-wrong");
  elements.continue.disabled = true;
  elements.continue.innerHTML = currentQuestion === questions.length - 1
    ? 'See my result <span aria-hidden="true">→</span>'
    : 'Continue <span aria-hidden="true">→</span>';

  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.setAttribute("aria-label", `Option ${String.fromCharCode(65 + index)}: ${answer}`);

    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + index);

    const label = document.createElement("span");
    label.textContent = answer;

    button.append(letter, label);
    button.addEventListener("click", () => selectAnswer(index));
    elements.answers.append(button);
  });
}

/** Lock the selected answer, update the score, and show feedback. */
function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const item = questions[currentQuestion];
  const buttons = [...elements.answers.querySelectorAll("button")];
  const isCorrect = selectedIndex === item.correct;

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.correct) button.classList.add("correct");
    if (index === selectedIndex && !isCorrect) button.classList.add("incorrect");
    if (index === selectedIndex) button.classList.add("selected");
  });

  if (isCorrect) {
    score += 1;
    elements.liveScore.textContent = String(score);
    elements.feedback.classList.remove("is-wrong");
    elements.feedbackIcon.textContent = "✓";
    elements.feedbackTitle.textContent = "Brilliant! That's correct.";
    elements.feedbackMessage.textContent = "You're on a roll — keep it up! ✨";
    elements.feedback.classList.add("correct-pop");
  } else {
    elements.feedback.classList.add("is-wrong");
    elements.feedbackIcon.textContent = "↗";
    elements.feedbackTitle.textContent = "Good try! Keep learning.";
    elements.feedbackMessage.textContent = `The correct answer is: ${item.answers[item.correct]}`;
    elements.feedback.classList.remove("correct-pop");
  }

  elements.feedback.hidden = false;
  elements.continue.disabled = false;
  elements.progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  elements.progressTrack.setAttribute("aria-valuenow", String(currentQuestion + 1));
}

/** Move to the next question or show the final score. */
function continueQuiz() {
  if (!answered) return;
  currentQuestion += 1;

  if (currentQuestion < questions.length) {
    renderQuestion();
  } else {
    showResults();
  }
}

/** Calculate and display the final percentage and matching message. */
function showResults() {
  const percentage = Math.round((score / questions.length) * 100);
  let message;

  if (percentage <= 39) {
    message = "Keep practising! You can do it!";
  } else if (percentage <= 69) {
    message = "Good effort! You're making progress!";
  } else if (percentage <= 89) {
    message = "Great job! You're almost a French expert!";
  } else {
    message = "Excellent! You're a French Christmas champion!";
  }

  elements.finalPercent.textContent = `${percentage}%`;
  elements.resultCount.textContent = `${score} correct ${score === 1 ? "answer" : "answers"} out of ${questions.length}`;
  elements.resultMessage.textContent = message;
  showScreen("result");
}

/** Return to the welcome screen. */
function goHome() {
  showScreen("welcome");
}

/** Small accessible toast used when leaving a quiz in progress. */
function showToast(message) {
  window.clearTimeout(toastTimeout);
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  toastTimeout = window.setTimeout(() => elements.toast.classList.remove("show"), 1800);
}

elements.start.addEventListener("click", startQuiz);
elements.continue.addEventListener("click", continueQuiz);
elements.playAgain.addEventListener("click", startQuiz);
elements.backHome.addEventListener("click", goHome);
elements.homeBrand.addEventListener("click", (event) => {
  event.preventDefault();
  goHome();
});
elements.quit.addEventListener("click", () => {
  goHome();
  showToast("Quiz paused — come back anytime!");
});

// Keyboard support: Escape returns to the home screen.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !elements.quiz.hidden) goHome();
});
