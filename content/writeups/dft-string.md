---
project: DFT String
title: Wildcard matching with the FFT
month: 2025-07
description: I could point to the exact line where our CUDA code compared two characters. With the fast Fourier transform, I couldn’t see where the matching happened. Then all the matches appeared at once.
source: https://github.com/StanleyNeoh/StanleyNeoh.github.io/tree/master/src/components/writeups/dft
tools: [TypeScript, Fourier transforms, Three.js]
demo: search
published: true
featured: false
---

This started with [Cu-Dna](/writeups/cu-dna/), a parallel programming assignment. We could check lots of pairs of strings at once on a GPU. For a single pair, the best method I knew could still take quadratic work. Did we really have to make all those comparisons?

When I found out you could do the search by multiplying polynomials, it felt like magic. I built these diagrams so you can follow a single match all the way through the calculation and see where the others come from.

Try `A?A` in `ABRACADABRA`. A question mark stands for one character. The two green dots in the [search](#demo) mark `ACA` and `ADA` at offsets 3 and 5, counting from zero. The two windows share an A.

The nine diagrams below use the same inputs. Use **Edit inputs** at any step to try your own text, or **Use sample** to return to `ABRACADABRA` and `A?A`. If you want the raw numbers, open **Inspect the calculation** in the [search](#demo).

## Why zero means a match

I give each distinct character a positive integer in order of first appearance. For the example above, A is 1, B is 2, R is 3, C is 4 and D is 5. I reserve zero for a wildcard in the pattern, so `A?A` becomes `[1, 0, 1]`.

Write $T$ for the encoded text and $P$ for the pattern of length $m$. At offset $a$, I score the window by squaring each difference and weighting it by the corresponding pattern value.

$$
S(a) = \sum_{i=0}^{m-1} P_i\, (T_{a+i} - P_i)^2
$$

Every term is nonnegative. Equal letters give a squared difference of zero, and a wildcard gives a weight of zero. A single mismatched letter makes the total positive. That makes the zero scores exactly the matches.

Set **Offset** to 4 below. The window is `CAD`. The first letter contributes 9, the middle letter contributes nothing, and the last contributes 16. The score is 25. Select column 2 and turn the last A into a wildcard. Which part of the score disappears?

```demo
scoring
```

## Two convolutions

Testing every starting position directly takes up to $O(mn)$ time for a text of length $n$. The useful part of the score appears when we expand one term.

$$
p(t-p)^2 = pt^2 - 2p^2t + p^3
$$

The cubes sum to a constant $C = \sum_i P_i^3$. Both remaining sums pair a pattern value at $i$ with a text value at $a+i$. To see why that helps, take two lists of coefficients $U$ and $V$. Write them as polynomials.

$$
\begin{aligned}
U(x)&=u_0+u_1x+\dots+u_{m-1}x^{m-1}\\
V(x)&=v_0+v_1x+\dots+v_{n-1}x^{n-1}
\end{aligned}
$$

When we multiply, the coefficient of $x^k$ collects all pairs whose indices **add up** to $k$. That operation is a convolution.

$$
(U * V)_k = \sum_{i=\max(0,k-n+1)}^{\min(m-1,k)} u_i\,v_{k-i}
$$

Here’s the trick. Reverse the text to get $R$. If $k=n-1-a$, then $R_{k-i}$ is exactly $T_{a+i}$. The two indices now add up to $k$.

Take the first match, `ACA`. Its letters are at positions 3, 4 and 5. Reversing the eleven-letter text puts them at 7, 6 and 5. Pair them with positions 0, 1 and 2 of the pattern. Now $0+7=1+6=2+5=7$. **Everything for that one alignment lands in the coefficient of $x^7$.** The same multiplication collects the terms for `ADA` at $x^5$.

We can compute all the scores with two products.

$$
\begin{aligned}
A &= P * R^{\,2} \\
B &= P^{\,2} * R \\
S(a) &= A_k - 2B_k + C
\end{aligned}
$$

The squares here apply to each entry before convolution. I only read offsets from 0 through $n-m$, so a trailing wildcard still has to match a real character.

```demo
convolution
```

## From coefficients to values

A list of $N$ coefficients describes a polynomial of degree less than $N$. Its values at $N$ distinct points describe the very same polynomial. The **discrete Fourier transform** (DFT) evaluates it at equally spaced points on the unit circle, the $N$th roots of unity.

$$
\omega = e^{2\pi\mathrm i/N},\qquad
\widehat U_j = \sum_{k=0}^{N-1} u_k\,\omega^{jk}
$$

The pattern `A?A` gives the polynomial $P(x)=1+x^2$. At $x=1$ its value is 2. At $x=\mathrm i$ the two terms cancel. Restore the sample if you changed it, then compare roots 0 and 4. The height of each column is proportional to the magnitude of the complex value.

```demo
spectrum
```

## Why pad with zeros?

The product of the two polynomials has degree at most $m+n-2$. We need at least $m+n-1$ values to recover its coefficients. I pad both lists with zeros to the next power of two that fits. For our lengths 3 and 11, that’s 16.

```demo
padding
```

## Forward DFT

Start with the two padded lists in product $A$. For each root, multiply each coefficient by the corresponding power of the root and add the results. The horizontal axis below is the real part, the vertical axis the imaginary part.

Set **Root** to 4 and move **Terms** from 0 to 3. For the sample pattern, the first term moves one unit to the right. The second contributes zero. The third takes us right back to the origin.

```demo
forward
```

## Pointwise multiplication

Now both polynomials have been evaluated at the same roots. At each root I can multiply two complex numbers independently. In symbols, $\widehat{U * V}_j = \widehat U_j \widehat V_j$.

Try changing the root. Where either factor is zero, the product is zero too. Turn on **Show magnitudes and angles** to see how the two rotations combine. Select B to square the pattern entries instead of the reversed text entries. That selection also changes the forward and inverse diagrams.

```demo
multiply
```

## Inverse DFT

The inverse uses the opposite sign in the exponent and divides by $N$.

$$
u_k = \frac{1}{N}\sum_{j=0}^{N-1} \widehat U_j\,\omega^{-jk}
$$

Choose an offset to inspect the coefficient at $k=n-1-a$. The intermediate values are complex, but at the end the imaginary parts cancel. I round the remaining real value to the nearest integer to remove floating-point noise.

```demo
inverse
```

## Where the FFT helps

Multiplying two degree-$n$ polynomials term by term takes $O(n^2)$ work. Pointwise multiplication takes only $O(N)$. The remaining question is how quickly we can switch between the two representations.

The **fast Fourier transform** (FFT) splits a polynomial into its even and odd powers. Each half is another transform of half the size. With the sample text and pattern, one input contributes to two outputs, then four, then eight, then all sixteen.

```demo
butterfly
```

There are $\log_2 N$ stages, each doing work proportional to $N$. The forward and inverse transforms both take $O(N\log N)$ time. Two convolutions and a scan of the scores put the whole search in $O(N\log N)$ time with $O(N)$ space.

## Check one offset

Set **Offset** to 3 below. In the sample, that points to coefficient 7 because the text has 11 characters. Both products give 2, and the pattern cubes sum to 2.

$$
S(3) = 2 - 2 \times 2 + 2 = 0
$$

Choose **Edit inputs** and replace `?` with `C`. The first match stays at 3. At offset 5 the middle letter is D, so the score rises to 4. One change in the pattern separates the two overlapping windows.

```demo
score
```

That’s the bit I wanted to see when I first learnt this. We picked out coefficient 7 to explain one match, but coefficient 5 was already there. We never had to slide the pattern over to `ADA` and start again.

For the derivation of the FFT and its inverse, see [CP-Algorithms](https://cp-algorithms.com/algebra/fft.html).
