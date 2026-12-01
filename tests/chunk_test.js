import { expect } from "chai";
import chunk from "../src/chunk.js";

describe("chunk tests", () => {
  it("should split search results into evenly sized chunks", () => {
    const products = ["Milk", "Butter", "Sausage", "Lettuce"];
    const result = chunk(products, 2);
    expect(result).to.deep.equal([
      ["Milk", "Butter"],
      ["Sausage", "Lettuce"],
    ]);
  });
  it("should place remaining elements in the final chunk when not evenly divisible", () => {
    const products = ["a", "b", "c", "d"];
    const result = chunk(products, 3);
    expect(result).to.deep.equal([["a", "b", "c"], ["d"]]);
  });
  it("should default chunk size to 1 when size is omitted", () => {
    const result = chunk(["a", "b", "c"]);
    expect(result).to.deep.equal([["a"], ["b"], ["c"]]);
  });
  it("should return a single chunk when size equals or exceeds array length", () => {
    const products = ["Milk", "Butter"];
    expect(chunk(products, 2)).to.deep.equal([["Milk", "Butter"]]);
    expect(chunk(products, 5)).to.deep.equal([["Milk", "Butter"]]);
  });
  it("should return an empty array for an empty array input", () => {
    const result = chunk([], 2);
    expect(result).to.deep.equal([]);
  });
  it("should return an empty array for null input", () => {
    const result = chunk(null, 2);
    expect(result).to.deep.equal([]);
  });
  it("should return an empty array for undefined input", () => {
    const result = chunk(undefined, 2);
    expect(result).to.deep.equal([]);
  });
  it("should return an empty array when chunk size is 0 or negative", () => {
    expect(chunk(["a", "b", "c"], 0)).to.deep.equal([]);
    expect(chunk(["a", "b", "c"], -2)).to.deep.equal([]);
  });
  it("should truncate fractional chunk sizes to an integer", () => {
    const result = chunk(["a", "b", "c", "d"], 2.8);
    expect(result).to.deep.equal([
      ["a", "b"],
      ["c", "d"],
    ]);
  });
});
