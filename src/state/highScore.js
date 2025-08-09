const BEST_SCORE_KEY = "bestScore";

export const getBestScore = () => {
  const stored = localStorage.getItem(BEST_SCORE_KEY);
  return stored ? parseInt(stored, 10) : 0;
};

export const updateBestScore = (score) => {
  const best = getBestScore();
  if (score > best) {
    localStorage.setItem(BEST_SCORE_KEY, score);
    return true; // new high score
  }
  return false;
};
