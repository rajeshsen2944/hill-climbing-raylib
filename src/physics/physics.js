const applyGravity = (wheel, gravity, dt) => {
  wheel.position.y += gravity * dt;
};

const updatePosition = (wheel, dt) => {
  wheel.position.x += wheel.velocity.x * dt;
  wheel.position.y += wheel.velocity.y * dt;
};

const applyAcceleration = function (wheel, a, dir, dt) {
  wheel.velocity.x += a * dir * dt;
};

const limitSpeed = function (wheel, maxSpeed) {
  wheel.velocity.x = Math.max(-maxSpeed, Math.min(maxSpeed, wheel.velocity.x));
};

module.exports = {
  applyGravity,
  updatePosition,
  applyAcceleration,
  limitSpeed,
};
