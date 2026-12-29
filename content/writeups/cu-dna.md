---
project: Cu-Dna
title: How much time were we spending on copies?
month: 2024-10
description: I thought the interesting part of our CUDA assignment would be parallelising the string search. One of our biggest gains came from changing how we got the strings onto the GPU.
source: https://github.com/StanleyNeoh/cu-dna
tools: [CUDA, C++, Benchmarking]
demo: pattern
published: true
featured: false
---

## One thread per pair

For CS3211 at NUS, we had a collection of strings, a collection of patterns and a lot of independent pairs to check. This sounded fairly straightforward. Give each pair to a different GPU thread and let them all get on with it.

Within each thread we did what we’d done in the [sequential version](https://github.com/StanleyNeoh/cu-dna/blob/ebd693ba55f6c89ff38699f9387bdb1f75c38894/impl/seq_naive.cu#L5-L23). Try the pattern at the start of the string, compare characters until something disagrees, then move along one place. The [CUDA kernel](https://github.com/StanleyNeoh/cu-dna/blob/ebd693ba55f6c89ff38699f9387bdb1f75c38894/impl/par_naive.cu#L55-L94) accepts a wildcard on either side and records a score for the first match it finds for that pair.

The [little example above](#demo) runs in your browser. I’ve used `?` in the pattern and kept **every** matching position visible so you can see the work involved. Turn all four letters into wildcards. All 192 cells light up, but the count stops at 168. Each row has room for just 21 starts of a four-letter pattern, and there are eight rows.

## Where does the second string start?

Before any of those threads could start looking, we had to get the inputs into GPU memory. I’d been thinking about how many comparisons we could do at once. I’d given much less thought to how many times we were asking the machine to copy data.

We tried [copying the strings separately](https://github.com/StanleyNeoh/cu-dna/blob/ebd693ba55f6c89ff38699f9387bdb1f75c38894/impl/par_naive_many_calls.cu#L86-L145). In the [batched version](https://github.com/StanleyNeoh/cu-dna/blob/ebd693ba55f6c89ff38699f9387bdb1f75c38894/impl/par_naive.cu#L96-L139) we packed the characters together on the CPU first. That left us with a small bookkeeping problem. Where did one string end and the next begin?

```demo
packed
```

Two neighbouring offsets give a thread the exact slice it needs. We packed the patterns the same way. We still had several buffers to send, including those offsets, but now we could make one bulk copy per buffer.

## What the timings actually showed

I remember batching making a big difference. Looking back through [our report and figures](https://github.com/StanleyNeoh/cu-dna/tree/ebd693ba55f6c89ff38699f9387bdb1f75c38894/docs), I can see why. On the A100 partition, the average time for `seql_tiny` fell from **4.33 seconds to 0.70 seconds**. That’s about 6.2 times as fast with the same basic search.

```demo
transfers
```

I’m glad we also kept the longer runs. On `seql_big`, the separate copies averaged 110.29 seconds on the A100 and batching took 112.17 seconds. The small advantage went the other way there.

These are average runtimes for the implementations in [our results file](https://github.com/StanleyNeoh/cu-dna/blob/ebd693ba55f6c89ff38699f9387bdb1f75c38894/docs/results.csv). They include the work of packing and searching. We also experimented with asynchronous copies and managed memory. The totals alone can’t tell me exactly how long the transfers took or how much work overlapped.

## Could we do fewer comparisons?

Giving each pair a thread let us work on many pairs at once. Inside a thread we could still spend almost the entire length of the pattern checking a single position, fail on the last character and do it all over again one position later.

That bothered me enough to go looking for a different algorithm. I found one where you multiply two polynomials and, somehow, the positions of the matches fall out. I built [DFT String](/writeups/dft-string/) to show how that happens.
