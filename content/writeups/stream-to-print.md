---
project: StreamToPrint
icon: /stream-to-print/icon.webp
title: Which comments should the printer see?
month: 2026-12
description: During a Facebook Live sale, “A17 x2” can be an order. We built an iPhone app that picks it out of the chat and prints the buyer’s name, item and quantity on a thermal label.
site: https://streamtoprint.ankvale.com/
tools: [SwiftUI, PostgreSQL, Bluetooth, Webhooks, Regular expressions]
demo: labels
published: true
featured: true
---

## A second pair of eyes

One of my brother’s friends sells things on Facebook Live. He’d hold up an item, give it a code and move on to the next one. People placed orders in the comments, right alongside questions about colours, sizes and prices.

That took two people. While one person was on camera, someone else had to watch the chat and write down who wanted what. My brother’s friend asked if we could get those orders onto the little thermal printer he already had.

## What counts as an order?

Say the seller asks viewers to type the item code followed by `x` and the quantity. Both `A17 x2` and `Is A17 still available?` mention the same item. Only the first one should use up a label.

The app lets the seller pair a **regular expression** with a **print format**. This is the rule I used for the `x` example.

```regex
^([A-Z][0-9]{2})\s*x\s*([1-9][0-9]?)$
```

The first pair of parentheses captures the item code, `A17`. The second captures the quantity, `2`. The `^` and `$` anchors require the entire comment to match, so even `Do you have A17 x2?` fails the test.

The buyer’s name comes from the comment’s author. The print format tells the app where to put those three fields on the label. Try selecting `B04 +3` in the [sample comments](#demo), then change the filter to accept a plus sign. The same comment now produces a label.

## Where the comments go

We ran two containers. One served the website and the API. The other ran a worker that collected comments from active broadcasts. They shared a PostgreSQL database, which also held the account and admin data.

The worker had two ways to fetch comments. We adapted a mock GraphQL client from a public repository with some help from AI. We also got approval from Meta to use Facebook’s API for Pages that the seller authorises.

Keeping collection on the server gave us one place to check whether a stream was still receiving comments. If the printer went quiet, we could first check whether the order had reached our API.

## The last metre

We wrote the iOS app in SwiftUI. The seller starts a stream in the app, pairs the **Phomemo M110S** over Bluetooth and chooses the filters. The phone fetches comments from our API, applies the rules and sends matching labels to the printer.

We found a project that had already reverse-engineered the printer’s protocol. We wrapped it in a small printing API. The app passes it a formatted label and the wrapper handles the Bluetooth commands.

The printer was our first use for the feed. Other clients can receive signed batches of comments through a [webhook](https://streamtoprint.ankvale.com/docs). One could send orders straight into a fulfilment system. For my brother’s friend, the useful output was a slip of paper with a name on it.
