/**
 * Interactive visualization tool for Sherlock and Anagrams problem
 * Shows which substrings are being grouped as anagrams
 */

interface AnagramGroup {
  substrings: string[];
  count: number;
}

interface LengthAnalysis {
  length: number;
  totalSubstrings: number;
  groups: Map<string, AnagramGroup>;
  totalPairs: number;
}

export function visualizeAnagrams(input: string): void {
  if (!input.trim() || input.trim().length === 1) {
    console.log("Input too short");
    return;
  }

  const str = input.trim();
  const len = str.length;

  console.log("\n" + "=".repeat(80));
  console.log(`ANALYZING: "${str}"`);
  console.log("=".repeat(80));

  // Step 1: Extract all substrings
  const substringsByLength = new Map<number, string[]>();
  for (let startIndx = 0; startIndx < len; startIndx += 1) {
    for (let endIndx = startIndx + 1; endIndx <= len; endIndx += 1) {
      const item = str.slice(startIndx, endIndx);
      const length = item.length;
      if (!substringsByLength.has(length)) {
        substringsByLength.set(length, []);
      }
      substringsByLength.get(length)!.push(item);
    }
  }

  // Step 2: Analyze each length group
  let totalPairs = 0;

  for (let size = 1; size <= len; size++) {
    const substrings = substringsByLength.get(size) || [];
    if (substrings.length === 0) continue;

    console.log(`\n${"─".repeat(80)}`);
    console.log(`LENGTH ${size}: ${substrings.length} substrings`);
    console.log(`${"─".repeat(80)}`);

    // Group by ASCII sum
    const groupsBySum = new Map<number, string[]>();
    for (const substr of substrings) {
      const sum = getASCIISum(substr);
      if (!groupsBySum.has(sum)) {
        groupsBySum.set(sum, []);
      }
      groupsBySum.get(sum)!.push(substr);
    }

    console.log(`\nGrouped by ASCII Sum:`);

    let lengthPairs = 0;
    const sortedSums = Array.from(groupsBySum.keys()).sort((a, b) => b - a);

    for (const sum of sortedSums) {
      const group = groupsBySum.get(sum)!;
      const pairs = group.length > 1 ? (group.length - 1) * group.length / 2 : 0;
      lengthPairs += pairs;

      // Check for false positives (non-anagrams with same sum)
      const hasAnagrams = areAllAnagrams(group);
      const mark = hasAnagrams ? "✓" : "⚠️ FALSE POSITIVE";

      console.log(`  Sum ${sum}: ${JSON.stringify(group)} → ${group.length} items → ${pairs} pairs ${mark}`);

      if (!hasAnagrams) {
        console.log(`    ⚠️  Not all items are actual anagrams!`);
        printAnagramDetails(group);
      }
    }

    console.log(`\n  LENGTH ${size} TOTAL: ${lengthPairs} pairs`);
    totalPairs += lengthPairs;
  }

  console.log(`\n${"=".repeat(80)}`);
  console.log(`TOTAL ANAGRAM PAIRS: ${totalPairs}`);
  console.log(`${"=".repeat(80)}\n`);
}

function getASCIISum(str: string): number {
  return str.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
}

function areAllAnagrams(substrings: string[]): boolean {
  if (substrings.length <= 1) return true;

  const sorted = substrings.map(s => s.split("").sort().join(""));
  const first = sorted[0];
  return sorted.every(s => s === first);
}

function printAnagramDetails(substrings: string[]): void {
  for (const substr of substrings) {
    const sorted = substr.split("").sort().join("");
    const freq = getCharFrequency(substr);
    console.log(`      "${substr}" → sorted: "${sorted}" → freq: ${JSON.stringify(freq)}`);
  }
}

function getCharFrequency(str: string): Record<string, number> {
  const freq: Record<string, number> = {};
  for (const ch of str) {
    freq[ch] = (freq[ch] || 0) + 1;
  }
  return freq;
}

// Export function for comparing the buggy vs correct approach
export function compareApproaches(input: string): void {
  console.log("\n" + "=".repeat(80));
  console.log("COMPARING: ASCII SUM vs PROPER ANAGRAM DETECTION");
  console.log("=".repeat(80));

  const str = input.trim();
  const len = str.length;

  // Extract all substrings
  const substringsByLength = new Map<number, string[]>();
  for (let startIndx = 0; startIndx < len; startIndx += 1) {
    for (let endIndx = startIndx + 1; endIndx <= len; endIndx += 1) {
      const item = str.slice(startIndx, endIndx);
      const length = item.length;
      if (!substringsByLength.has(length)) {
        substringsByLength.set(length, []);
      }
      substringsByLength.get(length)!.push(item);
    }
  }

  let asciiSumCount = 0;
  let properAnagramCount = 0;

  for (let size = 1; size <= len; size++) {
    const substrings = substringsByLength.get(size) || [];
    if (substrings.length === 0) continue;

    // ASCII Sum Approach (buggy)
    const groupsBySum = new Map<number, string[]>();
    for (const substr of substrings) {
      const sum = getASCIISum(substr);
      if (!groupsBySum.has(sum)) {
        groupsBySum.set(sum, []);
      }
      groupsBySum.get(sum)!.push(substr);
    }

    for (const group of groupsBySum.values()) {
      const pairs = group.length > 1 ? (group.length - 1) * group.length / 2 : 0;
      asciiSumCount += pairs;
    }

    // Proper Anagram Detection
    const groupsByCharFreq = new Map<string, string[]>();
    for (const substr of substrings) {
      const key = substr.split("").sort().join("");
      if (!groupsByCharFreq.has(key)) {
        groupsByCharFreq.set(key, []);
      }
      groupsByCharFreq.get(key)!.push(substr);
    }

    for (const group of groupsByCharFreq.values()) {
      const pairs = group.length > 1 ? (group.length - 1) * group.length / 2 : 0;
      properAnagramCount += pairs;
    }
  }

  console.log(`\nASCII Sum Approach: ${asciiSumCount} pairs (BUGGY - has false positives)`);
  console.log(`Proper Anagram Detection: ${properAnagramCount} pairs (CORRECT)`);
  console.log(`Difference: ${asciiSumCount - properAnagramCount} pairs are FALSE POSITIVES\n`);
}
