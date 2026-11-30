import { expect } from "chai";
import reduce from "../src/reduce.js";

describe("reduce tests", () => {
  it("should sum array elements with an initial accumulator", () => {
    const numbers = [2, 3, 4];
    const sum = reduce(numbers, (sum, n) => sum + n, 0);
    expect(sum).to.equal(9);
  });
  it("should sum array elements without an initial accumulator", () => {
    const numbers = [2, 3, 4];
    const sum = reduce(numbers, (sum, n) => sum + n);
    expect(sum).to.equal(9);
  });
  it("should return undefined for an empty array without an initial accumulator", () => {
    const sum = reduce([], (sum, n) => sum + n);
    expect(sum).to.equal(undefined);
  });
  it("should return the initial accumulator for an empty array", () => {
    const sum = reduce([], (sum, n) => sum + n, 0);
    expect(sum).to.equal(0);
  });
  it("should sum object values with an initial accumulator", () => {
    const obj = { a: 2, b: 3 };
    const sum = reduce(obj, (sum, n) => sum + n, 0);
    expect(sum).to.equal(5);
  });
  it("should reduce an array containing a single element", () => {
    const numbers = [7];
    const sum = reduce(numbers, (sum, n) => sum + n, 0);
    expect(sum).to.equal(7);
  });
});

describe("AI-generated reduce tests", () => {
  it("should pass each array value, index, and collection to the iteratee", () => {
    const numbers = [2, 3];
    const calls = [];
    const sum = reduce(
      numbers,
      (accumulator, value, index, collection) => {
        calls.push({ value, index, collection });
        return accumulator + value;
      },
      0,
    );

    expect(sum).to.equal(5);
    expect(calls).to.deep.equal([
      { value: 2, index: 0, collection: numbers },
      { value: 3, index: 1, collection: numbers },
    ]);
  });

  it("should pass each object value, key, and collection to the iteratee", () => {
    const object = { a: 2, b: 3 };
    const entries = reduce(
      object,
      (accumulator, value, key, collection) => {
        accumulator.push(`${key}:${value}`);
        expect(collection).to.equal(object);
        return accumulator;
      },
      [],
    );

    expect(entries).to.deep.equal(["a:2", "b:3"]);
  });

  it("should treat undefined as an explicitly provided initial accumulator", () => {
    const visited = [];
    const sum = reduce(
      [2, 3],
      (accumulator, value) => {
        visited.push(value);
        return (accumulator ?? 0) + value;
      },
      undefined,
    );

    expect(sum).to.equal(5);
    expect(visited).to.deep.equal([2, 3]);
  });
});
