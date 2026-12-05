const generateRandomNoise = (count) => {
  const noiseValues = [];

  for (let i = 0; i < count; i++) {
    const randomValue = Math.random() * 2 - 1;
    noiseValues.push(randomValue);
  }
  return noiseValues;
};

const lerp = (start, end, amount) => {
  return start + (end - start) * amount;
};

const smoothNoise = (values, position) => {
  const left = Math.floor(position);
  const right = left + 1;

  if (left < 0 || right >= values.length) {
    return null;
  }
  const amount = position - left;
  return smoothLerp(values[left], values[right], amount);
};

const smoothstep = (amount) => {
  return amount * amount * (3 - 2 * amount);
};

const smoothLerp = (start, end, amount) => {
  const smoothedAmount = smoothstep(amount);
  return lerp(start, end, smoothedAmount);
};
const getNoise = (noiseValues, x, frequency) => {
  const position = x * frequency;

  return smoothNoise(noiseValues, position);
};
const generateFractalNoise = (
  noiseValues,
  x,
  octaves,
  persistence,
  lacunarity,
  baseFrequency,
) => {
  let totalNoise = 0;
  let amplitude = 1;
  let frequency = baseFrequency;
  let maxAmplitude = 0;

  for (let i = 0; i < octaves; i++) {
    totalNoise += getNoise(noiseValues, x, frequency) * amplitude;
    maxAmplitude += amplitude;

    amplitude *= persistence;
    frequency *= lacunarity;
  }

  return maxAmplitude === 0 ? 0 : totalNoise / maxAmplitude;
};
//-----------------------------------------test
// const values = generateRandomNoise(100);

// console.log(getNoise(values, 10, 0.1));
// console.log(getNoise(values, 10, 0.5));
// console.log(getNoise(values, 10, 1));
// console.log(smoothLerp(0, 1, 0));   // 0
// console.log(smoothLerp(0, 1, 0.25)); // 0.15625
// console.log(smoothLerp(0, 1, 0.5));  // 0.5
// console.log(smoothLerp(0, 1, 0.75)); // 0.84375
// console.log(smoothLerp(0, 1, 1));   // 1
// const values = [0, 1, 0, -1];

// console.log(smoothNoise(values, 0.5)); // 0.5
// console.log(smoothNoise(values, 1.5)); // 0.5
// console.log(smoothNoise(values, 2.5)); // -0.5

// console.log(lerp(0, 10, 0.5)); // 5
// console.log(lerp(10, 20, 0.25)); // 12.5
// console.log(lerp(-1, 1, 0.5)); // 0
// console.log(generateRandomNoise(100));

module.exports = {
  generateRandomNoise,
  lerp,
  smoothNoise,
  smoothstep,
  smoothLerp,
  getNoise,
  generateFractalNoise,
};
