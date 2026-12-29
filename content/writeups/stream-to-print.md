---
project: StreamToPrint
icon: /stream-to-print/icon.webp
title: The order that never reached the printer
month: 2026-12
description: My brother’s friend sells on Facebook Live. I built an iPhone app that turns a comment like “A17 x2” into a label he can print while walking around the warehouse.
site: https://streamtoprint.ankvale.com/
tools: [SwiftUI, PostgreSQL, Bluetooth, Webhooks, Regular expressions]
demo: streams
published: true
featured: true
---

## I had the order. Who placed it?

It used to take two people to run a sale. While one held up an item and called out the code, the other watched the comments and wrote down who wanted what. My brother’s friend already had a little thermal printer. Could we get the orders straight onto it?

My brother took on the project and handed development over to me. I was the sole developer from then on. He handled communications and looked for contracts. This was early 2025. I’d never built a desktop app or a native iOS app, and I’d never touched Facebook’s API. Even getting hold of a comment felt ambitious.

For the streams we tried, I could find the broadcast as a video and read its [comments](https://developers.facebook.com/docs/graph-api/reference/video/comments). I could see `A17 x2`. The field I couldn’t get was the buyer’s name, which was pretty much the whole point of the label.

We needed Meta to review the app and approve the access we were requesting. I remember the first review taking about 20 days. We’d missed a separate request for [Business Asset User Profile Access](https://docs.mixpost.app/services/social/facebook/app-review/). We submitted it again and waited roughly another 20 days.

## It worked until we tried a live sale

While we waited, I wrote JavaScript to pick the comments and names out of the page as it loaded. I tried running Playwright with headless Chromium on a server. I also built a desktop app with Chromium embedded, so it could collect comments locally and print over USB.

It worked often enough to be encouraging. Then we tried it during a sale and some orders fell through. Had the page timed out? Was my script looking in the wrong place? By the time I heard about a missing order, I had very little to go on.

There was an even more basic problem. A USB cable was fine when we first discussed the project. In the warehouse, the seller wanted to carry the printer around with him. I’d effectively tethered a handheld printer to a desk.

## Starting again with a phone and a server

I moved collection onto a server I controlled. One container ran a worker for active streams. Another served the website and API. They shared a PostgreSQL database. Now I had somewhere to look at logs and a way to fix collection issues without needing the seller’s device.

```demo
printing
```

I adapted a community GraphQL client that could fetch comments without running the whole page in Chromium. The delay came down, although I had to slow the requests down when I hit rate limits. Once the app was approved, I could use Meta’s official Graph API for the Page the seller authorised. I kept a switch between the two collectors. Other clients can also receive signed batches of comments through a [webhook](https://streamtoprint.ankvale.com/docs).

I built the iPhone app in SwiftUI. The two [screens above](#demo) show where the seller signs in with Facebook and where he sets up the printer. The app fetches comments from my API, checks the seller’s rules and sends matching labels over Bluetooth.

The little Phomemo printer didn’t come with an API I could use. Other developers had already documented parts of the printer protocol on GitHub. With their work and help from GPT-6.3 Astra, I worked out the commands I needed and wrapped them in a small printing API.

The **Printer** tab lets him scan for an M110, preview a label and print a test. With 30 × 20 mm stickers, it helps to see the bounding box before sending a whole stream of orders to the roll.

## Which comments deserve a label?

Here’s a small example of the filter using sample comments. Try `B04 +3`. At first it goes nowhere. Switch the order format to `A17 +2` and the same comment produces a label. That’s a perfectly good reason for a working printer to stay quiet.

```demo
labels
```

The seller can pair a regular expression with a print layout. Here’s the rule behind the `x` example.

```regex
^([A-Z][0-9]{2})\s*x\s*([1-9][0-9]?)$
```

The first group picks out the item code and the second picks out the quantity. Requiring the entire comment to match keeps `Do you have A17 x2?` off the printer. The buyer’s name comes from the comment’s author.

## Thirteen live sales later

By December 2026, my brother’s friend had used StreamToPrint for **at least 13 live sales**. The part I’m proudest of is that he could walk around the warehouse with his phone and printer, printing labels as orders came in. I’d started out by tying that same handheld printer to a desk.

Those first few missing orders changed how I think about observability. If a label didn’t come out, I wanted to be able to follow that one comment. Did the server collect it? Did it match the seller’s rule? Did the app get as far as sending it to the printer?

I learnt what to log on the server and how to read crash reports from an iPhone I didn’t have in front of me. Now, when I decide what runs on the phone and what runs on the server, I think about how I’d trace that one comment hours after the sale.
