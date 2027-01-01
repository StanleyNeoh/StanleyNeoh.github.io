---
project: Kinetic Overcharge
cover: /kinetic-overcharge/cover.webp
title: The kick that turned a glide into flight
month: 2026-12
description: In secondary school, my friends and I discovered we could fly by dropping an item in Minecraft. Years later I tried to get that same kick into a first-person Godot game for up to eight players.
site: https://kinetic-overcharge.ankvale.com/
siteLabel: Game site
source: https://github.com/StanleyNeoh/kinetic-overcharge
tools: [Godot 4, GDScript, WebRTC]
demo: gameplay
published: true
featured: true
---

## We’d already flown past the explosion

Elytra had just come out. My friends and I spent a lot of time gliding around, trying to see how far we could go. We could trade speed for a bit of height, but sooner or later we’d have to land. This was before you could use a firework to give yourself a boost.

I can’t remember the exact version. On Java Edition, that puts the game somewhere between [1.9](https://minecraft.wiki/w/Java_Edition_1.9), which introduced elytra, and 1.11. [Firework propulsion arrived in 1.11.1](https://minecraft.wiki/w/Elytra#History) in December 2016.

We’d been playing with command blocks. Whenever we dropped a particular item, a creeper would spawn at the item and explode immediately. Then we tried dropping it **while gliding**.

By the time the item fell, I’d flown past it. The explosion went off behind me, gave me a kick and suddenly I had enough speed to pull up. I could climb, glide, drop another item and keep flying.

I loved how smooth it felt. I was constantly working against gravity and I could feel how much momentum I had left. I’d have happily spent the whole afternoon just flying around.

We built a city with obstacles at street level and high up in the air. We wanted players to fight on the ground, take off and give chase through the buildings. We came up with three classes, Hacker, Rogue and Operator, and spent a lot of time seeing what we could get command blocks to do. I hadn’t learnt to program yet. Looking back, that was a pretty good indication I’d enjoy it.

## Five steps out, five steps back

We revisited the game years later, by which time Minecraft had [tridents and Loyalty](https://www.minecraft.net/en-us/article/minecraft-snapshot-18w07a). One of my favourite things we made on that visit was a homing missile.

A trident could return to its owner. We made the other player the owner and put a creeper with a one-tick fuse on top. The returning trident could pass through a wall, which was less useful. The trick was that the creeper would get knocked off. Once the two had separated far enough, we could trigger the explosion and clear them both. It looked like a hit on the wall.

We still wanted the player to have to aim. I remember finding a very clever way of testing for that online. For each potential target, we moved the command’s execution point five steps in the direction we were looking. From there we faced the target and stepped backwards five steps. If we were looking straight at them, we’d be right back where we started.

```demo
aim
```

The player stayed put throughout. We checked which return points fell within a small radius of the player, then picked the closest qualifying opponent. That was the player we’d set as the owner of the trident.

## Two versions of the same memory

In mid-December 2026, a friend and I got talking about how good AI coding tools had become. Could we finally make this as a standalone game? We each had a go.

He used Muse and DeepSeek. In a surprisingly short time he had a good-looking browser game with peer-to-peer play and voice chat. The bit that really got me was that the whole thing fit into **one HTML file**, roughly 10,000 lines long.

I used Godot and GPT-6.3 Astra. I could play my first version, but we had to run a separate server and I had no voice chat. Joining my friend’s game was so easy that I went back and worked on that part of mine. V2 now supports [WebRTC rooms, direct hosting and voice chat](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.3/v2/game/README.md#L67-L84).

![A pilot gliding towards a ring between concrete towers with both wings out.](/kinetic-overcharge/glide-v1.png "My first Godot version, V1. From behind the pilot you can see how much room the wings take up between the buildings.")

![A first-person view of the Operator’s launcher pointing down the same street.](/kinetic-overcharge/field-kit/v1-launcher.webp "The same street through Operator’s eyes in V1. This time I had a rocket launcher to work with.")

## What I kept in Godot

I spent about a week going back and forth between prompting, generating concept art with AI and playing the game. The thing I kept coming back to was that kick.

In [V2’s flight code](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.3/v2/game/pilot.gd#L297-L327), diving builds speed, climbing spends it and a fast turn needs more room. Pull up too steeply and you can stall. The [rear boost](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.3/v2/game/pilot.gd#L478-L493) adds to your existing velocity. It normally costs 10 HP and delays healing. If you skim close to terrain, the pulse is 35% stronger. That gives me a reason to risk squeezing through a gap at speed.

Here’s what that looks like on **Night Shift**, a time trial in Neon District. Switch between **Glide** and **Boost** and watch the two numbers at the bottom of the screen. There’s about a third of a second between those frames.

```demo
nightShift
```

The Operator still has a homing missile. [Acquiring a lock](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.3/v2/game/team_combat.gd#L2013-L2066) starts with the visible opponent closest to the centre of your aim, within 25°. Keep them visible and within 35° for 0.2 seconds. The [missile](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.3/v2/game/team_combat.gd#L1623-L1645) leads a moving target, has a limited turning rate and loses guidance when the target breaks line of sight. Those buildings are quite useful when you’re being chased.

![A missile inbound alert above an opponent at the far end of the V2 training range.](/kinetic-overcharge/field-kit/v2-missile.webp "The receiving end of the lock-on in V2. The training range lets you practise breaking line of sight.")

Hacker, Rogue and Operator all have wings and a grapple. While I’m reeling in, I can now see [where I’d swing if I stopped reeling](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.3/v2/game/README.md#L13-L15). I can keep the line attached and open my wings halfway through the turn.

There’s team combat, Pursuit and [five time trials in each of the ten arenas](https://github.com/StanleyNeoh/kinetic-overcharge/tree/v2.2.3/v2/docs/studies/arena-plans). On a first run I’m usually looking for the next gate. On the second I’m already thinking about the angle I’ll leave it at.

Choose **Flight** in the [demo above](#demo) and pause Cobalt Run three seconds in. You can see the blue ring of the third gate through the yellow ring of the second.

You can [download V2 for Windows, macOS or Linux](https://kinetic-overcharge.ankvale.com/#download) and try a course solo, or play in teams of up to four with friends and bots.

## The same three pilots

Hacker, Operator and Rogue were names we’d come up with in Minecraft. Now I had to decide what they actually looked like. I used AI to explore different designs, then compared each set of drawings with the 3D models. Follow any one pilot across the four images below.

```demo
pilotDesigns
```

One detail I like is that you can still tell the pilots apart from behind. When the whole team is wearing blue and flying away from you, you can pick out Operator by the shape of his wings.

I put the [Kinetic Overcharge field kit](/writeups/kinetic-overcharge/field-kit/) together so you can compare both versions of the game, see the pilots with their wings open and follow each of the ten arenas from concept art to a flight through it.

## How long do I want the AI to work on its own?

On [Drawbridge](/writeups/drawbridge/) I found [Matt Pocock’s skills](https://github.com/mattpocock/skills) useful for getting an idea out of my head, breaking it into issues and letting an agent work through them while I did something else. I hardly used that workflow on this game.

Part of it was that the model sometimes made a better decision than I would have. Writing down exactly how I wanted a feature implemented could get in its way. The other part was that testing meant playing a game with my friends. I actually wanted to try each change as soon as it was ready.

There’s a cost to waiting until the end of a long run to test everything. A later change might undo an earlier one. When an AI writes both the feature and the regression test, I still have to decide whether the test checks the thing I care about.

I haven’t found one workflow I’d use for everything. For this project, a test can tell me that a boost added the right amount of velocity. I still want to fly through that gap myself.
