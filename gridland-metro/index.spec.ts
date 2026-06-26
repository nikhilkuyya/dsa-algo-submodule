import { getInput } from "./data/parser";
import { getGridLandMetro } from "./index";
import { describe, expect, it } from "vitest";

describe("Grid Land Metro", () => {
  it("it no grid, return 0", () => {
    const output = getGridLandMetro(0, 0, 0, []);
    expect(output.count).toEqual(0);
  });

  it("it 2x2 and zero tracks", () => {
    const output = getGridLandMetro(2, 2, 0, []);
    expect(output.count).toEqual(4);
  });

  it("one track in one size, full size return zero", () => {
    const output = getGridLandMetro(1, 4, 1, [[1, 1, 4]]);
    expect(output.count).toEqual(0);
  });

  it("one track in one size, with only one place return m -1", () => {
    const output = getGridLandMetro(1, 4, 1, [[1, 1, 1]]);
    expect(output.count).toEqual(3);
  });

  it("given track should output 9", () => {
    const row = 4,
      column = 4,
      trackCount = 3,
      tracks = [
        [2, 2, 3],
        [3, 1, 4],
        [4, 4, 4],
      ];
    const output = getGridLandMetro(row, column, trackCount, tracks);
    expect(output.count).toEqual(9);
  });

  it("should return 12 for testcase5", () => {
    const row = 2,
      column = 9,
      k = 3,
      tracks = [
        [2, 1, 5],
        [2, 2, 4],
        [2, 8, 8],
      ];

    const output = getGridLandMetro(row, column, k, tracks);
    expect(output.count).toBe(12);
  });

  it("should return 0 for the testcase 2", () => {
    const row = 1,
      column = 5,
      k = 3;
    const tracks = [
      [1, 1, 2],
      [1, 2, 4],
      [1, 3, 5],
    ];
    const output = getGridLandMetro(row, column, k, tracks);
    expect(output.count).toBe(0);
  });

  it("should return 11 for testcase4 ", () => {
    const row = 3,
      column = 7,
      k = 4;
    const tracks = [
      [1, 1, 3],
      [2, 2, 2],
      [3, 1, 6],
      [3, 6, 6],
    ];

    const output = getGridLandMetro(row, column, k, tracks);
    expect(output.count).toBe(11);
  });

  it("should return 563860737173235856 for the input7", async () => {
    const [row,column,k,tracks] = await getInput("input7");
    const output = getGridLandMetro(+row,+column,+k,tracks);
    expect(output.count).toBe(563860737173235856);    
  });

});
