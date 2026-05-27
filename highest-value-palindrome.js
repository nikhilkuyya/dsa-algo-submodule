function highestValuePalindrome(s, n, k) {
  /**
   * Find the highest value palindrome by making at most k changes to the string.
   * @param {string} s - Input string of digits
   * @param {number} n - Length of the string (must equal s.length)
   * @param {number} k - Maximum number of changes allowed
   * @returns {string | number} The highest value palindrome or -1 if impossible
   */
  const arr = s.split('');
  const changed = new Array(n).fill(false);

  // Pass 1: Make arr a valid palindrome using minimum changes.
  // For each mismatched pair, set both to the larger digit (greedy: preserve max value).
  let lo = 0;
  let hi = n - 1;
  while (lo < hi) {
    if (arr[lo] !== arr[hi]) {
      if (k === 0) return -1;
      arr[lo] = arr[hi] = arr[lo] > arr[hi] ? arr[lo] : arr[hi];
      changed[lo] = true;
      k--;
    }
    lo++;
    hi--;
  }

  // Pass 2: With remaining k, upgrade pairs to '9' from the outside in.
  // Pairs already changed in pass 1 only cost 1 more change (not 2) because
  // one character is still the original value; we replace it with '9'.
  lo = 0;
  hi = n - 1;
  while (lo <= hi) {
    if (lo === hi) {
      if (k > 0) arr[lo] = '9';
    } else if (arr[lo] !== '9') {
      if (changed[lo] && k >= 1) {
        arr[lo] = arr[hi] = '9';
        k -= 1;
      } else if (!changed[lo] && k >= 2) {
        arr[lo] = arr[hi] = '9';
        k -= 2;
      }
    }
    lo++;
    hi--;
  }

  return arr.join('');
}

export { highestValuePalindrome };

// Example usage
// console.log(highestValuePalindrome("3242", 4, 3)); // Expected: "9449"
// console.log(highestValuePalindrome("12321", 5, 1)); // Expected: "12921"
// console.log(highestValuePalindrome("1234", 4, 4));  // Expected: "9999"
