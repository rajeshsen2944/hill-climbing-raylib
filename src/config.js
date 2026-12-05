const r = require("raylib");

const config = () => {
  const setup = {
    screen: { width: 1280, height: 720 },
    log: r.LOG_NONE,
    fps: 60,
    title: "HILL CLIMBING GAME",
  };
  const physics = {
    gravity: 600,
    acceleration: 200,
  }

  const car = {
    maxSpeed: 300,
  }
  return {
    setup,
    physics,
    car
  };
};

module.exports = {
  config,
};
