import { quiz } from "./state/quiz.js";
import { startTimer, stopTimer } from "./state/timer.js";
import { getBestScore, updateBestScore } from "./state/highScore.js";
import { getQuestionUI, getStartUI, getResultUI } from "./templates.js";

const q = await quiz("./questions.json");
let currentQuestion = null;

function renderStart() {
  document.body.innerHTML = getStartUI();
  document.getElementById("start").onclick = () => renderQuestion();
}

function renderQuestion() {
  currentQuestion = q.getNextQues();
  if (!currentQuestion) {
    renderResult();
    return;
  }

  document.body.innerHTML = getQuestionUI(
    currentQuestion,
    q.getCurrentIndex(),
    q.getTotalQuestions(),
    10
  );

  const submitBtn = document.getElementById("submit");
  const radios = document.querySelectorAll('input[name="answer"]');

  radios.forEach((radio) => {
    radio.onchange = () => {
      submitBtn.disabled = false;
    };
  });

  submitBtn.onclick = () => {
    handleAnswer();
  };

  startTimer(
    10,
    (time) => {
      document.querySelector(".timer").textContent = `⏳ ${time}s`;
    },
    () => {
      q.markAnswer(-1); // auto-wrong
      renderQuestion();
    }
  );
}

function handleAnswer() {
  stopTimer();
  const selected = document.querySelector('input[name="answer"]:checked');
  if (selected) {
    q.markAnswer(parseInt(selected.value));
  }
  renderQuestion();
}

function renderResult() {
  stopTimer();
  const result = q.getResult();
  const isNewHigh = updateBestScore(result.correct);
  const best = getBestScore();

  document.body.innerHTML = getResultUI(
    result,
    q.getTotalQuestions(),
    best,
    isNewHigh
  );
  document.getElementById("start-again").onclick = () => {
    q.reset();
    renderStart();
  };
}

document.addEventListener("keydown", (e) => {
  const key = e.key;
  if (/^[1-5]$/.test(key)) {
    const choice = document.querySelector(
      `input[value="${parseInt(key) - 1}"]`
    );
    if (choice) {
      choice.checked = true;
      document.getElementById("submit").disabled = false;
    }
  }
  if (key.toLowerCase() === "r") {
    const retryBtn = document.getElementById("start-again");
    if (retryBtn) retryBtn.click();
  }
});

renderStart();
