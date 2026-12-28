---
project: Drawbridge
title: Keeping a note tied to its source
month: 2026-12
description: I built a desktop app that links notes and conversations to passages in PDFs, Markdown files and images. You can follow a question back to the exact place that prompted it.
source: https://github.com/StanleyNeoh/drawbridge
tools: [Electron, React, TypeScript]
demo: drawbridge
published: true
featured: true
---

## A question in the margin

Take the line in my [DFT write-up](/writeups/dft-string/#two-convolutions) where I reverse the text. It’s only a change of indices, but it’s the step that turns string matching into polynomial multiplication. A note saying “why reverse it?” is useful while I’m reading. A week later, I need the equation next to it.

In Drawbridge I can select a passage in a PDF and start a conversation there. The passage becomes an **anchor**. I can follow the branch to the explanation, then jump straight back to the selection. The example above uses three questions from the same article. Try following the one about padding.

## A folder is enough

I call the folder a *Forest*. Its PDFs, images and Markdown documents stay as ordinary files. Drawbridge keeps the relationships between them in a hidden `.meta` directory. A conversation lives there too, because it doesn’t have an existing file of its own.

There’s a practical distinction between a document and an anchor. A document has a place in the folder. An anchor has a place **inside** that document. In a PDF it can identify a passage, and in an image it can identify a rectangle. A Markdown file can carry a link at the cursor.

## Following the link outside the app

For a branch to another file, the link in Markdown uses a relative path. If I open the same folder in another editor, I can still follow the link. A conversation needs an extra step. The link goes to a small redirect record that points to the conversation inside the Forest.

To move the research to another machine, I copy the whole folder, including its hidden records. The [data model](https://github.com/StanleyNeoh/drawbridge/blob/main/docs/DOMAIN.md) describes how the references and anchors fit together.
