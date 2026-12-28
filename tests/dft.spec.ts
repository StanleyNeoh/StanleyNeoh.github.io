import { expect, test } from "@playwright/test";
import { fftStages, wildcardSearch } from "../src/components/writeups/dft/search";
import { inputSeries, partialSums } from "../src/components/writeups/dft/transform";

test("FFT scores agree with direct comparisons, including overlaps, Unicode and partial windows", () => {
  let state = 1234;
  const random = (n: number) => (state = (state * 16807) % 2147483647) % n;
  const alphabet = ["A", "B", "C", " ", "ß", "黄", "🌱", "?", "\n"];
  const word = (length: number) => Array.from({ length }, () => alphabet[random(alphabet.length)]).join("");
  const cases = [
    ["ABRACADABRA", "A?A"], ["ABRACADABRA", "ACA"], ["aaaaa", "a?a"],
    ["abc", "???."], ["a", "?"], ["aaa", "??"], ["", ""], ["a", ""], ["?", "?"],
    ["🪷A🪷B🪷", "🪷?🪷"], ["AB", "B?"], ["a", "a?"], ["ab", "ab"], ["A", "B"],
    ...Array.from({ length: 1000 }, () => [word(random(60)), word(random(27))]),
  ];
  for (const [text, pattern] of cases) {
    const letters = Array.from(text);
    const query = Array.from(pattern);
    const trace = wildcardSearch(text, pattern);
    if (!query.length || letters.length < query.length) {
      expect(trace).toBeNull();
      continue;
    }
    const expected = [];
    const scores = [];
    for (let i = 0; i <= letters.length - query.length; i++) {
      if (query.every((c, j) => c === "?" || c === letters[i + j])) expected.push(i);
      scores.push(trace!.p.reduce((sum, p, j) =>
        sum + p * (p - trace!.reversed[letters.length - 1 - i - j]) ** 2, 0));
    }
    expect(trace!.matches).toEqual(expected);
    expect(trace!.scores).toEqual(scores);
  }
});

test("forward sums, all butterfly stages and inverse sums agree with both convolutions", () => {
  for (const [text, pattern] of [
    ["ABRACADABRA", "A?A"], ["ABC", "B?"], ["??", "??"], ["Z", "Z"], ["ABCDE", "X?Z"],
  ]) {
    const trace = wildcardSearch(text, pattern)!;
    for (const first of [true, false]) {
      const data = first ? trace.first : trace.second;
      for (const left of [true, false]) {
        const spectrum = left ? data.left : data.right;
        const input = inputSeries(trace, first, left);
        const stages = fftStages(Array.from(input.re), trace.size);
        expect(stages.length).toBe(Math.log2(trace.size) + 1);
        expect(stages.at(-1)).toEqual(spectrum);
        for (let j = 0; j < trace.size; j++) {
          const end = partialSums(input, j, false).at(-1)!;
          expect(end.x).toBeCloseTo(spectrum.re[j], 8);
          expect(end.y).toBeCloseTo(spectrum.im[j], 8);
        }
      }
      for (let k = 0; k < trace.size; k++) {
        const end = partialSums(data.product, k, true).at(-1)!;
        expect(end.x / trace.size).toBeCloseTo(data.values[k], 8);
        expect(end.y / trace.size).toBeCloseTo(0, 8);
      }
    }
  }
});

test("the input limit preserves large exact integer coefficients", () => {
  const alphabet = Array.from({ length: 1024 }, (_, i) => String.fromCodePoint(0x4e00 + i));
  const text = alphabet.join("");
  expect(wildcardSearch(text, text)!.scores).toEqual([0]);
  const pattern = alphabet.slice(512).join("");
  const trace = wildcardSearch(text, pattern)!;
  expect(trace.matches).toEqual([512]);
  expect(trace.scores[0]).toBe(trace.p.reduce((score, p) => score + p * 512 ** 2, 0));
  expect(wildcardSearch(text, "?".repeat(1024))!.matches).toEqual([0]);
});
