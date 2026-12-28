// Keep real and imaginary parts separate so the demo can inspect every transform.
type Spectrum = { re: Float64Array; im: Float64Array };

function fft({ re, im }: Spectrum, inverse = false, stages?: Spectrum[]) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    while (j & bit) {
      j ^= bit;
      bit >>= 1;
    }
    j ^= bit;
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
  }

  stages?.push({ re: re.slice(), im: im.slice() });
  for (let width = 2; width <= n; width *= 2) {
    const angle = ((inverse ? -2 : 2) * Math.PI) / width;
    for (let offset = 0; offset < width / 2; offset++) {
      const cos = Math.cos(angle * offset);
      const sin = Math.sin(angle * offset);
      for (let a = offset; a < n; a += width) {
        const b = a + width / 2;
        const real = re[b] * cos - im[b] * sin;
        const imaginary = re[b] * sin + im[b] * cos;
        re[b] = re[a] - real;
        im[b] = im[a] - imaginary;
        re[a] += real;
        im[a] += imaginary;
      }
    }
    stages?.push({ re: re.slice(), im: im.slice() });
  }
  if (inverse) {
    for (let i = 0; i < n; i++) {
      re[i] /= n;
      im[i] /= n;
    }
  }
}

// Record the bit-reversed inputs and each butterfly stage only for the teaching diagram.
export function fftStages(coefficients: number[], size: number) {
  const input = { re: new Float64Array(size), im: new Float64Array(size) };
  input.re.set(coefficients);
  const stages: Spectrum[] = [];
  fft(input, false, stages);
  return stages;
}

function convolve(a: number[], b: number[], size: number) {
  function transform(values: number[]) {
    const spectrum = { re: new Float64Array(size), im: new Float64Array(size) };
    spectrum.re.set(values);
    fft(spectrum);
    return spectrum;
  }

  const left = transform(a);
  const right = transform(b);
  const product = { re: new Float64Array(size), im: new Float64Array(size) };
  for (let i = 0; i < size; i++) {
    product.re[i] = left.re[i] * right.re[i] - left.im[i] * right.im[i];
    product.im[i] = left.im[i] * right.re[i] + left.re[i] * right.im[i];
  }
  const coefficients = { re: product.re.slice(), im: product.im.slice() };
  fft(coefficients, true);
  return { left, right, product, values: coefficients.re.map(Math.round) };
}

export function wildcardSearch(text: string, pattern: string) {
  const letters = Array.from(text);
  const query = Array.from(pattern);
  const n = letters.length;
  const m = query.length;
  if (!m || m > n) return null;

  // Compact codes keep the coefficients small, including for non-ASCII input.
  const codes = new Map<string, number>();
  function encode(letter: string) {
    if (!codes.has(letter)) codes.set(letter, codes.size + 1);
    return codes.get(letter)!;
  }
  const reversed = letters.map(encode).reverse();
  const p = query.map((letter) => (letter === "?" ? 0 : encode(letter)));
  const size = 2 ** Math.ceil(Math.log2(n + m - 1));
  const first = convolve(p, reversed.map((x) => x * x), size);
  const second = convolve(p.map((x) => x * x), reversed, size);
  const constant = p.reduce((sum, x) => sum + x ** 3, 0);
  const scores: number[] = [];
  const matches: number[] = [];
  // Outside these offsets the convolution includes padding. A wildcard at
  // either end could otherwise make a partial window look like a match.
  for (let start = 0; start <= n - m; start++) {
    const k = n - 1 - start;
    const score = first.values[k] - 2 * second.values[k] + constant;
    scores.push(score);
    if (score === 0) matches.push(start);
  }
  return { letters, query, reversed, p, size, first, second, constant, scores, matches };
}

export type SearchTrace = NonNullable<ReturnType<typeof wildcardSearch>>;
