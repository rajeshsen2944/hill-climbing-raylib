const r = require("raylib");
const { config } = require("./src/config");
const { generateSamples } = require("./src/terrain/terrain");
const {
  convertToScreenPoints,
  drawFilledTerrain,
} = require("./src/terrain/terrainRenderer");

const initScreen = (setup) => {
  const { screen, fps, title } = setup;
  r.InitWindow(screen.width, screen.height, title);
  r.SetTargetFPS(fps);
  return setup;
};

const setup = () => {
  const { setup } = config();
  initScreen(setup);
  const samples = generateSamples();
  const points = convertToScreenPoints(samples, setup.screen);

  return {
    setup,
    points,
  };
};

const update = (world) => {};

const draw = (world) => {
  const { points, setup } = world;
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawFilledTerrain(r, points, setup.screen);

  for (let i = 0; i < points.length - 1; i++) {
    r.DrawLineV(points[i], points[i + 1], r.DARKGREEN);
  }
  r.DrawText("Fractal Noise", 20, 20, 24, r.BLACK);

  r.EndDrawing();
};

const loop = (world) => {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
  }
};

const main = () => {
  const world = setup();
  loop(world);
};

main();
