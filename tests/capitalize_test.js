import { expect } from "chai";
import capitalize from "../src/capitalize.js";

describe("capitalize tests", () => {
  it("should capitalize an all-uppercase word", () => {
    const result = capitalize("FRED");
    expect(result).to.equal("Fred");
  });
  it("should capitalize a lowercase product title", () => {
    const result = capitalize("organic milk");
    expect(result).to.equal("Organic milk");
  });
  it("should normalize mixed-case product descriptions", () => {
    const result = capitalize("fReSh bReAd");
    expect(result).to.equal("Fresh bread");
  });
  it("should return an empty string for an empty string input", () => {
    const result = capitalize("");
    expect(result).to.equal("");
  });
  it("should capitalize a single character string", () => {
    const result = capitalize("a");
    expect(result).to.equal("A");
  });
  it("should keep leading non-alphabetic characters and lowercase the rest", () => {
    const result = capitalize("123PRODUCT");
    expect(result).to.equal("123product");
  });
  it("should convert a number input to a string", () => {
    const result = capitalize(123);
    expect(result).to.equal("123");
  });
  it("should return an empty string for null input", () => {
    const result = capitalize(null);
    expect(result).to.equal("");
  });
  it("should return an empty string for undefined input", () => {
    const result = capitalize(undefined);
    expect(result).to.equal("");
  });
});
