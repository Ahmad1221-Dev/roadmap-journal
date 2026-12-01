import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  isPrime,
  fizzBuzz,
  clamp,
  formatPKR,
  capitalizeWords,
  isPalindrome,
} from './utils.mjs';

test('isPrime edge cases', () => {
  assert.equal(isPrime(0), false);
  assert.equal(isPrime(1), false);
  assert.equal(isPrime(-1), false);
  assert.equal(isPrime(2.5), false);
  assert.equal(isPrime(9), false);
});

test('fizzBuzz sequence and edge cases', () => {
  assert.deepEqual(fizzBuzz(5), [1, 2, 'Fizz', 4, 'Buzz']);
  assert.deepEqual(fizzBuzz(15).at(-1), 'FizzBuzz');
  assert.deepEqual(fizzBuzz(0), []);
  assert.deepEqual(fizzBuzz(-3), []);
});

test('clamp edge cases', () => {
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
  assert.equal(clamp(-5, 0, 10), 0);
  assert.equal(clamp(25, 0, 10), 10);
});

test('formatPKR paisa to rupees', () => {
  assert.equal(formatPKR(0), 'Rs 0.00');
  assert.equal(formatPKR(500), 'Rs 5.00');
  assert.equal(formatPKR(125), 'Rs 1.25');
});

test('capitalizeWords casing and edge cases', () => {
  assert.equal(capitalizeWords(''), '');
  assert.equal(capitalizeWords('hello world'), 'Hello World');
  assert.equal(
    capitalizeWords('the lord of the rings'),
    'The Lord of the Rings',
  );
});

test('isPalindrome ignores case, spaces, and punctuation', () => {
  assert.equal(isPalindrome(''), true);
  assert.equal(isPalindrome('A man, a plan, a canal: Panama'), true);
  assert.equal(isPalindrome('race a car'), false);
  assert.equal(isPalindrome('12321'), true);
});
