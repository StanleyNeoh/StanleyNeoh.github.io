---
project: AlwaysPCN
cover: /alwayspcn/cover.webp
title: How far would you cycle to avoid a road?
month: 2026-06
description: A route planner for Singapore cyclists who prefer park connectors. I combined the Park Connector Network with OpenStreetMap roads so a route can cross the gaps between paths.
site: https://alwayspcn.ankvale.com/
source: https://github.com/StanleyNeoh/alwayspcn
tools: [TypeScript, Leaflet, OpenStreetMap]
demo: routes
published: true
featured: true
---

## The same ride, two ways

I ran the same search twice, from the edge of MacRitchie Reservoir to Punggol. You can switch between the two screenshots above. The green and red pins stay put.

With the default weights, AlwaysPCN found a **17.8 km** route and reported a **98.7% PCN share**. I then opened **Advanced**, set all seven route weights to 1 and ran the search again. The trip dropped to **11.7 km**, with **3.9%** on the network.

That’s a 6.1 km detour. I wanted to see that number before deciding which way to ride.

## Giving a road a cost

The planner assigns a weight to each kind of path. For a route made of edges $e$, I add the length of each edge multiplied by the weight for its type.

$$
C = \sum_e \mathrm{length}(e) \times w_e
$$

A kilometre on a park connector has a default weight of 0.5. A kilometre on a local road has a weight of 2.5. Given a choice between those two types of path, the search would accept nearly five kilometres on the connector to avoid one kilometre on the road.

With all weights set to 1, the cost is simply the length of the route. The planner still shows the physical distance and network share separately, whichever weights I use.

## Where two maps meet

A park connector might end near a road junction without sharing the junction’s exact coordinates. To a graph search, that tiny gap can separate two entire networks. I used a quadtree to find nearby nodes when joining the data.

The legend distinguishes existing connectors from the **Future Network**, shown in purple. The first screenshot includes both. The reported share alone can’t tell you whether every section is open.

To reproduce this comparison in [AlwaysPCN](https://alwayspcn.ankvale.com/), enter `1.3434,103.8247` as the start and `1.4042,103.9021` as the end. Change the weights under **Advanced** to see where the route changes.
