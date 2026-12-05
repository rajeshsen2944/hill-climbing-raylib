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

  }
  return {
    setup,
    physics
  };
};

module.exports = {
  config,
};
