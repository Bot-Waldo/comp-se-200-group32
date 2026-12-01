import { expect } from "chai";
import ceil from "../src/ceil.js";

describe("ceil tests", () => {
  it("should round up to the nearest integer by default", () => {
    const result = ceil(4.006);
    expect(result).to.equal(5);
  });
  it("should round up to 2 decimal places for numeric values", () => {
    const result = ceil(6.004, 2);
    expect(result).to.equal(6.01);
  });
  it("should keep a number unchanged if it already matches the precision", () => {
    const result = ceil(1.23, 2);
    expect(result).to.equal(1.23);
  });
  it("should round up with negative precision", () => {
    const result = ceil(6040, -2);
    expect(result).to.equal(6100);
  });
  it("should round negative numbers up toward zero", () => {
    const result = ceil(-4.006);
    expect(result).to.equal(-4);
  });
  it("should round negative numbers up to 2 decimal places", () => {
    const result = ceil(-6.004, 2);
    expect(result).to.equal(-6);
  });
  it("should return 0 when input is 0", () => {
    const result = ceil(0, 2);
    expect(result).to.equal(0);
  });
  it("should treat null precision as 0", () => {
    const result = ceil(4.006, null);
    expect(result).to.equal(5);
  });
  it("should return NaN when input is NaN", () => {
    const result = ceil(NaN);
    expect(result).to.be.NaN;
  });
});
