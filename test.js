const assert = require("node:assert");
const { QUESTIONS, rank } = require("./families.js");

assert.strictEqual(rank([0, 0, 0])[0], "fresh");
assert.strictEqual(rank([0, 2, 1])[0], "floral");
assert.strictEqual(rank([1, 1, 2])[0], "woody");
assert.strictEqual(rank([1, 1, 3])[0], "oriental");

let count = 0;
for (let a = 0; a < QUESTIONS[0].options.length; a++)
  for (let b = 0; b < QUESTIONS[1].options.length; b++)
    for (let c = 0; c < QUESTIONS[2].options.length; c++, count++) assert.strictEqual(rank([a, b, c]).length, 4);
console.log("PASS:", count, "combinations");
