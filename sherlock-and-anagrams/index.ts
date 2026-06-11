export function sherlockAndAnagrams(input: string) {
  if (!input.trim() || input.trim().length === 1) {
    return {arr: [], permutations: [], count: 0};
  }

  const str = input.trim();
  const len = str.length;
  const permutations = new Array(len + 1).fill(true).map((x) => [] as string[]);

  for (let startIndx = 0; startIndx < len; startIndx += 1) {
    for (let endIndx = startIndx + 1; endIndx <= len; endIndx += 1) {
      const item = str.slice(startIndx, endIndx);
      const itemLength = item.length;
      permutations[itemLength].push(item);
    }
  }

  const arr = [];
  let counter = 0;
  for (let sz = 0; sz < permutations.length; sz += 1) {
    const listOfSzPermutations = permutations[sz];
    const mapOfSameSetOfCombinationBySum = new Map<number, string[]>();

    for (let item of listOfSzPermutations) {
      const combination = getCombination(item);
      const combinationStr =
        mapOfSameSetOfCombinationBySum.get(combination) || [];
      if (combinationStr) {
        combinationStr.push(item);
      }
      mapOfSameSetOfCombinationBySum.set(combination, combinationStr);
    }
    for(let [num, sArr] of mapOfSameSetOfCombinationBySum.entries()) {
        const len = sArr.length;
        counter += ((len - 1)*(len))/2
    }
    arr.push(mapOfSameSetOfCombinationBySum);
  }

  return { arr, permutations, count : counter };
}

function getCombination(item: string): number {
  return item.split("").reduce((acc, ch) => {
    return acc + ch.charCodeAt(0);
  }, 0);
}


