const rl = require("raylib");

const config = () => {
  const setup = {
    screen: { width: 1280, height: 720 },
    log: rl.LOG_NONE,
    fps: 60,
    title: "HILL CLIMBING GAME",
  };

  return {
    setup,
  };
};

module.exports = {
  config,
};
