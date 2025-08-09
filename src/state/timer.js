let intervalId = null;
let remaining = 10;
let onTickCb = null;
let onEndCb = null;

export const startTimer = (duration, onTick, onEnd) => {
  stopTimer();
  remaining = duration;
  onTickCb = onTick;
  onEndCb = onEnd;

  onTickCb(remaining);
  intervalId = setInterval(() => {
    remaining--;
    onTickCb(remaining);
    if (remaining <= 0) {
      stopTimer();
      if (onEndCb) onEndCb();
    }
  }, 1000);
};

export const stopTimer = () => {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
};
