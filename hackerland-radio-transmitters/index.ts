
export function getTransmittersPosistions(housesPositions: number[], strengthOfTransmistter: number) {
    const housesPositionsSorted = housesPositions.map(x => x).sort((a,b) => a -b);
    const starttHouse = housesPositionsSorted[0];
    const antennaPositions: number[] = [];
    getNextTransmittersPosition(housesPositionsSorted,strengthOfTransmistter,starttHouse, antennaPositions);
    return antennaPositions;
}

function getNextTransmittersPosition(housesPositions: number[], strengthOfTransmitter: number, startHousePos: number, antennaPositions: number[]) {
    const maxAntennaPosition = startHousePos + strengthOfTransmitter;
    const maxAntennaPos = housesPositions.findLastIndex((housePosition) => (housePosition > startHousePos && housePosition <= maxAntennaPosition));

    let nextStartHouseIdx : number;
    
    if (maxAntennaPos === -1) {
        antennaPositions.push(startHousePos);
        const nextAntennaPos = startHousePos + strengthOfTransmitter;
        nextStartHouseIdx = housesPositions.findIndex((housePos) => { return housePos > nextAntennaPos; });  
    }else {
        antennaPositions.push(housesPositions[maxAntennaPos]);
        const nextAntennaPos = housesPositions[maxAntennaPos] + strengthOfTransmitter;
        nextStartHouseIdx = housesPositions.findIndex((housePos) => housePos > nextAntennaPos);
    }

    if (nextStartHouseIdx  === -1) {
        return antennaPositions;
    }
    const nextStartHousePos = housesPositions[nextStartHouseIdx];
    return getNextTransmittersPosition(housesPositions,strengthOfTransmitter,nextStartHousePos,antennaPositions);
}