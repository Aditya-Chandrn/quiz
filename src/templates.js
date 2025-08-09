import { getBestScore } from "./state/highScore.js";

export const getStartUI = () => {
  const bestScore = getBestScore() ?? 0;

  return `
    <div class="screen start-screen">
      <h1 class="title">Quiz</h1>
      <p class="best-score">🏆 Best Score: ${bestScore}</p>
      <button id="start" class="btn btn-primary">Start</button>
    </div>
  `;
};

export const getQuestionUI = (question, index, timeLeft) => {
  let choicesUI = question.choices
    .map(
      (choice, i) => `
        <label class="choice">
          <input type="radio" name="answer" value="${i}" />
          <span>${choice}</span>
        </label>
      `
    )
    .join("");

  return `
    <div class="screen question-screen">
      <h2 class="question">${index + 1}. ${question.text}</h2>
      <div class="timer">⏳ ${timeLeft}s</div>
      <div class="choices">${choicesUI}</div>
      <button id="submit" class="btn btn-secondary" disabled>Submit</button>
    </div>
  `;
};

export const getResultUI = (result, isNewHighScore) => {
  const bestScore = getBestScore();

  return `
    <div class="screen result-screen">
      <h1 class="title">Quiz Results</h1>
      <p class="score">✅ Correct: ${result.correct} | ❌ Wrong: ${
    result.wrong
  }</p>
      <p class="best-score">
        ${isNewHighScore ? "🏆 New High Score!" : "Best Score"}: ${bestScore}
      </p>
      <button id="start-again" class="btn btn-primary">Try Again</button>
    </div>
  `;
};
