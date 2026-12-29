---
project: C++ Order Book
title: How can a buy and a sell miss each other?
month: 2025-03
description: A buyer offers 100. A seller asks for 100. Both check the book, both find it empty and both leave an order behind. That was the race I found most interesting in our concurrent C++ matching engine.
source: https://github.com/StanleyNeoh/cpp-orderbook
tools: [C++, Concurrency, Order matching]
demo: orders
published: true
featured: false
---

Li Junyi and I built the engine for a pair assignment in CS3211 at NUS. We discussed the design and pair programmed the whole thing together. We had to use concurrent data structures, and I expected most of the work to be in the two linked lists that held the buys and sells.

What I kept thinking about was the moment an order moves from working on one list to working on the other.

## What happens to the remainder?

In the simulated book above, the best ask is 100.01. Hover over the first step on the ask side, or tap it on a phone. Only 40 units are available at that price.

Press **Buy 100**. The order takes all 40 and buys the remaining 60 at 100.02. Its average execution price is

$$
\frac{40(100.01)+60(100.02)}{100}=100.016.
$$

The best ask moves to 100.02. There are still 40 units waiting at that level. The best bid hasn’t moved, so the spread widens by one tick.

## Two orders at one price

The depth chart adds together all resting orders at a price. The matching engine needs one more detail. Suppose the 100 units at 100.02 came from two orders of 50, placed a second apart. Which seller gets the fill?

With price–time priority, the earlier order supplies 50 units. The later one supplies 10 and keeps its remaining 40 in the book. Storing only the total would make that distinction impossible.

A limit buy has one more way to stop. Suppose I’d put a limit of 100.01 on that order. I’d get the first 40 units, then the next ask would be too expensive. The remaining 60 would have to join the **buy** list. I’d just finished looking through the **sell** list.

## The gap between checking and posting

Strip the example down to an empty book, a buy for one unit at 100 and a sell for one unit at 100. Give each client its own thread.

I can pause the buyer just after it’s finished checking the sells. The buyer knows it has to post its order, but it hasn’t done that yet. If the seller checks the buys now, what will it see?

```demo
orderRace
```

Both searches can correctly report an empty list. Both insertions can be perfectly thread-safe. We’ve still left two orders sitting in the book that should have traded with each other. That’s the example we wrote up in [section 1.3 of our report](https://github.com/StanleyNeoh/cpp-orderbook/blob/c9dab9214376c284552d9002ab5253f31f86cfbb/docs/writeup.pdf).

## Where we could still overlap work

Each connection has a thread and each instrument has its own book. Orders for two different instruments can make progress independently. For one instrument we put a [three-state lock](https://github.com/StanleyNeoh/cpp-orderbook/blob/c9dab9214376c284552d9002ab5253f31f86cfbb/engine.cpp#L39-L81) at the entrance. The book can be idle, processing buys or processing sells.

If a buy gets in first, more buys can join it. A sell has to wait until the last active buy leaves. At that point the book goes idle and wakes the waiting threads. There’s no rule that one sell has to follow each buy.

Even two buys can’t take the same 40 units off the best ask. They take turns at the head of the sell list. But once the first buyer is [inserting a remainder](https://github.com/StanleyNeoh/cpp-orderbook/blob/c9dab9214376c284552d9002ab5253f31f86cfbb/engine.cpp#L83-L158), the second can start looking through the sells. During insertion we lock the next node before letting go of the previous one. Two threads can work on different stretches of the list.

[Cancellation](https://github.com/StanleyNeoh/cpp-orderbook/blob/c9dab9214376c284552d9002ab5253f31f86cfbb/engine.cpp#L233-L274) gave us an interesting consequence. Cancelling a buy joins the **sell** group. Otherwise the cancellation could go looking for a buy that was still on its way to the list.

## What if the seller wants 101?

Try changing the sell price in the [timeline](#the-gap-between-checking-and-posting). At 101 there’s no way the seller can trade with the pending buy at 100. Our lock still makes the seller wait.

One idea we discussed was tracking the limits of orders already in flight. Could we admit an order from the opposite side if we knew those prices couldn’t cross? The price check in the diagram illustrates that idea. The engine we submitted decides admission by side and uses prices once an order is inside.

We used ThreadSanitizer, [randomised client inputs](https://github.com/StanleyNeoh/cpp-orderbook/blob/c9dab9214376c284552d9002ab5253f31f86cfbb/scripts/generate.py) and the course grader. The distinction I took away from the assignment is that I can protect every access to a list and still get the wrong trade. I have to ask what another thread can see **between** those accesses.
