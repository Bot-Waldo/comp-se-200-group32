import { expect } from "chai";
import compact from "../src/compact.js";

describe("compact tests", () => {
  it("should remove all falsey values from an array", () => {
    const result = compact([0, 1, false, 2, "", 3]);
    expect(result).to.deep.equal([1, 2, 3]);
  });
  it("should remove empty optional fields from product import payloads", () => {
    const fields = ["Milk", "", "Dairy", null, undefined, "Organic"];
    const result = compact(fields);
    expect(result).to.deep.equal(["Milk", "Dairy", "Organic"]);
  });
  it("should return an empty array when all elements are falsey", () => {
    const result = compact([false, null, 0, "", undefined, NaN]);
    expect(result).to.deep.equal([]);
  });
  it("should preserve all truthy values", () => {
    const obj = { name: "Milk" };
    const arr = [1];
    const result = compact([1, "a", true, obj, arr]);
    expect(result).to.deep.equal([1, "a", true, obj, arr]);
  });
  it("should return an empty array for an empty array input", () => {
    const result = compact([]);
    expect(result).to.deep.equal([]);
  });
  it("should return an empty array for null input", () => {
    const result = compact(null);
    expect(result).to.deep.equal([]);
  });
  it("should return an empty array for undefined input", () => {
    const result = compact(undefined);
    expect(result).to.deep.equal([]);
  });
});
