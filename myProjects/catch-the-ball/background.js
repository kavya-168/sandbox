const r = require("raylib");

const draw = function () {
  r.DrawRectangleGradientV(0, 0, 800, 800, r.SKYBLUE, r.BLUE);
  const text = 1;
  r.DrawText("Score: " + text, 550, 50, 25, r.BLACK);
};

const update = () => {};

module.exports = { draw, update };
