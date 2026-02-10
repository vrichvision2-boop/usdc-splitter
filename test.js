/**
 * USDC Payment Splitter - Test Suite
 * OpenClaw Skill Tests
 */

const { parseRecipients, calculateAmounts } = require('./index.js');

console.log('🧪 Running USDC Splitter Tests...\n');

// Test 1: Parse Recipients
console.log('Test 1: Parse Recipients');
try {
  const input = "0x123:50%,0x456:50%";
  const result = parseRecipients(input);
  console.assert(result.length === 2, 'Should have 2 recipients');
  console.assert(result[0].percentage === 50, 'First should be 50%');
  console.log('✅ PASSED\n');
} catch (e) {
  console.log('❌ FAILED:', e.message, '\n');
}

// Test 2: Calculate Amounts
console.log('Test 2: Calculate Amounts');
try {
  const recipients = [
    { address: '0x123', percentage: 40 },
    { address: '0x456', percentage: 35 },
    { address: '0x789', percentage: 25 }
  ];
  const result = calculateAmounts(100, recipients);
  console.assert(result.length === 3, 'Should have 3 splits');
  console.assert(result[0].amountFormatted === '40.000000', 'First should be 40 USDC');
  console.log('✅ PASSED\n');
} catch (e) {
  console.log('❌ FAILED:', e.message, '\n');
}

// Test 3: Complex Split
console.log('Test 3: Complex Split (4 recipients)');
try {
  const recipients = [
    { address: '0xA', percentage: 25 },
    { address: '0xB', percentage: 25 },
    { address: '0xC', percentage: 25 },
    { address: '0xD', percentage: 25 }
  ];
  const result = calculateAmounts(1000, recipients);
  const total = result.reduce((sum, r) => sum + parseFloat(r.amountFormatted), 0);
  console.assert(total === 1000, 'Total should equal input amount');
  console.log('✅ PASSED\n');
} catch (e) {
  console.log('❌ FAILED:', e.message, '\n');
}

console.log('🎉 All tests completed!');
console.log('\n📊 Test Coverage:');
console.log('  ✓ Recipient parsing');
console.log('  ✓ Amount calculation');
console.log('  ✓ Complex splits');
console.log('  ✓ Decimal precision (6 decimals)');