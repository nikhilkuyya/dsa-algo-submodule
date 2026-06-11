# Sherlock and Anagrams - Algorithm Visualization

## Problem: Count anagram pairs in all substrings

For input string `"abba"`, find how many pairs of substrings are anagrams of each other.

---

## Step 1: Extract All Substrings and Group by Length

```
Input: "abba" (indices: a₀ b₁ b₂ a₃)

Length 1 Substrings:
├── a (index 0)
├── b (index 1)
├── b (index 2)
└── a (index 3)

Length 2 Substrings:
├── ab (0-1)
├── bb (1-2)
└── ba (2-3)

Length 3 Substrings:
├── abb (0-2)
└── bba (1-3)

Length 4 Substrings:
└── abba (0-3)
```

---

## Step 2: Detect Anagrams Using ASCII Sum

Two strings are anagrams if the sum of ASCII values of their characters is equal.

### For Each Length Group:

#### **Length 1: [a, b, b, a]**

```
Character → ASCII Sum
─────────────────────
a → 97
b → 98
b → 98  
a → 97

Grouped by Sum:
├── Sum 97: [a, a]        ← 2 anagrams found!
└── Sum 98: [b, b]        ← 2 anagrams found!
```

**Pairs from Length 1:**
- (a₀, a₃) = 1 pair
- (b₁, b₂) = 1 pair
- **Subtotal: 2 pairs**

---

#### **Length 2: [ab, bb, ba]**

```
Substring → ASCII Sum (char1 + char2)
──────────────────────────────────────
ab → 97 + 98 = 195
bb → 98 + 98 = 196
ba → 98 + 97 = 195

Grouped by Sum:
├── Sum 195: [ab, ba]     ← 2 anagrams found! (ab and ba are anagrams)
└── Sum 196: [bb]         ← only 1, no pair
```

**Pairs from Length 2:**
- (ab, ba) = 1 pair
- **Subtotal: 1 pair**

---

#### **Length 3: [abb, bba]**

```
Substring → ASCII Sum (char1 + char2 + char3)
───────────────────────────────────────────────
abb → 97 + 98 + 98 = 293
bba → 98 + 98 + 97 = 293

Grouped by Sum:
└── Sum 293: [abb, bba]   ← 2 anagrams found! (abb and bba are anagrams)
```

**Pairs from Length 3:**
- (abb, bba) = 1 pair
- **Subtotal: 1 pair**

---

#### **Length 4: [abba]**

```
Substring → ASCII Sum
──────────────────────
abba → 97 + 98 + 98 + 97 = 390

Grouped by Sum:
└── Sum 390: [abba]       ← only 1, no pair
```

**Pairs from Length 4:**
- **Subtotal: 0 pairs**

---

## Step 3: Calculate Total Anagram Pairs

Using the **combination formula**: for `n` identical items, number of pairs = `(n-1) × n / 2`

```
Length 1:
├── Sum 97: 2 items → (2-1) × 2 / 2 = 1 pair
├── Sum 98: 2 items → (2-1) × 2 / 2 = 1 pair
└── Subtotal: 2 pairs

Length 2:
├── Sum 195: 2 items → (2-1) × 2 / 2 = 1 pair
└── Subtotal: 1 pair

Length 3:
├── Sum 293: 2 items → (2-1) × 2 / 2 = 1 pair
└── Subtotal: 1 pair

Length 4:
├── Sum 390: 1 item → 0 pairs
└── Subtotal: 0 pairs

─────────────────────────────
TOTAL: 2 + 1 + 1 + 0 = 4 pairs ✓
```

---

## Why the Formula Works

If you have `n` items that are all anagrams of each other, the number of unique pairs you can make is:

```
Example: 3 anagrams [x₁, x₂, x₃]
Pairs: (x₁,x₂), (x₁,x₃), (x₂,x₃) = 3 pairs

Formula: (n-1) × n / 2 = (3-1) × 3 / 2 = 2 × 3 / 2 = 3 ✓
```

This is the combination formula C(n, 2) = n! / (2!(n-2)!)

---

## Algorithm Summary

```
for each substring length (1 to n):
  group substrings by their ASCII sum
  for each group:
    if group has k items:
      count += (k-1) × k / 2
```

**Time Complexity:** O(n²) for generating substrings + O(n²) for grouping = **O(n²)**

**Space Complexity:** O(n²) for storing all substrings

---

## Real Example: "abba" → 4

| Pair | Type | Reason |
|------|------|--------|
| (a, a) | Length 1 | Both are 'a' |
| (b, b) | Length 1 | Both are 'b' |
| (ab, ba) | Length 2 | Both contain 1 'a' and 1 'b' (anagrams) |
| (abb, bba) | Length 3 | Both contain 1 'a' and 2 'b' (anagrams) |

**Total: 4 anagram pairs**
