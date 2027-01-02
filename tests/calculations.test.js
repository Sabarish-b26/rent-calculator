const test = require('node:test');
const assert = require('node:assert/strict');
const {
    parseFiniteNumber,
    parseFiniteInt,
    roundCurrency,
    formatNumber,
    formatDateForReceipt,
    formatReceiptChargeLabel,
    calculateWaterUsage,
    calculateReceiptTotal,
    sanitizeFilenamePart
} = require('../js/calculations.js');

test('parseFiniteNumber and parseFiniteInt return fallback for invalid values', () => {
    assert.equal(parseFiniteNumber('12.5'), 12.5);
    assert.equal(parseFiniteNumber('abc', 7), 7);
    assert.equal(parseFiniteNumber(Infinity, 0), 0);
    assert.equal(parseFiniteInt('42.9'), 42);
    assert.equal(parseFiniteInt('', 5), 5);
});

test('roundCurrency avoids floating-point drift and non-finite outputs', () => {
    assert.equal(roundCurrency(0.1 + 0.2), 0.3);
    assert.equal(roundCurrency(10.005), 10.01);
    assert.equal(roundCurrency(NaN), 0);
});

test('formatNumber formats using Indian grouping and avoids -0', () => {
    assert.equal(formatNumber(123456), '1,23,456');
    assert.equal(formatNumber(-0), '0');
    assert.equal(formatNumber(NaN), '0');
    assert.equal(formatNumber(1250.5), '1,250.5');
});

test('formatDateForReceipt formats ISO dates without timezone shifts', () => {
    assert.equal(formatDateForReceipt('2026-06-10'), '10/06/26');
    assert.equal(formatDateForReceipt(''), '');
    assert.equal(formatDateForReceipt('not-a-date'), '');
});

test('formatReceiptChargeLabel trims trailing punctuation and falls back to Other', () => {
    assert.equal(formatReceiptChargeLabel('Cleaning - '), 'Cleaning -');
    assert.equal(formatReceiptChargeLabel('Electricity:'), 'Electricity -');
    assert.equal(formatReceiptChargeLabel('   '), 'Other -');
});

test('calculateWaterUsage clamps negative deltas to zero', () => {
    assert.deepEqual(calculateWaterUsage(666500, 673700, 0.12), { diff: 7200, bill: 864 });
    assert.deepEqual(calculateWaterUsage(500, 400, 0.5), { diff: 0, bill: 0 });
});

test('calculateReceiptTotal sums positive and negative extra adjustments', () => {
    assert.equal(
        calculateReceiptTotal({ rent: 8000, waterBill: 864, motor: 90, maintenance: 300, extraTotal: -200 }),
        9054
    );
    assert.equal(
        calculateReceiptTotal({ rent: 100.1, extraTotal: 0.2 }),
        100.3
    );
});

test('sanitizeFilenamePart removes invalid path characters', () => {
    assert.equal(sanitizeFilenamePart('A/B:C*D?', 'Tenant', '_'), 'A_B_C_D_');
    assert.equal(sanitizeFilenamePart('   ', 'Tenant', '_'), 'Tenant');
    assert.equal(sanitizeFilenamePart('2026/06/10', 'receipt', '-'), '2026-06-10');
});
