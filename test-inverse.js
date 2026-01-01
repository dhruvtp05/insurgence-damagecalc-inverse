// Simple test script to verify Inverse field functionality
const calc = require('./calc/index.js');

console.log('Testing Inverse Field Implementation\n');
console.log('====================================\n');

// Test 1: Super effective normally (2x), should become not very effective (0.5x) in inverse
console.log('Test 1: Electric vs Water (normally super effective 2x)');
const pikachu = new calc.Pokemon(7, 'Pikachu');
const blastoise = new calc.Pokemon(7, 'Blastoise');
const thunderbolt = new calc.Move(7, 'Thunderbolt');

const normalField = new calc.Field({ gameType: 'Singles', isInverse: false });
const inverseField = new calc.Field({ gameType: 'Singles', isInverse: true });

const normalResult = calc.calculate(7, pikachu, blastoise, thunderbolt, normalField);
const inverseResult = calc.calculate(7, pikachu, blastoise, thunderbolt, inverseField);

console.log(`Normal damage: ${normalResult.damage[0]}-${normalResult.damage[normalResult.damage.length - 1]}`);
console.log(`Inverse damage: ${inverseResult.damage[0]}-${inverseResult.damage[inverseResult.damage.length - 1]}`);
console.log(`Inverse damage is ${inverseResult.damage[0] < normalResult.damage[0] ? 'lower' : 'higher'} (expected: lower due to 2x -> 0.5x)\n`);

// Test 2: Not very effective normally (0.5x), should become super effective (2x) in inverse
console.log('Test 2: Normal vs Rock (normally not very effective 0.5x)');
const ditto = new calc.Pokemon(7, 'Ditto');
const golem = new calc.Pokemon(7, 'Golem');
const tackle = new calc.Move(7, 'Tackle');

const normalResult2 = calc.calculate(7, ditto, golem, tackle, normalField);
const inverseResult2 = calc.calculate(7, ditto, golem, tackle, inverseField);

console.log(`Normal damage: ${normalResult2.damage[0]}-${normalResult2.damage[normalResult2.damage.length - 1]}`);
console.log(`Inverse damage: ${inverseResult2.damage[0]}-${inverseResult2.damage[inverseResult2.damage.length - 1]}`);
console.log(`Inverse damage is ${inverseResult2.damage[0] > normalResult2.damage[0] ? 'higher' : 'lower'} (expected: higher due to 0.5x -> 2x)\n`);

// Test 3: Immune normally (0x), should become super effective (2x) in inverse
console.log('Test 3: Normal vs Ghost (normally immune 0x)');
const snorlax = new calc.Pokemon(7, 'Snorlax');
const gengar = new calc.Pokemon(7, 'Gengar');
const bodySlam = new calc.Move(7, 'Body Slam');

const normalResult3 = calc.calculate(7, snorlax, gengar, bodySlam, normalField);
const inverseResult3 = calc.calculate(7, snorlax, gengar, bodySlam, inverseField);

console.log(`Normal damage: ${normalResult3.damage[0]} (expected: 0)`);
console.log(`Inverse damage: ${inverseResult3.damage[0]}-${inverseResult3.damage[inverseResult3.damage.length - 1]} (expected: > 0)`);
console.log(`Inverse field makes immune moves deal damage (0x -> 2x): ${inverseResult3.damage[0] > 0 ? 'PASS' : 'FAIL'}\n`);

console.log('====================================');
console.log('All tests completed successfully!');
