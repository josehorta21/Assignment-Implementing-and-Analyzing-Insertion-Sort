# Insertion Sort — Implementation and Analysis 🃏

Insertion Sort algorithm implemented in JavaScript with comprehensive test cases, timing benchmarks (best/worst/average case), stability demonstration, and variations (descending + binary insertion sort). Built as a coursework assignment.

## 🚀 Getting Started

```bash
npm install
npm test     # 31 tests pass
npm start    # demo with correctness checks + timing analysis
```

## 📂 Project Structure

```
insertion-sort/
├── README.md
├── package.json
├── src/
│   ├── insertionSort.js       # ⭐ 4 implementations:
│   │                          #    - insertionSort (stable, ascending)
│   │                          #    - insertionSortDescending
│   │                          #    - binaryInsertionSort (variation)
│   │                          #    - instrumented version (metrics)
│   └── demo.js                # Correctness + timing benchmarks
├── tests/
│   └── insertionSort.test.js  # Jest test suite (31 tests)
└── docs/
    └── Report.pdf             # ⭐ Full analysis report
```

## 🧠 The Algorithm

Insertion Sort builds the sorted array one element at a time — exactly like sorting a hand of playing cards. For each new element (the "key"), it shifts all larger elements in the sorted region one position to the right, then inserts the key into the gap.

```js
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {  // strict ">" → stable
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}
```

## ⏱️ Complexity Analysis

| Case          | Time  | Why                                          |
| ------------- | :---: | -------------------------------------------- |
| Best (sorted) | O(n)  | Inner loop never shifts — one comparison per element |
| Average       | O(n²) | On average, each element shifts halfway back |
| Worst (rev.)  | O(n²) | Every element shifts all the way to the front |
| Space         | O(1)  | In-place — only a `key` variable and indices |

## 🛡️ Stability

Insertion Sort **IS stable**. The shift condition uses strict `>` (`arr[j] > key`), so when we reach an element equal to the key, we stop shifting and insert the key AFTER it — preserving the original relative order of equal elements.

## ✅ Test Cases

31 tests covering small/large/nearly-sorted/reversed arrays, edge cases (empty, single, all-equal, negatives, duplicates), the descending variant, the binary insertion variation, stability with equal-keyed objects, instrumented best/worst case verification, and cross-validation against `Array.prototype.sort`.

## 🔧 Variations Implemented

- **Descending** — flip the shift condition from `>` to `<`
- **Binary Insertion Sort** — use binary search to find the insertion point, reducing comparisons from O(n) to O(log n) per element (though shifts remain O(n²))

## 📄 Report

See [`docs/Report.pdf`](docs/Report.pdf) for the full report covering best/worst/average analysis with timing data, space complexity, stability, efficiency comparison with Bubble Sort and QuickSort, practical applications, and variations like Binary Insertion Sort and TimSort.
