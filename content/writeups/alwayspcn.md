---
project: AlwaysPCN
cover: /alwayspcn/cover.webp
title: How far would you cycle to avoid a road?
month: 2026-06
description: The longer ride home from Toa Payoh felt faster. I built AlwaysPCN to see how much farther I’d have to cycle to stay on Singapore’s park connectors. Now I can follow the route on my phone.
site: https://alwayspcn.ankvale.com/
source: https://github.com/StanleyNeoh/alwayspcn
tools: [TypeScript, MapLibre, OpenStreetMap, Bun]
demo: routes
published: true
featured: true
---

## The long way home

I spent a lot of my garden leave cycling. I’d start from Sengkang, pick somewhere on the map and see how far I could get on the Park Connector Network. Pasir Ris, Punggol, Yishun, even Kallang. I could get surprisingly far on paved paths with very little traffic.

A friend suggested cycling home from NUS together. That meant I had to cycle **to** NUS first. Following Google Maps, I somehow managed to miss the park connector altogether and ended up on a very uncomfortable stretch of pavement right beside the road.

On another ride, a few of us were heading to a friend’s place in Toa Payoh. The directions took us through a landed estate in Serangoon, up a steep hill and straight down the other side. The pavements were so narrow we kept having to move out onto the road and back again.

We found a longer way home along the park connectors. There were fewer traffic lights and it actually felt faster. I didn’t time the two rides. I do know which one I’d rather do again.

Apple Maps worked a bit better for me. I still wanted to see, before leaving the house, how much of the ride would be on a cycling path and where I’d have to compromise. And at some point, even I’d take the road. How long was the detour?

## A map I could ask for directions

I came across [PCN and Cycling Paths Singapore](https://pcncyclingsingapore.wordpress.com/), a community map of routes that cyclists had put together. It had the lines I wanted. I needed to turn them into a graph I could search.

Two paths can look like they meet on a map even when their endpoints have slightly different coordinates. To a routing algorithm, those last few decimal places can put the paths in completely separate networks.

In the first version I rounded the coordinates to five decimal places, reused matching points and combined the paths with roads from OpenStreetMap. There’s also the opposite problem. A bridge can pass right over a road. How do I know I can get from one to the other?

The [graph I use now](https://github.com/StanleyNeoh/alwayspcn/blob/1845e78b95f766c98e6642733fdf229c725cb33b/pipelines/national.md#from-ways-to-links) follows shared junctions in OpenStreetMap and keeps bridges and tunnels separate where they cross at different levels. I can also turn on [map layers from NParks, LTA and URA](https://github.com/StanleyNeoh/alwayspcn/blob/1845e78b95f766c98e6642733fdf229c725cb33b/data/README.md#government-layers). Those help me see what’s nearby. They don’t add connections to the graph.

## What is a kilometre of road worth?

I use [Dijkstra’s algorithm](https://github.com/StanleyNeoh/alwayspcn/blob/1845e78b95f766c98e6642733fdf229c725cb33b/web/routing/compact.ts#L134-L189). For each stretch, I multiply its length by a weight for that kind of path. The search picks the route with the lowest total cost.

With the [default weights](https://github.com/StanleyNeoh/alwayspcn/blob/1845e78b95f766c98e6642733fdf229c725cb33b/web/routing/penalties.ts), a kilometre of riding on a park connector costs 0.5 and a kilometre on a major road costs 2.5. That means I’d be willing to ride almost five kilometres on a connector to avoid one kilometre of road.

```demo
detour
```

Watching the route change as I moved the sliders was one of my favourite parts of building this. If I’d gone too far out of my way to avoid a road, I could ease off the penalty until I found a ride I liked. Someone else could start with the same two pins and make a completely different choice.

By default the search runs on my device and gives me [up to three suggestions](https://github.com/StanleyNeoh/alwayspcn/blob/1845e78b95f766c98e6642733fdf229c725cb33b/web/routing/README.md#calculation). To find another way home, the planner temporarily makes the stretches it’s already picked more expensive and searches again. It then compares the routes using my original weights.

## How much of the ride would I spend walking?

The [two maps above](#demo) show a separate trip, from the edge of MacRitchie Reservoir to Punggol. I kept both pins in place and changed the weights.

With all six weights set to one, the first suggestion is **15.1 km**. Look at the orange dashes. I’d have to get off and push my bike for **7.8 km**. That’s more than half the trip.

With the defaults, the trip comes to **16.7 km**. I’d go an extra 1.6 km, but I’d only have to push for **934 m**. The planner estimates 75 minutes for the longer route and 127 for the shorter one. It [assumes](https://github.com/StanleyNeoh/alwayspcn/blob/1845e78b95f766c98e6642733fdf229c725cb33b/web/routing/solve.ts#L98-L102) I cycle at 250 metres a minute and walk at 80. It still doesn’t know about the hill in Serangoon or how long I’ll spend at the lights.

The green stretches are known park connectors. They account for **58%** of the longer route and **31%** of the shorter one. Purple covers everything else, including stretches where the map doesn’t say whether I’m on a connector. The orange dashes can appear on either colour. Whenever I have to dismount, the planner uses the footpath weight.

## Back on the bike

This was my first big experiment in letting AI handle almost all the implementation. I deliberately spent very little time looking at the code. I kept catching myself wanting to take over. If I decided in advance that it couldn’t do something, I’d never find out whether it could.

I did take the bike out on a route [AlwaysPCN](https://alwayspcn.ankvale.com/) suggested. The map gave me a good idea of what to expect while I was still at home. Once I was cycling, I found that first web app awkward to use. I wanted the planner to be one part of a bigger cycling app, something I could use both to plan a ride at home and to find my way once I was on the bike.

Now I can look up a place or a postal code on my phone, choose a walking or cycling route and tap **Start navigation**. With the browser tab visible, I can see the next turn and how far I have left. If I miss the turn, [the phone works out a new route](https://github.com/StanleyNeoh/alwayspcn/blob/1845e78b95f766c98e6642733fdf229c725cb33b/web/routing/README.md#live-navigation-on-the-web) through my remaining stops.

```demo
phoneRoutes
```

The first map was a snapshot I’d downloaded when I built it. There’s now a [refresh job](https://github.com/StanleyNeoh/alwayspcn/blob/1845e78b95f766c98e6642733fdf229c725cb33b/docs/network-operations.md#run-a-refresh) that checks data.gov.sg and OpenStreetMap for changes. A fresh map still can’t tell me if someone’s put up a diversion this morning.

The [Android and iOS versions](https://github.com/StanleyNeoh/alwayspcn/tree/1845e78b95f766c98e6642733fdf229c725cb33b/native) are still in development. They share the route calculation with the web app. For now I can take the directions with me in the same browser tab.
