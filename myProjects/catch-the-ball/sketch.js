const r = require("raylib");
const b = require("./background");
const ball = require("./balls");
const basket = require("./basket");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const WIDTH = 700;
  const HEIGHT = 700;
  const title = "Catch the ball";
  const FPS = 60;

  r.SetTraceLogLevel(r.LOG_ERROR);
  r.InitWindow(WIDTH, HEIGHT, title);
  r.SetTargetFPS(FPS);

  const balls = [{ x: 300, y: -20 }];
  const basket = { x: 100, y: 650 };

  return { balls, basket };
};

const update = (world) => {
  ball.update(world.balls, world.basket);

  if (r.IsKeyDown(r.KEY_RIGHT)) {
    basket.update(world.basket, +3);
  }

  if (r.IsKeyDown(r.KEY_LEFT)) {
    basket.update(world.basket, -3);
  }

  return world;
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  b.draw();
  basket.draw(world.basket);
  ball.draw(world.balls);

  r.EndDrawing();
};

function teardown() {
  r.CloseWindow();
}

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
