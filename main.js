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
const p = require("./src/physics/physics");
const { getMovementDirection } = require("./src/car/controller");

const initScreen = (setup) => {
  const { screen, fps, title, log } = setup;
  r.SetTraceLogLevel(log);
  r.InitWindow(screen.width, screen.height, title);
  r.SetTargetFPS(fps);
  return setup;
};

const setup = () => {
  const { setup, physics, car } = config();
  initScreen(setup);
  const samples = generateSamples();
  const points = convertToScreenPoints(samples, setup.screen);
  const wheel = createWheel(100, 100, 30);

  return {
    setup,
    points,
    wheel,
    physics,
    car,
  };
};

const update = (world) => {
  const dt = r.GetFrameTime();
  const { wheel, points, physics, car } = world;
  const direction = getMovementDirection();

  p.applyAcceleration(wheel, physics.acceleration, direction, dt);
  p.limitSpeed(wheel, car.maxSpeed);

  p.applyGravity(wheel, physics.gravity, dt);
  p.updatePosition(wheel, dt);

  wheel.isGrounded = checkWheelCollision(wheel, points);

  resolveWheelCollision(wheel, points);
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
