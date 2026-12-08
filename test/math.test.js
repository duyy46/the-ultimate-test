import test from "node:test";
import assert from "node:assert/strict";
import { add, multiply, square } from "../src/math.js";

test("add", () => assert.equal(add(2, 3), 5));
test("multiply", () => assert.equal(multiply(4, 5), 20));
test("square", () => assert.equal(square(6), 36));
