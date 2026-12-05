const { generateRandomNoise, generateFractalNoise } = require("./noise");

const generateSamples = function () {
  const noiseValues = generateRandomNoise(1000);
  const samples = [];

  for (let i = 0; i < 100; i++) {
    const x = i * 0.1;

    const noise = generateFractalNoise(noiseValues, x, 4, 0.5, 2, 0.05);

    samples.push(noise);
  }

  return samples;
};
const getTerrainHeight = function (points, worldX) {
  for (let i = 0; i < points.length - 1; i++) {
    const current = points[i];
    const next = points[i + 1];

    if (worldX >= current.x && worldX <= next.x) {
      const amount = (worldX - current.x) / (next.x - current.x);

      return current.y + (next.y - current.y) * amount;
    }
  }

  return null;
};
const getTerrainNormal = function (points, worldX) {
  for (let i = 0; i < points.length - 1; i++) {
    const current = points[i];
    const next = points[i + 1];

    if (worldX >= current.x && worldX <= next.x) {
      const tangentX = next.x - current.x;
      const tangentY = next.y - current.y;

      let normalX = tangentY;
      let normalY = -tangentX;

      const length = Math.sqrt(normalX * normalX + normalY * normalY);

      normalX /= length;
      normalY /= length;

      return {
        x: normalX,
        y: normalY,
      };
    }
  }

  return null;
};


module.exports = {
  generateSamples,
  getTerrainHeight,
  getTerrainNormal
};
