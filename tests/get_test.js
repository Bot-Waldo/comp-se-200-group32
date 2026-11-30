import { expect } from "chai";
import get from "../src/get.js";

describe("get tests", () => {
  it("should return the value at the specified path in an object", () => {
    const product = { producer: { name: "Farm X" } };
    const value = get(product, "producer.name");
    expect(value).to.equal("Farm X");
  });
  it("should return the value at the specified path in an object using an array", () => {
    const product = { producer: { name: "Farm X" } };
    const value = get(product, ["producer", "name"]);
    expect(value).to.equal("Farm X");
  });
  it("should return fallback value for a non-existent path in an object", () => {
    const product = { a: { b: { c: 42 } } };
    const value = get(product, "producer.name", "default");
    expect(value).to.equal("default");
  });
  it("should return fallback value for a null object", () => {
    const value = get(null, "producer.name", "default");
    expect(value).to.equal("default");
  });
  it("should return fallback value for a undefined object", () => {
    const value = get(undefined, "producer.name", "default");
    expect(value).to.equal("default");
  });
  it("should return direct value for an object with default value", () => {
    const product = { price: 10.99 };
    const value = get(product, "price", "default");
    expect(value).to.equal(10.99);
  });
  it("should return the value at the specified index in an array", () => {
    const arr = [1, 2, [3, 4]];
    const value = get(arr, "2.1");
    expect(value).to.equal(4);
  });
  it("should return undefined for an empty path without a default value", () => {
    const obj = { a: "value" };
    const value = get(obj, "a.result");
    expect(value).to.equal(undefined);
  });
});
