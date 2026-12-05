const applyGravity = (wheel, gravity, dt) => {
  wheel.position.y += gravity * dt;
};

const updatePosition = (wheel, dt) => {
  wheel.position.x += wheel.velocity.x * dt;
  wheel.position.y += wheel.velocity.y * dt;
};

module.exports = {
  applyGravity,
  updatePosition,
  
}