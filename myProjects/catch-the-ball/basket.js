const r = require("raylib");

const draw = (basket) => {
  r.DrawCircleSector(basket, 50, 90, -90, 15, r.GREEN);
};

const update = (basket, offset) => (basket.x += offset);

module.exports = { draw, update };
