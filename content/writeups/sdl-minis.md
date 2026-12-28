---
project: SDL Mini Projects
title: Which particles could actually collide?
month: 2026-05
description: A collection of C++ experiments in graphics, networking and simulation. In ParticleBox, a quadtree narrows down which pairs of particles need a closer look.
source: https://github.com/StanleyNeoh/sdl-minis
tools: [C++17, SDL, OpenMP]
demo: particles
published: true
featured: false
---

## Counting pairs

The plot starts with 64 particles. Checking every pair requires $64 \times 63 / 2 = 2{,}016$ distance tests per frame. Take it up to 256 particles and the count jumps to 32,640.

Most of those checks compare particles on opposite sides of the screen. A useful first pass is to find which particles could be close enough to touch.

## A grid that splits where it needs to

Tap several times near the same point. In this illustration a cell splits into four when it holds more than four centres, up to a depth of five. The new lines cluster around the spots you chose. Sparse regions stay coarse.

A particle near a dividing line is the awkward case. A neighbour in the next cell might be closer than every particle in its own cell. A range query has to visit every cell intersecting the particle’s search area. Only then can the distance test decide which candidates actually overlap.

## The cost of the shortcut

There’s work involved in updating a tree as the particles move. If the whole scene collapses into one small region, the tree can still leave almost every pair to check. The useful number to measure is how many expensive comparisons the search removes after paying for that bookkeeping.

ParticleBox sits alongside a multithreaded ray tracer, a networked Pong experiment and a Connect Four search engine in my [SDL collection](https://github.com/StanleyNeoh/sdl-minis). Each one gave me a different way to put a C++ algorithm on screen.
