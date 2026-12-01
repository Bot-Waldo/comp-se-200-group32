import { expect } from "chai";
import add from "../src/add.js";

describe("add tests", () => {
  it("should add two positive integers", () => {
    const result = add(6, 4);
    expect(result).to.equal(10);
  });
  it("should add a negative and a positive number", () => {
    const result = add(-6, 4);
    expect(result).to.equal(-2);
  });
  it("should add zero and a positive number", () => {
    const result = add(0, 8);
    expect(result).to.equal(8);
  });
  it("should add two decimal numbers", () => {
    const result = add(2.35, 2.5);
    expect(result).to.equal(4.85);
  });
  it("should return the first argument when the second argument is missing", () => {
    const result = add(5);
    expect(result).to.equal(5);
  });
  it("should add two negative numbers", () => {
    const result = add(-5, -5);
    expect(result).to.equal(-10);
  });
  it("should return 0 when both arguments are missing", () => {
    const result = add();
    expect(result).to.equal(0);
  });
});

describe("AI-generated add tests", () => {
  it("should return the second argument when the first argument is undefined", () => {
    const result = add(undefined, 5);
    expect(result).to.equal(5);
  });

  it("should combine item quantities and basket subtotals", () => {
    const quantity = add(2, 3);
    const subtotal = add(1.99, 2.5);

    expect(quantity).to.equal(5);
    expect(subtotal).to.equal(4.49);
  });

  it("should coerce null arguments to 0 when adding with a number", () => {
    expect(add(null, 5)).to.equal(5);
    expect(add(5, null)).to.equal(5);
  });

  it("should return NaN when either operand is NaN", () => {
    expect(add(NaN, 5)).to.be.NaN;
    expect(add(5, NaN)).to.be.NaN;
  });

  it("should handle zero addition and large numbers", () => {
    expect(add(0, 0)).to.equal(0);
    expect(add(1_000_000, 2_000_000)).to.equal(3_000_000);
  });
});
