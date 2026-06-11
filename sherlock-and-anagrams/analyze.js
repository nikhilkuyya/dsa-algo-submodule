// Simple analysis script to find the issue

const testInput = "dbcfibibcheigfccacfegicigcefieeeeegcghggdheichgafhdigffgifidfbeaccadabecbdcgieaffbigffcecahafcafhcdg";

function getASCIISum(str) {
  return str.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
}

function getSorted(str) {
  return str.split("").sort().join("");
}

function compareApproaches(input) {
  console.log("\n" + "=".repeat(80));
  console.log("COMPARING: ASCII SUM vs PROPER ANAGRAM DETECTION");
  console.log("=".repeat(80));

  const str = input.trim();
  const len = str.length;

  // Extract all substrings
  const substringsByLength = new Map();
  for (let startIndx = 0; startIndx < len; startIndx += 1) {
    for (let endIndx = startIndx + 1; endIndx <= len; endIndx += 1) {
      const item = str.slice(startIndx, endIndx);
      const length = item.length;
      if (!substringsByLength.has(length)) {
        substringsByLength.set(length, []);
      }
      substringsByLength.get(length).push(item);
    }
  }

  let asciiSumCount = 0;
  let properAnagramCount = 0;
  let falsePositives = 0;

  for (let size = 1; size <= len; size++) {
    const substrings = substringsByLength.get(size) || [];
    if (substrings.length === 0) continue;

    // ASCII Sum Approach (buggy)
    const groupsBySum = new Map();
    for (const substr of substrings) {
      const sum = getASCIISum(substr);
      if (!groupsBySum.has(sum)) {
        groupsBySum.set(sum, []);
      }
      groupsBySum.get(sum).push(substr);
    }

    for (const group of groupsBySum.values()) {
      const pairs = group.length > 1 ? (group.length - 1) * group.length / 2 : 0;
      asciiSumCount += pairs;

      // Check for false positives
      const sorted = group.map(s => getSorted(s));
      const allSame = sorted.every(s => s === sorted[0]);
      if (!allSame) {
        falsePositives += pairs;
      }
    }

    // Proper Anagram Detection
    const groupsByCharFreq = new Map();
    for (const substr of substrings) {
      const key = getSorted(substr);
      if (!groupsByCharFreq.has(key)) {
        groupsByCharFreq.set(key, []);
      }
      groupsByCharFreq.get(key).push(substr);
    }

    for (const group of groupsByCharFreq.values()) {
      const pairs = group.length > 1 ? (group.length - 1) * group.length / 2 : 0;
      properAnagramCount += pairs;
    }
  }

  console.log(`\nASCII Sum Approach:        ${asciiSumCount} pairs (BUGGY - has false positives)`);
  console.log(`Proper Anagram Detection:  ${properAnagramCount} pairs (CORRECT)`);
  console.log(`\nFalse Positives:           ${falsePositives} extra pairs counted`);
  console.log(`Difference:                ${asciiSumCount - properAnagramCount} = ${falsePositives}`);
  console.log(`\nExpected from test:        1464`);
  console.log(`Current algorithm returns: ${asciiSumCount}`);

  // Show example false positive
  console.log("\n" + "─".repeat(80));
  console.log("FINDING FALSE POSITIVES (example):");
  console.log("─".repeat(80));

  for (let size = 2; size <= 4; size++) {
    const substrings = substringsByLength.get(size) || [];
    const groupsBySum = new Map();

    for (const substr of substrings) {
      const sum = getASCIISum(substr);
      if (!groupsBySum.has(sum)) {
        groupsBySum.set(sum, []);
      }
      groupsBySum.get(sum).push(substr);
    }

    for (const [sum, group] of groupsBySum.entries()) {
      if (group.length <= 1) continue;

      const sorted = group.map(s => getSorted(s));
      const allSame = sorted.every(s => s === sorted[0]);

      if (!allSame && group.length <= 5) {
        console.log(`\nLength ${size}, Sum ${sum}: ${JSON.stringify(group)}`);
        group.forEach(item => {
          console.log(`  "${item}" → "${getSorted(item)}"`);
        });
        console.log(`  ⚠️  These are NOT anagrams but have the same ASCII sum!`);
        break;
      }
    }
  }
}

compareApproaches(testInput);
