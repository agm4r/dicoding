import { describe, it } from "node:test";
import assert from "node:assert";
import sum from "./index.js";

describe("Sum", () => {
  it("1 + 1 Should be equal 2", () => {
    // Arrange
    const operandA = 1;
    const operandB = 1;

    // Action
    const actualValue = sum(operandA, operandB);

    // Assert
    const expectedValue = 2;
    assert.equal(actualValue, expectedValue);
  });

  it("Should be return 0 when first parameter is not a number", () => {
    // Arrange
    const operandA = "0";
    const operandB = 10;

    // Action
    const actualValue = sum(operandA, operandB);

    // Assert
    const expectedValue = 0;
    assert.equal(actualValue, expectedValue);
  });

  it("Should be return 0 when second parameter is not a number", () => {
    // Arrange
    const operandA = 0;
    const operandB = "10";

    // Action
    const actualValue = sum(operandA, operandB);

    // Assert
    const expectedValue = 0;
    assert.equal(actualValue, expectedValue);
  });

  it("Should be return 0 when first parameter is a negative number", () => {
    // Arrange
    const operandA = -1;
    const operandB = 10;

    // Action
    const actualValue = sum(operandA, operandB);

    // Assert
    const expectedValue = 0;
    assert.equal(actualValue, expectedValue);
  });

  it("Should be return 0 when second parameter is a negative number", () => {
    // Arrange
    const operandA = 100;
    const operandB = -10;

    // Action
    const actualValue = sum(operandA, operandB);

    // Assert
    const expectedValue = 0;
    assert.equal(actualValue, expectedValue);
  });
});
