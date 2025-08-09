import { shuffle } from "../utils/shuffle.js";

export async function quiz(filePath) {
  let index = -1;
  let result = { correct: 0, wrong: 0 };
  let questionsRaw = await fetch(filePath)
    .then((res) => res.json())
    .then((res) => res.data);
  let questions = shuffle(questionsRaw);

  function getNextQues() {
    if (index + 1 < questions.length) {
      index++;
      return questions[index];
    }
    return null;
  }

  function getCurrentIndex() {
    return index;
  }

  function markAnswer(choiceIndex) {
    if (questions[index].answer === choiceIndex) {
      result.correct++;
    } else {
      result.wrong++;
    }
  }

  function getResult() {
    return result;
  }

  function getTotalQuestions() {
    return questions.length;
  }

  function reset() {
    index = -1;
    result = { correct: 0, wrong: 0 };
    questions = shuffle(questionsRaw);
  }

  return {
    getNextQues,
    markAnswer,
    getResult,
    getCurrentIndex,
    reset,
    getTotalQuestions,
  };
}
