import { getGridLandMetro } from './index';
import { describe, expect, it } from 'vitest';


describe("Grid Land Metro", () => {
    it("it no grid, return 0" ,() => {
        const output = getGridLandMetro(0,0,0,[]);
        expect(output).toEqual(0);
    })

    it('it 2x2 and zero tracks', () => {
        const output = getGridLandMetro(2,2,0,[]);
        expect(output).toEqual(4);
    })

    it("one track in one size, full size return zero", () => {
        const output = getGridLandMetro(1,4,1,[[1,1,4]]);
        expect(output).toEqual(0);
    })

    it("one track in one size, with only one place return m -1", () => {
        const output = getGridLandMetro(1,4,1,[[1,1,1]]);
        expect(output).toEqual(3);
    })


})