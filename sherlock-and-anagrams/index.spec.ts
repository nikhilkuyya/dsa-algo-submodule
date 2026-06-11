import { describe, it, expect } from "vitest";
import { sherlockAndAnagrams } from ".";

describe("Sherlock and Anagrams", () => {
  it("simple word input to zero", () => {
    const input = "a";
    const {count: output} = sherlockAndAnagrams(input);
    expect(output).toEqual(0);
  });

  it("no input to zero", () => {
    const input = "";
    const {count: output} = sherlockAndAnagrams(input);
    expect(output).toEqual(0);
  });

  it("with unique words in input", () => {
    const input = "input";
    const {count: output} = sherlockAndAnagrams(input);
    expect(output).toEqual(0);
  });

  it("two same words should equal to 1", () => {
    const input = "aa";
    const {count: output} = sherlockAndAnagrams(input);
    expect(output).toEqual(1);
  });

  it("hackerrank: sample abba to 4", () => {
    const input = 'abba';
    const output = sherlockAndAnagrams(input);
    expect(output.count).toEqual(4);
  })

  it("hackeran: sample abcd to 0", () => {
    const input = "abcd";
    const output = sherlockAndAnagrams(input);
    expect(output.count).toEqual(0);
  })

  it(`hackerrank: sample dbcfibibcheigfccacfegicigcefieeeeegcghggdheichgafhdigffgifidfbeaccadabecbdcgieaffbigffcecahafcafhcdg
 to equal 1464`,() => {
  const input = "dbcfibibcheigfccacfegicigcefieeeeegcghggdheichgafhdigffgifidfbeaccadabecbdcgieaffbigffcecahafcafhcdg"
  const output = sherlockAndAnagrams(input);
  console.log(JSON.stringify(output,null,2))
  expect(output.count).toEqual(1464);
 })

 it("hackerank: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa toequal 166650", () => {
  const input = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
  const output = sherlockAndAnagrams(input); 
  expect(output.count).toEqual(166650);
 })
});
