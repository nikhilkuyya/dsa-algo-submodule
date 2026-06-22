/**
 * Get the Transmistters at the locations of houses installed
 * @param numberOfHouse number of Houses in UniDirection space
 * @param strengthOfTransmister number of Distance transmitter can cover
 * @param positionsOfHouses locations of houses at the positions
 */
export function getTransmitters(
  numberOfHouse: number,
  strengthOfTransmister: number,
  positionsOfHouses: number[],
): number[] {
  positionsOfHouses = positionsOfHouses.map((a) => a).sort((a, b) => a - b);
  if (numberOfHouse <= 1) {
    return positionsOfHouses;
  }

  const antennaPositions: number[] = [];

  function getNewAntenaPosition(
    startHouse: number,
    coverHouse: number,
  ): number {
    return positionsOfHouses.findLastIndex((a: number) => a <= coverHouse);
  }
  let startHouse = positionsOfHouses[0]; 
  let coverHouse = startHouse;
  let lastAntena = positionsOfHouses[positionsOfHouses.length - 1];
  for (
    let antenaHouse = startHouse;
    coverHouse < lastAntena;
  ) {    
    const coverHouse = antenaHouse + strengthOfTransmister;
    const antenaHouseIndex = getNewAntenaPosition(startHouse, coverHouse);
    antenaHouse = positionsOfHouses[antenaHouseIndex];
    antennaPositions.push(antenaHouse);
    antenaHouse = coverHouse + strengthOfTransmister; 
    console.log({antenaHouseIndex, antenaHouse, antennaPositions})
  }

  return antennaPositions;
}
