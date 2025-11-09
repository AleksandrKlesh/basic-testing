// Uncomment the code below and write your tests
/* import {  simpleCalculator, Action } from './index';

const testCases = [
    { a: 1, b: 2, action: Action.Add, expected: 3 },
    { a: 2, b: 2, action: Action.Add, expected: 4 },
    { a: 3, b: 2, action: Action.Add, expected: 5 },
    // continue cases for other actions    
]; */

import { Action, simpleCalculator } from "02-table-tests";

describe('simpleCalculator', () => {
test.each([
    { a: 1, b: 2, action: Action.Add, expected: 3 },
    { a: 2, b: 2, action: Action.Add, expected: 4 },
    { a: 3, b: 2, action: Action.Add, expected: 5 },
    { a: 5, b: 2, action: Action.Subtract, expected: 3 },
    { a: 10, b: 3, action: Action.Subtract, expected: 7 },
    { a: 2, b: 4, action: Action.Multiply, expected: 8 },
    { a: 3, b: 3, action: Action.Multiply, expected: 9 },
    { a: 8, b: 2, action: Action.Divide, expected: 4 },
    { a: 9, b: 3, action: Action.Divide, expected: 3 },
    { a: 2, b: 3, action: Action.Exponentiate, expected: 8 },
    { a: 3, b: 2, action: Action.Exponentiate, expected: 9 },
  ])(
    'calculates $a $action $b = $expected',
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );

  test.each([
    { a: 2, b: 3, action: '%', expected: null },
    { a: '2', b: 3, action: Action.Add, expected: null },
    { a: 2, b: '3', action: Action.Add, expected: null },
  ])(
    'returns null for invalid input',
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );
});
