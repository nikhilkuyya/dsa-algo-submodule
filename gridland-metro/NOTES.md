# Gridland Metro — Bug Analysis

## Problem
Count grid cells NOT covered by any railway track. Each track covers a row from `startCol` to `endCol` (inclusive).

## Bugs in Current Solution

### 1. Wrong interval merging (critical)
The current code stores only **one** interval per row — the `[min(start), max(end)]` across all tracks in that row. This incorrectly covers the full span even when tracks don't overlap.

**Example** (test case expecting 12, n=2, m=9):
- Tracks in row 2: `[1,5]`, `[2,4]`, `[8,8]`
- Current code merges to `[1,8]` → counts 8 covered cells → returns `18 - 8 = 10` (wrong)
- Correct: merge `[1,5]` + `[2,4]` → `[1,5]`, keep `[8,8]` separate → 5+1=6 covered → `18 - 6 = 12` (correct)

**Fix:** Store a list of intervals per row, sort by start column, then merge only truly overlapping intervals (`intervals[i].start <= last.end`).

### 2. Integer overflow for large inputs
`n` and `m` can each be up to 10^9, so `n * m` can reach 10^18, which exceeds JavaScript's `Number.MAX_SAFE_INTEGER` (~9 × 10^15). Use `BigInt` for the final count calculation.

## Correct Algorithm
1. Group tracks by row into a `Map<row, interval[]>`.
2. For each row: sort intervals by start col, merge overlapping ones.
3. Sum covered cells across all rows using `BigInt`.
4. Return `BigInt(n) * BigInt(m) - coveredCells`.
