/**
 * demo.js — runs Insertion Sort on all required scenarios and records timing
 * for best/worst/average case analysis. Execute with `npm start`.
 */
const {
  insertionSort,
  insertionSortDescending,
  insertionSortInstrumented,
} = require('./insertionSort');

function runCase(name, input, sortFn = insertionSort) {
  const before = [...input];
  const after = sortFn([...input]);
  console.log(`\n  📋 ${name}`);
  console.log(`     Before: [${before.slice(0, 12).join(', ')}${before.length > 12 ? ', ...' : ''}]`);
  console.log(`     After:  [${after.slice(0, 12).join(', ')}${after.length > 12 ? ', ...' : ''}]`);
}

// Helper: time a sort over multiple runs and return average milliseconds
function timeSort(input, runs = 5) {
  let total = 0;
  for (let r = 0; r < runs; r++) {
    const copy = [...input];
    const start = process.hrtime.bigint();
    insertionSort(copy);
    const end = process.hrtime.bigint();
    total += Number(end - start) / 1e6; // ns → ms
  }
  return (total / runs).toFixed(3);
}

console.log('═══════════════════════════════════════════════════════════════');
console.log('  Insertion Sort — Demonstration & Timing Analysis');
console.log('═══════════════════════════════════════════════════════════════');

console.log('\n🔢 CORRECTNESS — Required test arrays');

runCase('Small array', [5, 2, 4, 6, 1, 3]);
runCase('Nearly sorted (best case)', [1, 2, 3, 5, 4, 6, 7, 9, 8, 10]);
runCase('Reversed (worst case)', [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
runCase('All identical', [7, 7, 7, 7, 7]);
runCase('Empty', []);
runCase('Single element', [42]);
runCase('Descending variant', [5, 2, 4, 6, 1, 3], insertionSortDescending);

console.log('\n\n⏱️  TIMING ANALYSIS — best vs worst vs average (avg of 5 runs)');

const sizes = [100, 500, 1000, 2000];

console.log('\n  Best case (already sorted):');
for (const size of sizes) {
  const sorted = Array.from({ length: size }, (_, i) => i);
  console.log(`     n=${size.toString().padStart(4)}:  ${timeSort(sorted)} ms`);
}

console.log('\n  Worst case (reverse sorted):');
for (const size of sizes) {
  const reversed = Array.from({ length: size }, (_, i) => size - i);
  console.log(`     n=${size.toString().padStart(4)}:  ${timeSort(reversed)} ms`);
}

console.log('\n  Average case (random):');
for (const size of sizes) {
  let seed = 12345;
  const lcg = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff);
  const random = Array.from({ length: size }, () => lcg() % 10000);
  console.log(`     n=${size.toString().padStart(4)}:  ${timeSort(random)} ms`);
}

console.log('\n\n📊 COMPARISON & SHIFT COUNTS (n=10)');

const best = insertionSortInstrumented([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
const worst = insertionSortInstrumented([10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
let seed = 999;
const lcg = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff);
const rnd = Array.from({ length: 10 }, () => lcg() % 100);
const avg = insertionSortInstrumented([...rnd]);

console.log(`\n  Best case:    ${best.comparisons} comparisons, ${best.shifts} shifts`);
console.log(`  Average case: ${avg.comparisons} comparisons, ${avg.shifts} shifts`);
console.log(`  Worst case:   ${worst.comparisons} comparisons, ${worst.shifts} shifts`);

console.log('\n');
