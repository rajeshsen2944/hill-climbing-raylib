const r = require("raylib");
const { config } = require("./src/config");
const { generateSamples } = require("./src/terrain/terrain");
const {
  convertToScreenPoints,
  drawFilledTerrain,
} = require("./src/terrain/terrainRenderer");
const {
  checkWheelCollision,
  resolveWheelCollision,
} = require("./src/physics/collision");
const { createWheel } = require("./src/car/wheel");

const initScreen = (setup) => {
  const { screen, fps, title, log } = setup;
  r.SetTraceLogLevel(log);
  r.InitWindow(screen.width, screen.height, title);
  r.SetTargetFPS(fps);
  return setup;
};

const setup = () => {
  const { setup } = config();
  initScreen(setup);
  const samples = generateSamples();
  const points = convertToScreenPoints(samples, setup.screen);
  const wheel = createWheel(100, 400, 30);

  return {
    setup,
    points,
    wheel,
  };
};

const update = (world) => {
  const { wheel, points } = world;
  wheel.isGrounded = checkWheelCollision(wheel, points);
  if (wheel.isGrounded) {
    resolveWheelCollision(wheel, points);
  }

  
};

const draw = (world) => {
  const { points, setup } = world;
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawFilledTerrain(r, points, setup.screen);

  for (let i = 0; i < points.length - 1; i++) {
    r.DrawLineEx(points[i], points[i + 1], 10, r.GREEN);
  }
  r.DrawCircle(
    world.wheel.position.x,
    world.wheel.position.y,
    world.wheel.radius,
    r.BLACK,
  );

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
