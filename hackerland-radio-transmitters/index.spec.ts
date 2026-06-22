import {  describe, it, expect } from 'vitest';
import { getTransmittersPosistions as getTransmitters } from '.';
import fs from 'node:fs';
import path from 'node:path';
describe("hackerland radio transmitter", () => {

    it("should return three [2,5,9] for [1,2,3,5,9]", () => {
        const positionsOfHouses = [1,2,3,5,9];
        const output = getTransmitters(positionsOfHouses,1);
        expect(output).toEqual([2,5,9])
    })

    it("should return four intially [1,3,5,9] for [1,2,3,4,5,9]", () => {
        const positionsOfHouses = [1,2,3,4,5,9];
        const output = getTransmitters(positionsOfHouses,1);
        expect(output).toEqual([2,5,9])
    })

    it("should return thee for [7 2 4 6 5 9 12 11]", () => {
        const positionsOfHouses = [7,2,4,6,5,9,12,11].map(a => a).sort((a,b) => a - b);
        const output = getTransmitters(positionsOfHouses,2);
        expect(output).toEqual([4,9,12]);
    });

    it("should return the correct number of 620 of transmitters for the big array", () => {
        const positionsOfHouses = fs.readFileSync(path.join(__dirname, "test-data", "big-array.txt"), "utf8").split(" ").map(Number).map(a => a).sort((a, b) => a - b);
        const output = getTransmitters(positionsOfHouses,80);
        expect(output.length).toEqual(620);
    })
})