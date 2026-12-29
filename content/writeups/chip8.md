---
project: CHIP-8 Emulator
title: How do two bytes turn into a picture?
month: 2025-11
description: A friend built a CHIP-8 emulator and I thought I’d give it a go. It was my first attempt at a C++ application. The part I remember best is figuring out how a machine knows what to do with the bytes in memory.
source: https://github.com/StanleyNeoh/chip8
tools: [C++, SDL3, Emulation]
demo: chip8
published: true
featured: false
---

## Where do I put the font?

CHIP-8 kept coming up as a beginner project. I followed [Tobias Langhoff’s guide](https://tobiasvl.github.io/blog/write-a-chip-8-emulator/) to work out how the machine should behave and [Sol’s Graphics Tutorial](https://solhsa.com/gp2/) to get pixels onto a screen.

Normally when I write a program, I can ask a library to draw a character. Here I had to decide where the shape of a character lived, how the program would refer to it and what each bit should do to the display.

My [emulated machine](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/chip8/chip8.hpp#L10-L27) has 4,096 bytes of RAM. I put 80 bytes of font data at `0x050` and load a program at `0x200`. The registers, timers and return stack live separately in the C++ object. The program counter tells me where to read an instruction. Another register, `I`, points to data that an instruction can use.

## Five instructions into the IBM logo

Here’s a screenshot from my emulator running the [IBM logo ROM](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/tests/2-ibm-logo.ch8) included in [Timendus’s test suite](https://github.com/Timendus/chip8-test-suite#ibm-logo).

![CHIP-8 emulator window displaying the striped IBM logo in white on black.](/chip8/ibm-logo.png "The complete logo on the emulator’s 64 × 32 display.")

I wanted to be able to follow a program one instruction at a time. In the emulator, Enter pauses execution and Space advances one instruction. Each [step](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/chip8/chip8.cpp#L31-L50) reads two bytes, decodes them, advances the program counter by two and executes the instruction.

```demo
rom
```

By the time I reach address `0x208`, the two bytes there are `D0 1F`. The first hexadecimal digit tells me to draw. The next two tell me which registers hold the coordinates, `V0` and `V1`. The last digit, `F`, means fifteen rows. That’s enough information to draw the first strip of the logo at (12, 8), reading one byte per row from `0x22A`.

That was what made assembly click for me. I’d written the [parser](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/instructions/parser.hpp#L44-L78) that turns those bits into an instruction and the C++ that gives it meaning. I could reuse the same parser in a [disassembler](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/decompile.cpp) and print out what a program would do.

## Why the second draw erases the first

The logo program draws successive strips. Try something different in the [XOR example](#demo). Press **XOR sprite** once and the C disappears. Press it again and the C comes back.

A set bit flips the corresponding pixel. A zero leaves it alone. Take the first row of the C and start with a blank display.

```text
00000000 XOR 01111110 = 01111110
01111110 XOR 01111110 = 00000000
```

The [draw instruction](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/instructions/instructions.cpp#L168-L188) also sets the collision flag, `VF`, if any lit pixel switches off. So drawing the same sprite twice gives me two things to check. The screen should be blank again and the flag should be set.

## Where does a call return to?

I also started asking what happens when a program calls another routine or asks the system to do something for it. Advancing the program counter before executing an instruction turned out to be useful. When I reach [`CALL`](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/instructions/instructions.cpp#L25-L40), it already holds the address I’ll need afterwards. I save that address on the stack, jump to the subroutine and restore it on `RET`.

That call stays inside CHIP-8. The original [`0NNN` instruction](https://tobiasvl.github.io/blog/write-a-chip-8-emulator/#0nnn-execute-machine-language-routine) could hand control to native machine code on the host. I left that out of my emulator. Having to draw that boundary myself was one of the most interesting parts of simulating a machine.
