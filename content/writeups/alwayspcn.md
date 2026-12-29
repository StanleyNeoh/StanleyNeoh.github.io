---
project: AlwaysPCN
cover: /alwayspcn/cover.webp
title: How far would you cycle to avoid a road?
month: 2026-06
description: On the way home from Toa Payoh, my friends and I took a longer route that felt faster. I built AlwaysPCN so I could see how much extra distance it would cost me to stay on Singapore’s park connectors.
site: https://alwayspcn.ankvale.com/
source: https://github.com/StanleyNeoh/alwayspcn
tools: [TypeScript, Leaflet, OpenStreetMap]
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

The [network builder](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/scripts/build-network.mjs#L41-L129) reads the connector data from KML, rounds coordinates to five decimal places and reuses vertices with the same rounded coordinates. I combined that with [roads from OpenStreetMap](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/scripts/build-roads.mjs#L17-L81). There’s also an optional [clustering step](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/src/lib/cluster-graph.ts#L29-L262) that uses a quadtree to find nearby points.

## What is a kilometre of road worth?

I used [Dijkstra’s algorithm](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/src/lib/routing.ts#L170-L205). For each stretch, I multiply its length by a weight for that kind of path. The search picks the route with the lowest total cost.

By default, a kilometre on a park connector costs 0.5 and a kilometre on a major road costs 2.5. That means I’d be willing to ride almost five kilometres on a connector to avoid one kilometre of road.

```demo
detour
```

Watching the route change as I moved the sliders was one of my favourite parts of building this. If I’d gone too far out of my way to avoid a road, I could ease off the penalty until I found a ride I liked. Someone else could start with the same two pins and make a completely different choice.

## What the percentage leaves out

The [two screenshots](#demo) show a separate trip, from the edge of MacRitchie Reservoir to Punggol. With the default weights, AlwaysPCN found a **17.8 km** route and reported **98.7%** on the network. Set all seven weights to one and the trip drops to **11.7 km**, with a network share of **3.9%**. That’s a 6.1 km detour I can decide on before I set off.

Look closely at the purple stretches near the start of the longer route. They’re part of the **Future Network**. The [percentage](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/src/lib/routing.ts#L229-L247) counts those planned paths alongside park connectors and cycling paths. The grey dashed lines on the shorter route are inferred links across gaps between the two maps. Two points being close together doesn’t guarantee there’s a crossing between them.

I’d also love to know about climbs and traffic lights. They’re two of the reasons I built this, and the current weights don’t measure either directly.

## Back on the bike

This was my first big experiment in letting AI handle almost all the implementation. I deliberately spent very little time looking at the code. I kept catching myself wanting to take over. If I decided in advance that it couldn’t do something, I’d never find out whether it could.

I did take the bike out on a route [AlwaysPCN](https://alwayspcn.ankvale.com/) suggested. The map gave me a good idea of what to expect while I was still at home. Once I was cycling, the web app was awkward to use. A mobile app is next on my list.

The map can go out of date, too. AlwaysPCN works from a snapshot of the network I downloaded when I built it. If a path marked as **Future Network** opens tomorrow, AlwaysPCN will still show it as a plan.

I’m looking at two datasets on data.gov.sg, [NParks’ Park Connector Loop](https://data.gov.sg/datasets/d_a69ef89737379f231d2ae93fd1c5707f/view) and [LTA’s Cycling Path Network](https://data.gov.sg/datasets/d_8f468b25193f64be8a16fa7d8f60f553/view). I’d like to have a scheduled job check for new releases and rebuild the graph when the data changes.

Eventually I’d like the park connector planner to be one part of a bigger cycling app, something I can use both to plan a ride at home and to find my way once I’m on the bike.
