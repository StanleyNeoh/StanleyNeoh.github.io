---
project: C++ Order Book
title: What happens when you buy 100 units?
month: 2025-03
description: One order can trade at several prices. Follow a fill through a limit order book, then look at what has to stay ordered when clients send requests concurrently.
source: https://github.com/StanleyNeoh/cpp-orderbook
tools: [C++, Concurrency, Order matching]
demo: orders
published: true
featured: false
---

## The first fill

In the simulated book above, the best ask is 100.01. Hover over the first step on the ask side, or tap it on a phone. Only 40 units are available at that price.

Press **Buy 100**. The order takes all 40 and buys the remaining 60 at 100.02. Its average execution price is

$$
\frac{40(100.01)+60(100.02)}{100}=100.016.
$$

The best ask moves to 100.02. There are still 40 units waiting at that level. The best bid hasn’t moved, so the spread widens by one tick.

## Two orders at one price

The depth chart adds together all resting orders at a price. The matching engine needs one more detail. Suppose the 100 units at 100.02 came from two orders of 50, placed a second apart. Which seller gets the fill?

With price–time priority, the earlier order supplies 50 units. The later one supplies 10 and keeps its remaining 40 in the book. Storing only the total would make that distinction impossible.

## Keeping independent books independent

I built the [C++ engine](https://github.com/StanleyNeoh/cpp-orderbook/blob/main/engine.cpp) for CS3211 at NUS. Each client connection has a thread. The engine looks up an instrument’s book in a shared table, then works with that book’s bids and asks. A second lookup maps order IDs to an instrument and side for cancellation.

Two clients trading different instruments can work on different books. Two buyers reaching for the same 40 units need a single order of execution. That’s where a small example like this one is useful for testing. No matter how the requests interleave, the total filled at 100.01 cannot exceed 40.
