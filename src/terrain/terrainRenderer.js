const r =require("raylib")

const convertToScreenPoints = function (samples, screen) {
  const points = [];
  const spacing = 10;
  const amplitude = 150;
  const centerY = screen.height / 2;

  for (let i = 0; i < samples.length; i++) {
    const x = i * spacing;
    const y = centerY - samples[i] * amplitude;

    points.push({ x, y });
  }

  return points;
};

const drawFilledTerrain = function (rl, points, screen) {
  for (let i = 0; i < points.length - 1; i++) {
    const current = points[i];
    const next = points[i + 1];

    const groundLeft = {
      x: current.x,
      y: screen.height,
    };
    
    const groundRight = {
      x: next.x,
      y: screen.height,
    };
    console.log(groundRight,groundLeft);
    
    r.DrawTriangle(current, groundLeft, groundRight, r.GREEN);
    r.DrawTriangle(current,  groundRight,next, r.GREEN);

  }
};

module.exports = {
  convertToScreenPoints,
  drawFilledTerrain,
};
