---
project: SDL2 Mini Projects
title: How a game of Pong led me to reinvent std::variant
month: 2026-05
description: I wanted an excuse to write more C++ and something I could show my friends. Between Connect Four, ParticleBox and Pong, I ended up thinking about event queues, cache locality and just how much work I could give the compiler.
source: https://github.com/StanleyNeoh/sdl2-minis
tools: [C++20, SDL2, Dear ImGui, OpenMP]
demo: particles
published: true
featured: false
---

## An excuse to write C++

In Python or JavaScript I could get a surprising amount done without thinking about the hardware, which system calls I was making or what would change on another platform. I’d always been curious about what was going on underneath.

Two courses at NUS, CS3210 Parallel Computing and CS3211 Parallel and Concurrent Programming, left me with a question. How could a clever algorithm that does fewer operations lose to a simple loop over an array?

I like the term [**mechanical sympathy**](https://mechanical-sympathy.blogspot.com/2011/07/why-mechanical-sympathy.html), which Martin Thompson borrowed from Formula One driver Jackie Stewart. Thompson writes, “He believed the best drivers had enough understanding of how a machine worked so they could work in harmony with it.”

For me, it clicked with cache locality. When I walk through an array, the CPU can fetch several of the values I’ll need next in one cache line. If I’m following pointers all over memory, I might spend more time waiting for those values than I saved by doing less work.

I’d had a go at a [CHIP-8 emulator](/writeups/chip8/). Looking for more beginner projects, I kept finding web servers and command-line tools. With SDL2 I could put something on screen, hand it to a friend and let them play. That made writing C++ a lot more enjoyable.

## How many windows am I going to have?

Once there was a UI, I had to decide who owned it. I was used to scanning the imports at the top of a file to get a sense of its dependencies. In C++, I could put shared declarations in a header and lose track of how much code depended on a particular object. A namespace helped organise the names. It still left me with the question of who should be allowed to change the state.

I’d heard plenty of warnings about singletons. Then I found myself passing a reference through several layers just in case one day I wanted a second instance of the UI for a very small game.

I ended up quite happy to share a single instance in these experiments. ParticleBox keeps a [window and renderer in its UI namespace](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/6-particlebox/ui.hpp#L11-L18). Pong has [one shared game object](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/pong/pong.cpp#L5-L25). I didn’t need to enforce the singleton pattern in every class to get the convenience I was after.

## Connect Four and the last disc

When I click a column in Connect Four, the [mouse handler](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/3-connect4/lib/entity.hpp#L130-L147) knows the column. It has no business deciding where the disc will land. It sends a move with the row set to `-1`.

The UI and the engine run on separate threads. I called the object between them [`Network`](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/3-connect4/lib/network.hpp#L52-L88), though in this version it’s two circular buffers in the same process, one going each way. The engine sends back the landing position. The UI can animate the disc while the engine searches for its reply using alpha–beta pruning.

The move I find interesting is the one that wins the game.

```demo
winningMove
```

The board needs the position of the last disc **before** it gets the four positions to mark. Those events carry different data, but they have to come through the same queue in order. A union lets `BotEvent` hold either payload. The [board reads the tag](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/3-connect4/lib/entity.hpp#L90-L104) to decide which handler to call.

## ParticleBox and the cost of finding neighbours

The [quadtree illustration](#demo) starts with 64 particles. Testing every pair would take 2,016 distance checks. At 256 particles that becomes 32,640. Most pairs are nowhere near each other.

Tap a few times in the same spot. In the illustration, a region with more than four centres splits into four smaller regions, up to five levels deep. A particle beside a dividing line can still hit one across the line, so the search has to visit every region its neighbourhood overlaps.

![ParticleBox running with 100 particles, graph colouring and Use Arena enabled. The settings panel reports node and index pool usage.](/sdl2-minis/particlebox.png "The C++ simulation. The Use Arena checkbox changes how the tree is stored.")

That checkbox is where the hardware question comes back in. One version [allocates child nodes separately](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/6-particlebox/quadtree.hpp#L96-L105). The other [reuses pools of nodes and indices](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/6-particlebox/quadtree.hpp#L192-L249). Both split space into quadrants. I could now experiment with how much allocating nodes and finding the next one in memory cost me, while keeping the same search idea.

Resolving collisions in parallel gave me another problem. I can update A and B at the same time as C and D. But if I also update B and C, two threads could be writing to the same particle. The [OpenMP graph colouring mode](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/6-particlebox/particle_box.hpp#L97-L140) groups collisions into batches so each particle appears at most once in a batch.

## Pong and my accidental variant

The game of Pong had a chat panel. That meant the same connection might carry a chat message one moment and a ball update the next. The first has a 128-character buffer. The second has four floats for position and velocity. What should a packet look like?

![Pong in single-player mode with the paddles and ball on the left and the chat panel on the right.](/sdl2-minis/pong.png "Pong running locally. The game and the chat have very different things to send over the same connection.")

I could have used a base class and a pointer to each event. I wanted to avoid a separate heap allocation for every event, and I wanted some practice with template metaprogramming. I knew all the possible types ahead of time. Could I get the compiler to build the union for me?

I wrote a [type list](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/lib/metap/typelist.hpp#L10-L75). I could take its first type, filter the list or check whether a type belonged to it. The list itself holds no messages. In Pong, [`BodyList`](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/p2p/packet.hpp#L23-L52) describes the kinds of messages a packet can carry.

My [`MetaP::Variant`](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/lib/metap/variant.hpp#L8-L62) makes a union of the first type and another union built from the rest. The packet stores a type tag alongside that space. Placement `new` constructs one body directly inside it.

**I only found out [`std::variant`](https://eel.is/c++draft/variant.general) existed after I’d implemented my own.**

And then I thought, why stop there? If I know which types a packet can contain, can I look at the argument type of a callback and work out which event it handles? That led to [another set of templates](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/lib/metap/functions.hpp#L22-L102). The compiler can work out which handlers fit. I still need to read the incoming tag at runtime to know which message actually arrived.

I was figuring out what I wanted the abstraction to do as I wrote it. That was half the fun. It’s also the sort of code I come back to a few months later and wonder what on earth I was doing.
