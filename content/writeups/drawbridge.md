---
project: Drawbridge
cover: /drawbridge/cover.webp
title: Where did this question come from?
month: 2026-12
description: When I reread a paper, can I answer the questions I had the first time? Drawbridge keeps my notes and AI conversations attached to the passages that prompted them, in my browser or on my desktop.
site: https://drawbridge.ankvale.com/
siteLabel: Visit site
tools: [Tauri 2, React, TypeScript, Next.js, Git]
demo: drawbridge
published: true
featured: true
---

## A rabbit hole is easy to follow the first time

I’ll get halfway through a section of a paper and realise I have no idea what I’ve just read. I’ll Google a term, open a couple of articles and ask an AI to explain a paragraph. Then I’ll get stuck on a sentence in the explanation.

On the first read, this works quite well. I can spend twenty minutes on that one sentence and pick up where I left off. When I come back to revise, I have a PDF, a few tabs and a very long chat. Where did I get stuck? Which of those questions can I answer now?

Even if I’ve kept the entire conversation, I’ve **serialised a tree into a single line**. Every detour sits between the question I was originally asking and the point where I got back to it.

I liked how Obsidian let me link Markdown files and see the connections on a graph. I also came across [Thinket](https://thinket.ai/en), which is worth a look. I could highlight a phrase in a PDF or an AI reply and discuss it in a side panel. I wanted that interaction in a folder I could put under Git, with an interface that already felt familiar from VS Code. I started with Electron for file access and a way to build for multiple desktop platforms.

## What kind of file is a conversation?

I knew what I wanted to do as a reader long before I knew what to build. My first idea was a scratchpad where I could draw out ideas and bridge them together. That’s where the name Drawbridge came from. The scratchpad went away, and the repository kept the name.

Development was heavily AI-assisted. [Matt Pocock’s skills](https://github.com/mattpocock/skills) helped me turn the reading experience I had in mind into issues an agent could work through independently. It took several iterations to settle on the [data model](https://github.com/StanleyNeoh/drawbridge/blob/v1.0.3/docs/DOMAIN.md).

What finally helped was asking what I’d expect to see in the file explorer. I want to open a conversation, find it under the paper and start another conversation from a sentence in a reply. In all those respects, it behaves just like one of my notes.

I call the workspace a **Forest**. Each document or conversation in the explorer is a **Forest Node**. PDFs, images and Markdown notes are files. A conversation is a *virtual* node. Its messages live in the Forest’s hidden `.meta` directory alongside the records that connect the nodes.

A **reference** tells me which node I branched from. An **anchor** tells me where in that parent I was looking. It could be a passage, a rectangle around a figure in a scanned PDF or a few words in an answer.

```demo
forest
```

For now, a branch has one parent at most, and I rule out cycles. A note might be relevant to three different papers, but the tree gives it one unambiguous place in the explorer. I’m still thinking about whether I’d want something like a symlink for the other two.

## What if I delete the sentence?

I can count on a paragraph staying put in a PDF. In a Markdown note, I might rewrite the entire paragraph tomorrow.

My first attempt wrapped the selected words in a link to a JSON file in `.meta`. Drawbridge knew how to follow the redirect. In another editor I’d click a link to an ordinary note and end up reading JSON. The long links also made my own Markdown unpleasant to edit.

I changed the link to a small, clickable ⚓ at the cursor. I can move it with the paragraph or delete it without touching the words. A link to a file now uses a normal relative path with a hidden identifier for Drawbridge. A conversation still needs a [redirect](https://github.com/StanleyNeoh/drawbridge/blob/v1.0.3/packages/engine/src/store/markdown-anchors.ts), since there’s no standalone document to open.

This is where separating the reference from the anchor paid off. Delete the marker and I lose the precise spot. I can still find the conversation under the document.

## How far up the tree should the AI read?

Suppose I highlight “Transformer” in [*Attention Is All You Need*](https://arxiv.org/abs/1706.03762). The word alone tells the model very little about which bit I’m struggling with. A conversation attached to a PDF can include a window of surrounding pages or the whole paper.

I tried passing the chain of ancestors into a follow-up. The [current rule](https://github.com/StanleyNeoh/drawbridge/blob/v1.0.3/docs/DOMAIN.md#conversation) looks one parent up. If I branch from a reply, I can supply that message alone or the parent chat up to that message, along with the new conversation’s own history. The original PDF and later replies stay out of that request by default. I can still walk all the way back to the paper myself.

I started testing with DeepSeek because I had credits and the calls were cheap. I later added OpenAI, Claude and OpenRouter. With DeepSeek Flash I can also upload files and attach them to a chat. I can use my own key or sign in to use Drawbridge AI. Either way, [hosted models receive the context I send them](https://github.com/StanleyNeoh/drawbridge/blob/v1.0.3/packages/engine/README.md#provider-setup-and-data-flow).

The same question keeps coming up in Markdown autocomplete. What’s before the cursor? What comes after it? Would the parent document help? The [prompt](https://github.com/StanleyNeoh/drawbridge/blob/v1.0.3/packages/engine/src/research/prompts/markdown-suggestion.ts) marks a gap and asks for text to insert there. By default I give it up to 800 characters on either side. If I’m taking notes on a paper, I can now switch on **Include Parent context** to give it the passage I’m writing about as well.

## Coming back to a paper

The [web app](https://app-drawbridge.ankvale.com/) and the [Tauri 2 desktop app](https://drawbridge.ankvale.com/downloads/) now share the same workbench. On desktop I can open a folder in place. To move the Forest, I close Drawbridge and copy the folder, hidden files and all. My provider settings stay in the local app profile.

A Forest I create in the browser stays on that device too. In either app I can review a diff and commit it in the [Forest terminal](https://github.com/StanleyNeoh/drawbridge/blob/v1.0.3/packages/engine/README.md#forest-terminal). If I want to carry on elsewhere, I can push to a private Git repository and clone it on the other device.

To try it without an account, choose **Use sample Forest** in the web app. Open **Mycorrhizae** under **Forest networks.pdf** and click **Jump to anchor**. That takes you back to the sentence about a fungus linking the roots of several trees. **Field notes.md** starts from the same sentence.

[Drawbridge](https://drawbridge.ankvale.com/) is open source and available to try. I’m still working it into my own reading routine. The test I care most about comes a few weeks after I’ve read a paper, when I can open an old question, leave the answer closed and see how far I get on my own.
