const r = require("raylib");

const createBall = () => ({
  x: r.GetRandomValue(20, 630),
  y: r.GetRandomValue(-30, 0),
});

const generateBall = (balls) => {
  if (balls[0].y >= 200) {
    balls.unshift(createBall());
  }
};

const killBall = (balls) => {
  if (balls[-1] > r.GetScreenHeight()) balls.pop();
};

const draw = (balls) => {
  balls.forEach((ball) => r.DrawCircleV(ball, 10, r.PINK));
};

const update = (balls, basket) => {
  balls.forEach((ball) => (ball.y += 3));
  generateBall(balls);
  killBall(balls);
};

module.exports = { draw, update };
