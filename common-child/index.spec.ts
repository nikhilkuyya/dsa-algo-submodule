import {describe, it, test, expect } from 'vitest';
import { commonChild } from '.';

describe('commonChild', () => {
    it('given ABCD and ABDC should give three',() => {
        const output = commonChild('ABCD','ABDC');
        expect(output.count).toEqual(3);
    })

    it('HARRY & SALLY should return 2', () => {
        const output = commonChild('HARRY','SALLY');
        expect(output.count).toEqual(2);
    })

    it("SHINCHAN & NOHARAAA return 3", () => {
        const output = commonChild("SHINCHAN","NOHARAAA");
        expect(output.commonCharacter.join('')).toEqual("NHA")
        expect(output.count).toEqual(3)
    })

    it("WEWOUCUIDGCGTRMEZEPXZFEJWISRSBBSYXAYDFEJJDLEBVHHKS & FDAGCXGKCTKWNECHMRXZWMLRYUCOCZHJRRJBOAJOQJZZVUYXIC should return 15", () => {
        const input1 = "FDAGCXGKCTKWNECHMRXZWMLRYUCOCZHJRRJBOAJOQJZZVUYXIC";
        const input2 = "WEWOUCUIDGCGTRMEZEPXZFEJWISRSBBSYXAYDFEJJDLEBVHHKS";
        expect(commonChild(input1,input2).count).toEqual(15);
    })
})