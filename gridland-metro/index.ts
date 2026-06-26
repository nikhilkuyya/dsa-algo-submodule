export function getGridLandMetro(
  n: number,
  m: number,
  k: number,
  tracks: number[][],
) {
  if (n === 0 || m === 0) {
    return {
      trackStatus: [],
      count: 0,
    };
  }

  if (k === 0) {
    return { count: n * m, trackStatus: [] };
  }

  const trackTrackMap = new Map<number, [number, number][]>();

  tracks.forEach((track) => {
    const [row, startCol, endCol] = track;
    const currentTracks = trackTrackMap.get(row) || [];
    const newCurrentTracks = merging([...currentTracks,[startCol,endCol] as [number,number]]);
    trackTrackMap.set(row,newCurrentTracks);
  });
  const trackStatus = Array.from(trackTrackMap.values()).map(
    (tracksCovered) => {
      const filledTracks = tracksCovered.reduce((acc, track) => {
        return acc + Math.abs(track[1] - track[0] + 1);
      }, 0);
      const emptyTracks = m - filledTracks ;
      return emptyTracks;
    },
  );
  const count = trackStatus.reduce((a, b) => a + BigInt(b), 0n) +
      BigInt(n - Array.from(trackTrackMap.keys()).length) * BigInt(m)
  return {
    outputArr: trackTrackMap,
    trackStatus,
    count
  };
}

function merging(tracks: [number,number][]): [number,number][] {

  const sortedTrackBasedonFirstIndex = tracks.map((data) => [...data]).sort((t1,t2) => t1[0] - t2[0]);
  const merged : [number,number][]= [[...tracks[0]]];

  for(let it = 1; it < sortedTrackBasedonFirstIndex.length ; it += 1){
    const currentTrack = sortedTrackBasedonFirstIndex[it];
    const [currentTrackStart, currentTrackEnd] = currentTrack;
    const latestFinal = merged[merged.length - 1][1];
    if(currentTrackStart <= latestFinal) {
      merged[merged.length - 1][1] = Math.max(latestFinal,currentTrackEnd);
    }else {
      merged.push([...currentTrack] as [number,number]);
    }
  }
  return merged;
}
