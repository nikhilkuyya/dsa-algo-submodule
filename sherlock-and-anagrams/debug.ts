import { visualizeAnagrams, compareApproaches } from "./visualizer";

// Debug the failing test case
const testInput = "dbcfibibcheigfccacfegicigcefieeeeegcghggdheichgafhdigffgifidfbeaccadabecbdcgieaffbigffcecahafcafhcdg";

console.log("\n\n📊 DEBUGGING SHERLOCK AND ANAGRAMS\n");

// Show comparison
compareApproaches(testInput);

// Detailed visualization (shows first few lengths)
console.log("\n\n🔍 DETAILED ANALYSIS (first 3 substring lengths):\n");

const str = testInput.trim();
const len = str.length;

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

function getASCIISum(s: string): number {
  return s.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
}

for (let size = 1; size <= 3; size++) {
  const substrings = substringsByLength.get(size) || [];
  console.log(`\n${"─".repeat(80)}`);
  console.log(`LENGTH ${size}: ${substrings.length} total substrings`);
  console.log(`${"─".repeat(80)}`);

  const groupsBySum = new Map<number, string[]>();
  for (const substr of substrings) {
    const sum = getASCIISum(substr);
    if (!groupsBySum.has(sum)) {
      groupsBySum.set(sum, []);
    }
    groupsBySum.get(sum)!.push(substr);
  }

  // Show groups with multiple items
  const groupsWithMultiple = Array.from(groupsBySum.entries())
    .filter(([_, group]) => group.length > 1)
    .sort((a, b) => b[1].length - a[1].length);

  console.log(`Groups with multiple items: ${groupsWithMultiple.length}`);

  for (const [sum, group] of groupsWithMultiple.slice(0, 5)) {
    console.log(`\n  Sum ${sum}: [${group.join(", ")}]`);

    // Check if they're real anagrams
    const sorted = group.map(s => s.split("").sort().join(""));
    const allSame = sorted.every(s => s === sorted[0]);

    if (!allSame) {
      console.log(`    ⚠️  FALSE POSITIVE! These are NOT anagrams:`);
      group.forEach((item, idx) => {
        console.log(`      "${item}" → sorted: "${sorted[idx]}"`);
      });
    } else {
      console.log(`    ✓ All are anagrams`);
    }
  }
}
