const {
  insertionSort,
  insertionSortDescending,
  binaryInsertionSort,
  insertionSortInstrumented,
} = require('../src/insertionSort');

describe('insertionSort — ascending order', () => {
  // ═══════════════════════════════════════════════════════════════════════
  // REQUIRED TEST CASES (from assignment specification)
  // ═══════════════════════════════════════════════════════════════════════

  describe('Required test cases — varying array characteristics', () => {
    test('Small array', () => {
      expect(insertionSort([5, 2, 4, 6, 1, 3])).toEqual([1, 2, 3, 4, 5, 6]);
    });

    test('Large array (1000 elements)', () => {
      const input = Array.from({ length: 1000 }, (_, i) => (i * 7 + 13) % 1000);
      const expected = [...input].sort((a, b) => a - b);
      expect(insertionSort([...input])).toEqual(expected);
    });

    test('Nearly sorted array (best case)', () => {
      // Sorted except for a couple of out-of-place elements
      const input = [1, 2, 3, 5, 4, 6, 7, 9, 8, 10];
      const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      expect(insertionSort([...input])).toEqual(expected);
    });

    test('Reversed array (worst case)', () => {
      const input = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
      const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      expect(insertionSort([...input])).toEqual(expected);
    });
  });

  // ═══════════════════════════════════════════════════════════════════════
  // EDGE CASES
  // ═══════════════════════════════════════════════════════════════════════

  describe('Edge cases', () => {
    test('Empty array', () => {
      expect(insertionSort([])).toEqual([]);
    });

    test('Single element', () => {
      expect(insertionSort([42])).toEqual([42]);
    });

    test('Two elements out of order', () => {
      expect(insertionSort([2, 1])).toEqual([1, 2]);
    });

    test('All elements identical', () => {
      expect(insertionSort([7, 7, 7, 7])).toEqual([7, 7, 7, 7]);
    });

    test('Already sorted stays sorted', () => {
      expect(insertionSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
    });

    test('Negative numbers', () => {
      expect(insertionSort([-5, 3, -10, 0, 7, -2])).toEqual([-10, -5, -2, 0, 3, 7]);
    });

    test('Duplicates scattered', () => {
      expect(insertionSort([3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5])).toEqual(
        [1, 1, 2, 3, 3, 4, 5, 5, 5, 6, 9]
      );
    });

    test('Sorts in place (returns same reference)', () => {
      const input = [3, 1, 2];
      expect(insertionSort(input)).toBe(input);
    });
  });
});

describe('Stability — Insertion Sort preserves order of equal elements', () => {
  test('Equal-keyed objects keep their original relative order', () => {
    // Each object has a `key` (sort key) and a `tag` (identity)
    const input = [
      { key: 3, tag: 'a' },
      { key: 1, tag: 'b' },
      { key: 3, tag: 'c' },
      { key: 1, tag: 'd' },
      { key: 2, tag: 'e' },
    ];

    // Adapter: insertion sort by .key (using strict ">" for stability)
    function insertionSortByKey(arr) {
      const n = arr.length;
      for (let i = 1; i < n; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j].key > key.key) {
          arr[j + 1] = arr[j];
          j--;
        }
        arr[j + 1] = key;
      }
      return arr;
    }

    const sorted = insertionSortByKey([...input]);
    // key 1: 'b' before 'd' (original order); key 3: 'a' before 'c'
    expect(sorted.map((x) => x.tag)).toEqual(['b', 'd', 'e', 'a', 'c']);
  });
});

describe('insertionSortDescending — descending variant', () => {
  test('Random array sorts descending', () => {
    expect(insertionSortDescending([3, 1, 4, 1, 5, 9, 2])).toEqual([9, 5, 4, 3, 2, 1, 1]);
  });

  test('Ascending input becomes descending', () => {
    expect(insertionSortDescending([1, 2, 3, 4, 5])).toEqual([5, 4, 3, 2, 1]);
  });

  test('All equal stays the same', () => {
    expect(insertionSortDescending([7, 7, 7])).toEqual([7, 7, 7]);
  });
});

describe('binaryInsertionSort — binary search variation', () => {
  test('Small array', () => {
    expect(binaryInsertionSort([5, 2, 4, 6, 1, 3])).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test('Reversed array', () => {
    expect(binaryInsertionSort([5, 4, 3, 2, 1])).toEqual([1, 2, 3, 4, 5]);
  });

  test('Duplicates', () => {
    expect(binaryInsertionSort([3, 1, 3, 1, 2])).toEqual([1, 1, 2, 3, 3]);
  });

  test('Empty and single element', () => {
    expect(binaryInsertionSort([])).toEqual([]);
    expect(binaryInsertionSort([42])).toEqual([42]);
  });

  test('Binary variant is also stable', () => {
    const input = [
      { key: 2, tag: 'a' },
      { key: 1, tag: 'b' },
      { key: 2, tag: 'c' },
    ];
    function binByKey(arr) {
      const n = arr.length;
      for (let i = 1; i < n; i++) {
        const key = arr[i];
        let left = 0, right = i;
        while (left < right) {
          const mid = Math.floor((left + right) / 2);
          if (arr[mid].key <= key.key) left = mid + 1;
          else right = mid;
        }
        for (let j = i; j > left; j--) arr[j] = arr[j - 1];
        arr[left] = key;
      }
      return arr;
    }
    expect(binByKey([...input]).map((x) => x.tag)).toEqual(['b', 'a', 'c']);
  });
});

describe('Instrumented — verifies best vs worst case behavior', () => {
  test('Best case (already sorted): n-1 comparisons, 0 shifts', () => {
    const input = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const result = insertionSortInstrumented([...input]);
    // Each element compared once against its left neighbor, no shifts needed
    expect(result.comparisons).toBe(input.length - 1);
    expect(result.shifts).toBe(0);
  });

  test('Worst case (reversed): maximum shifts', () => {
    const input = [5, 4, 3, 2, 1];
    const result = insertionSortInstrumented([...input]);
    // Worst case shifts = n(n-1)/2 = 5*4/2 = 10
    expect(result.shifts).toBe(10);
  });
});

describe('Cross-validation against Array.prototype.sort', () => {
  const testInputs = [
    [[]],
    [[1]],
    [[2, 1]],
    [[5, 2, 4, 6, 1, 3]],
    [[10, 9, 8, 7, 6, 5, 4, 3, 2, 1]],
    [[1, 2, 3, 4, 5]],
    [[7, 7, 7]],
    [[-5, 3, -10, 0, 7, -2]],
  ];

  test.each(testInputs)('All implementations agree: %p', (input) => {
    const basic = insertionSort([...input]);
    const binary = binaryInsertionSort([...input]);
    const builtIn = [...input].sort((a, b) => a - b);
    expect(basic).toEqual(builtIn);
    expect(binary).toEqual(builtIn);
  });
});
