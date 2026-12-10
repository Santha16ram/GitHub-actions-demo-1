const {addition, subtraction, multiplication, division} = require('/math');  


test('checking addition', () => {
  expect(addition(1, 2)).toBe(3);
});

test('checking addition with negative numbers', () => {
  expect(addition(-1, -2)).toBe(-3);
});

test('checking addition with zero', () => {
  expect(addition(0, 5)).toBe(5);
}); 

test('subtraction', () => {
  expect(subtraction(5, 3)).toBe(2);
});

test('multiplication', () => {
  expect(multiplication(4, 3)).toBe(12);
});

test('division', () => {
  expect(division(10, 2)).toBe(5);
});