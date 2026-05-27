import { describe, it, expect } from 'vitest';
import { highestValuePalindrome as t } from './highest-value-palindrome';
import { highestValuePalindrome } from './hvp.ts';
describe("highest value palindrome", () => {

    it("zero permuation case: should return -1 if input is not a palindrome", () => {
        const s = "12345";
        const n = 5;
        const k = 0;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual(-1);
    });
    it("zero permutation case: should return the same input if input is a palindrome", () => {
        const s = "12321";
        const n = 5;
        const k = 0;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("12321");
    });
    it("input length and permutation length is same return all 9 digits", () => {
        const s = "12321";
        const n = 5;
        const k = 5;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("99999");
    })
    it("input length is greater than permutation length then return all 9 digits", () => {
        const s = "12321";
        const n = 5;
        const k = 6;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("99999");
    })
    it("one permutation case: input is odd length and already palindrome string and one permuation should change the middle character", () => {
        const s = "12321";
        const n = 5;
        const k = 1;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("12921");
    });

    it("two permutation case: input is odd length & palindrome string should change the first and last character", () => {
        const s = '12321';
        const n = 5;
        const k = 2;
        const result = highestValuePalindrome(s,n,k);
        expect(result).toEqual('92329');
    });

    it("three permutation case: input is odd length & palindrome string should change the first and last character and middle also", () => {
        const s = '12321';
        const n = 5;
        const k = 3;
        const result = highestValuePalindrome(s,n,k);
        expect(result).toEqual('92929');
    });
    
    it("one permutation case: input is odd length and not a palindrome with one string should chage the value to max value", () => {
        const s = "12341";
        const n = 5;
        const k = 1;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("14341");
    });

    // Even-length tests
    it("even-length palindrome with k=1 should return the palindrome unchanged (cannot improve)", () => {
        const s = "1221";
        const n = 4;
        const k = 1;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("1221");
    });

    it("even-length non-palindrome with k=1 returns -1 (insufficient)", () => {
        const s = "1234";
        const n = 4;
        const k = 1;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual(-1);
    });

    it("even-length palindrome with k=2 should change to 99", () => {
        const s = "1221";
        const n = 4;
        const k = 2;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("9229");
    });

    // Edge cases
    it("single character string should remain unchanged", () => {
        const s = "5";
        const n = 1;
        const k = 0;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("5");
    });

    it("single character with k=1 should become 9", () => {
        const s = "5";
        const n = 1;
        const k = 1;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("9");
    });

    it("two character non-palindrome with k=1", () => {
        const s = "12";
        const n = 2;
        const k = 1;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("22");
    });

    it("all same characters should remain unchanged", () => {
        const s = "5555";
        const n = 4;
        const k = 0;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("5555");
    });

    it("all same characters with even k should become all 9s", () => {
        const s = "5555";
        const n = 4;
        const k = 4;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("9999");
    });

    it("all 9s even-length with even k should remain 9999", () => {
        const s = "9999";
        const n = 4;
        const k = 2;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("9999");
    });

    it("all 9s even-length with odd k should return the palindrome unchanged", () => {
        const s = "9999";
        const n = 4;
        const k = 5;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("9999");
    });

    it("odd-length non-palindrome with insufficient k", () => {
        const s = "12345";
        const n = 5;
        const k = 1;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual(-1);
    });

    it("long odd-length string requiring multiple changes", () => {
        const s = "123454321";
        const n = 9;
        const k = 2;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("923454329");
    });

    it("odd-length palindrome with k=3 optimizes to 92929", () => {
        const s = "12321";
        const n = 5;
        const k = 3;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("92929");
    });

    it("even-length non-palindrome with k=4 becomes optimal palindrome", () => {
        const s = "1234";
        const n = 4;
        const k = 4;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("9999");
    });

    it('failed : 5 4 11331 should return 99399', () => {
        const s = "11331";
        const n = 5;
        const k = 4;
        const result = highestValuePalindrome(s, n, k);
        expect(result).toEqual("99399");
    })


});