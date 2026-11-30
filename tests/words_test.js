import { expect } from "chai";
import words from "../src/words.js";

describe("words tests", () => {
  it("should extract words from a sentence", () => {
    const input = "Hello, world! This is a test.";
    const result = words(input);
    expect(result).to.deep.equal(["Hello", "world", "This", "is", "a", "test"]);
  });
  it("should return an empty array for an empty string", () => {
    const result = words("");
    expect(result).to.deep.equal([]);
  });
  it("should ignore punctuation and special characters", () => {
    const input = "Hello, world! @#$%^&*()";
    const result = words(input);
    expect(result).to.deep.equal(["Hello", "world"]);
  });
  it("should include numbers as words", () => {
    const input = "The year is 2024.";
    const result = words(input);
    expect(result).to.deep.equal(["The", "year", "is", "2024"]);
  });
  it("should preserve Unicode symbols in extracted words", () => {
    const input = "Hello, ∇!";
    const result = words(input);
    expect(result).to.deep.equal(["Hello", "∇"]);
  });
  it("should use the provided pattern to match words", () => {
    const input = "Hello 123 World! Test 456";
    const pattern = /[a-zA-Z]+/g;
    const result = words(input, pattern);
    expect(result).to.deep.equal(["Hello", "World", "Test"]);
  });
});
