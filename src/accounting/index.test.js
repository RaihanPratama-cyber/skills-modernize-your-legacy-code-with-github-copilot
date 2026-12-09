const test = require('node:test');
const assert = require('node:assert/strict');
const { getBalance, viewBalance, total, credit, debit, resetBalance } = require('./index');

test.beforeEach(() => {
  resetBalance(1000.00);
});

test('TC01 view initial balance is 1000.00', () => {
  assert.equal(getBalance(), 1000.00);
  assert.equal(viewBalance(), 1000.00);
  assert.equal(total(), 1000.00);
});

test('TC02 credit account increases balance', () => {
  assert.equal(credit(250.00), 1250.00);
  assert.equal(getBalance(), 1250.00);
});

test('TC03 debit with sufficient funds decreases balance', () => {
  assert.equal(debit(200.00), 800.00);
});

test('TC04 debit exact balance leaves zero', () => {
  assert.equal(debit(1000.00), 0.00);
});

test('TC05 debit insufficient funds leaves balance unchanged', () => {
  assert.equal(debit(1500.00), 1000.00);
  assert.equal(getBalance(), 1000.00);
});

test('TC06 debit after credit', () => {
  credit(500.00);
  assert.equal(debit(1200.00), 300.00);
});

test('TC07 multiple operations persist', () => {
  credit(100.00);
  debit(50.00);
  credit(25.00);
  assert.equal(getBalance(), 1075.00);
});

test('TC10 decimal amounts are handled', () => {
  credit(10.50);
  assert.equal(debit(0.25), 1010.25);
});

test('TC11 zero credit and debit leave balance unchanged', () => {
  credit(0.00);
  assert.equal(debit(0.00), 1000.00);
});
