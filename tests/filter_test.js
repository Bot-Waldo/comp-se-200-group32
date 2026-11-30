import { expect } from "chai";
import filter from "../src/filter.js";

describe("filter tests", () => {
  it("should filter objects by category", () => {
    const products = [
      { name: "Milk", price: 1.5, category: "dairy" },
      { name: "Butter", price: 2.0, category: "dairy" },
      { name: "Sausage", price: 3.5, category: "meat" },
      { name: "Lettuce", price: 2, category: "vegetable" },
      { name: "Avocade", price: 1, category: "fruit" },
    ];
    const filtered = filter(products, ({ category }) => category === "dairy");
    expect(filtered).to.deep.equal([products[0], products[1]]);
  });
  it("should return an array containing an empty array for empty array input", () => {
    const output = filter([], (input) => input.price > 10_000);
    expect(output).to.deep.equal([[]]);
  });
  it("should return an array containing an empty array for empty object input", () => {
    const output = filter({}, (input) => input.name > "name");
    expect(output).to.deep.equal([[]]);
  });
  it("should filter numbers that satisfy the predicate", () => {
    const numbers = [1, 2, 3, 4, 5, 6];
    const filtered = filter(numbers, (num) => num > 3);
    expect(filtered).to.deep.equal([4, 5, 6]);
  });
  it("should filter objects by availability", () => {
    const products = [
      { name: "Milk", price: 1.5, category: "dairy", isAvailable: true },
      { name: "Butter", price: 2.0, category: "dairy", isAvailable: true },
      { name: "Sausage", price: 3.5, category: "meat", isAvailable: false },
      { name: "Lettuce", price: 2, category: "vegetable", isAvailable: true },
      { name: "Avocade", price: 1, category: "fruit", isAvailable: true },
    ];
    const filtered = filter(
      products,
      ({ isAvailable }) => isAvailable === true,
    );
    expect(filtered).to.deep.equal([
      products[0],
      products[1],
      products[3],
      products[4],
    ]);
  });
  it("should return an array containing an empty array for null input", () => {
    const filtered = filter(null, (num) => num > 3);
    expect(filtered).to.deep.equal([[]]);
  });
  it("should return an array containing an empty array for undefined input", () => {
    const filtered = filter(undefined, (num) => num > 3);
    expect(filtered).to.deep.equal([[]]);
  });
});
