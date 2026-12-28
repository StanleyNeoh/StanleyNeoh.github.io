---
project: CHIP-8 Emulator
title: Drawing the same sprite twice makes it disappear
month: 2025-11
description: My CHIP-8 emulator has a 64 × 32 display, a keypad, timers and a disassembler. One drawing instruction is enough to explain why an old sprite can erase itself.
source: https://github.com/StanleyNeoh/chip8
tools: [C++, SDL3, Emulation]
demo: chip8
published: true
featured: false
---

## A byte across the screen

Press **XOR sprite** once. The C disappears. Press it again and the C is back. The instruction hasn’t changed, and the emulator never needed a separate copy of the background.

Each row of a sprite is a byte. A set bit toggles the corresponding display pixel. A zero bit leaves it alone. The first row of the C in this example is `01111110`. Here’s the same byte drawn twice over a blank row.

```text
00000000 XOR 01111110 = 01111110
01111110 XOR 01111110 = 00000000
```

## The other result of drawing

The display isn’t the only thing that changes. If a lit pixel turns off during the draw, the CHIP-8 sets its collision flag, `VF`. A program can check that flag to see whether its sprite touched something already on screen.

That makes a repeated draw a compact test. Start with an empty display and draw a nonempty sprite. The first draw should leave the flag clear. Draw it again in the same place. Now the display should be empty and the flag set.

## Reading the instruction

In the instruction `DXYN`, the X and Y nibbles identify registers containing the coordinates. The last nibble gives the number of sprite rows to read, starting at the address in register `I`.

I wrote a disassembler alongside the emulator. When an image looks wrong, I can locate the draw instruction in the ROM and inspect the coordinates and sprite address that led to it.
