const r = require("raylib");

const getMovementDirection = () => {
  const right = r.IsKeyDown(r.KEY_RIGHT)||r.IsKeyDown(r.KEY_D);
  const left = r.IsKeyDown(r.KEY_LEFT)|| r.IsKeyDown(r.KEY_A);

  return right - left;
};

module.exports = { getMovementDirection };
