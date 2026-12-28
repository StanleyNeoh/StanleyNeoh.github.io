---
project: Kinetic Overcharge
cover: /kinetic-overcharge/cover.webp
title: Designing a chase in three dimensions
month: 2026-12
description: I’m developing a first-person flight game for up to eight players. Dive to gain speed, skim a wall, then flare your wings and watch the player behind you fly past.
source: https://github.com/StanleyNeoh/kinetic-overcharge
tools: [Godot 4, GDScript, Multiplayer]
demo: arenas
published: true
featured: true
---

## The shortest line can cost you time

Imagine two pilots approaching a gate on a ledge. One flies straight towards it. The other drops below the gate, builds speed in the dive, then pulls up. The second pilot travels further. The interesting question is who carries more speed through the **next** gate.

That’s the trade I wanted in Kinetic Overcharge. At the start of a run you’re looking for the next opening. On the second run you’re already thinking about the angle you’ll leave it at.

## One arena, three ways to read it

In Explore, you can drop into the wind tunnel beneath Overcharge or trace the channel that turns Freefall’s waterwheel. Time trials put gates into those spaces. There are five courses in each of the ten arenas, so a landmark you found while wandering can become a reference point for a fast line.

In Pursuit, a fast line has another cost. A player behind you can see where you’re going. Flaring your wings near a turn can make them overshoot, trading away speed to break the chase.

## Testing the space a pilot occupies

A gap can look wide enough from a first-person camera and still catch a pilot’s shoulder. The game uses a shared 1.8-metre movement capsule for the different pilots. The access checks look for a connected route to marked locations with that capsule, while the walking checks exercise routes from both ends.

That gives me a useful split when a route fails. First check that the space is traversable. Then fly the line and see whether the player has time to read the turn.

The [arena atlas](https://github.com/StanleyNeoh/kinetic-overcharge/tree/master/v2/docs/studies/arena-plans) covers the layouts and courses. The [game guide](https://github.com/StanleyNeoh/kinetic-overcharge/tree/master/v2/game) explains the controls and how to run V2.
