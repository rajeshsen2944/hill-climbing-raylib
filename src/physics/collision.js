const t = require("../terrain/terrain");
const { getTerrainHeight } = require("../terrain/terrain");

const checkWheelCollision = (wheel, points) => {
  const terrainY = t.getTerrainHeight(points, wheel.position.x);

  if (terrainY === null) {
    return false;
  }

  const wheelBottam = wheel.position.y + wheel.radius;
  return wheelBottam >= terrainY;
};

const resolveWheelCollision = (wheel, points) => {
  if (!checkWheelCollision(wheel, points)) {
    return;
  }

  const terrainY = getTerrainHeight(points, wheel.position.x);

  wheel.position.y = terrainY - wheel.radius;

  if (wheel.velocity.y > 0) {
    wheel.velocity.y = 0;
  }
};

module.exports = {
  checkWheelCollision,
  resolveWheelCollision,
};
