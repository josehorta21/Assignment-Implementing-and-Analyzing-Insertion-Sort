/**
 * Insertion Sort — sorts an array of integers in ascending order, in place.
 *
 * HOW IT WORKS:
 * Insertion Sort builds the sorted array one element at a time. It maintains
 * a "sorted region" on the left. For each new element (the "key"), it shifts
 * all larger elements in the sorted region one position to the right, then
 * drops the key into the gap. This is exactly how most people sort a hand of
 * playing cards.
 *
 * Visual trace with [5, 2, 4, 6, 1, 3]:
 *   Start: [5 | 2, 4, 6, 1, 3]   (5 is the initial sorted region)
 *   key=2: shift 5 right, insert 2  →  [2, 5 | 4, 6, 1, 3]
 *   key=4: shift 5 right, insert 4  →  [2, 4, 5 | 6, 1, 3]
 *   key=6: 6 > 5, no shift          →  [2, 4, 5, 6 | 1, 3]
 *   key=1: shift 6,5,4,2 right      →  [1, 2, 4, 5, 6 | 3]
 *   key=3: shift 6,5,4 right        →  [1, 2, 3, 4, 5, 6]
 *   Done.
 *
 * COMPLEXITY:
 *   - Time (best):    O(n)   — already sorted, inner loop never shifts
 *   - Time (average): O(n²)
 *   - Time (worst):   O(n²)  — reverse sorted, every element shifts fully
 *   - Space:          O(1)   — sorts in place
 *
 * STABILITY: Insertion Sort IS stable. The shift condition uses strict
 * "greater than" (arr[j] > key), so equal elements are never shifted past
 * each other — the key is inserted AFTER any equal elements already in place,
 * preserving their original relative order.
 *
 * @param {number[]} arr - The array to sort (mutated in place)
 * @returns {number[]} The same array reference, now sorted ascending
 */
function insertionSort(arr) {
  // Edge case: empty array or single element is already sorted
  if (arr.length <= 1) return arr;

  const n = arr.length;

  // Start at index 1 — the element at index 0 is the initial "sorted region"
  for (let i = 1; i < n; i++) {
    // The element we want to insert into the sorted region
    const key = arr[i];

    // j scans backwards through the sorted region
    let j = i - 1;

    // Shift every element greater than the key one position to the right.
    // Using strict ">" (not ">=") is what makes the sort STABLE: when we
    // hit an element equal to the key, we stop, so the key lands AFTER it,
    // preserving the original relative order of equal elements.
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }

    // Drop the key into the gap we created
    arr[j + 1] = key;
  }

  return arr;
}

/**
 * Insertion Sort — DESCENDING variant.
 *
 * Only one change from the ascending version: the shift condition flips from
 * "arr[j] > key" to "arr[j] < key" so we shift smaller elements instead.
 *
 * @param {number[]} arr - The array to sort
 * @returns {number[]} The array sorted in descending order
 */
function insertionSortDescending(arr) {
  if (arr.length <= 1) return arr;

  const n = arr.length;

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    // Changed from ">" to "<" — shift elements SMALLER than the key
    while (j >= 0 && arr[j] < key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }

  return arr;
}

/**
 * Binary Insertion Sort — a variation that uses binary search to find the
 * insertion point instead of a linear backward scan.
 *
 * This reduces the number of COMPARISONS from O(n) to O(log n) per element,
 * so total comparisons drop to O(n log n). However, the number of SHIFTS
 * remains O(n²) in the worst case, because we still have to physically move
 * elements to make room. So the overall time complexity stays O(n²), but
 * with fewer comparisons — useful when comparisons are expensive (e.g.
 * comparing long strings or complex objects).
 *
 * @param {number[]} arr - The array to sort
 * @returns {number[]} The sorted array
 */
function binaryInsertionSort(arr) {
  if (arr.length <= 1) return arr;

  const n = arr.length;

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let left = 0;
    let right = i;

    // Binary search for the insertion point in the sorted region arr[0..i-1].
    // We search for the first position where arr[mid] > key, so that equal
    // elements keep their order (stability preserved).
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (arr[mid] <= key) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }

    // Shift elements from the insertion point to make room
    for (let j = i; j > left; j--) {
      arr[j] = arr[j - 1];
    }
    arr[left] = key;
  }

  return arr;
}

/**
 * Instrumented version — counts comparisons and shifts for performance
 * analysis in the report.
 */
function insertionSortInstrumented(arr) {
  if (arr.length <= 1) return { arr, comparisons: 0, shifts: 0 };

  const n = arr.length;
  let comparisons = 0;
  let shifts = 0;

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0) {
      comparisons++;
      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        shifts++;
        j--;
      } else {
        break;
      }
    }
    arr[j + 1] = key;
  }

  return { arr, comparisons, shifts };
}

module.exports = {
  insertionSort,
  insertionSortDescending,
  binaryInsertionSort,
  insertionSortInstrumented,
};
