export function getGridLandMetro(
  n: number,
  m: number,
  k: number,
  tracks: number[][],
) {
  if (n === 0 || m === 0) {
    return 0;
  }
  if (k === 0) {
    return n * m;
  }

  const outputArr = new Array(n).fill(true).map(() => [0, 0]);

  tracks.forEach((track) => {
    const [row, startCol, endCold] = track;
    const current = outputArr[row - 1];
    const [currentTrackStart, currentTrackEnd] = current;
    outputArr[row - 1] = [
      currentTrackStart > startCol ? startCol : currentTrackEnd,
      currentTrackEnd > endCold ? currentTrackEnd : endCold,
    ];
  });

  return outputArr
    .map((track) => {
      const subtrack = track[1] - (track[0] ? track[0] - 1 : 0);
      const emptyTracks = m - subtrack;
      return emptyTracks;
    })
    .reduce((a, b) => a + b, 0);
}
