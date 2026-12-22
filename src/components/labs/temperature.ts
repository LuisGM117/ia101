/**
 * Applies a temperature to the probabilities a model gives at T = 1.
 * It is the same as softmax(logits / T), since the logits are log(p) plus a constant.
 */
export function applyTemperature(probs: number[], temperature: number): number[] {
  const top = Math.max(...probs);
  if (temperature <= 0) {
    // The limit of the formula: all the probability goes to the most likely option.
    const winner = probs.indexOf(top);
    return probs.map((_, i) => (i === winner ? 1 : 0));
  }
  const weights = probs.map((p) => Math.pow(p / top, 1 / temperature));
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((w) => w / sum);
}

/** Index of the option where `random` (0 to 1) falls. */
export function pick(probs: number[], random: number): number {
  let left = random;
  for (let i = 0; i < probs.length; i++) {
    left -= probs[i];
    if (left < 0) return i;
  }
  // Rounding can leave a tiny remainder: it belongs to the last option that can come out.
  return probs.reduce((last, p, i) => (p > 0 ? i : last), 0);
}
