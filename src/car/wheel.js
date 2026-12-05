const createWheel = function (x, y, radius) {
  return {
    position: { x, y },
    velocity: { x: 0, y: 0 },
    radius,
    isGrounded: false,
  };
};

module.exports = {
  createWheel,
};
