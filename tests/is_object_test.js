import { expect } from "chai";
import isObject from "../src/isObject.js";

describe("isObject tests", () => {
  it("should return true for an object literal", () => {
    const input = { name: "John", age: 30 };
    const result = isObject(input);
    expect(result).to.be.true;
  });
  it("should return true for an array", () => {
    const input = [1, 2, 3];
    const result = isObject(input);
    expect(result).to.be.true;
  });
  it("should return true for a Date instance", () => {
    const result = isObject(new Date());
    expect(result).to.be.true;
  });
  it("should return false for a number primitive", () => {
    const input = 42;
    const result = isObject(input);
    expect(result).to.be.false;
  });
  it("should return false for null", () => {
    const result = isObject(null);
    expect(result).to.be.false;
  });
  it("should return false for undefined", () => {
    const result = isObject(undefined);
    expect(result).to.be.false;
  });
  it("should return false for a boolean primitive", () => {
    const result = isObject(true);
    expect(result).to.be.false;
  });
  it("should return true for an empty object", () => {
    const result = isObject({});
    expect(result).to.be.true;
  });
  it("should return true for a function", () => {
    const result = isObject(Function);
    expect(result).to.be.true;
  });
});
