# Portfolio write-up interviews

These are working notes from Stanley’s voice notes. Keep them outside the published write-ups. Finish the interviews before implementing changes to the site.

## Interview order

| # | Project | Interview |
| --- | --- | --- |
| 1 | [Drawbridge](../content/writeups/drawbridge.md) | Recorded below |
| 2 | [Kinetic Overcharge](../content/writeups/kinetic-overcharge.md) | Recorded below |
| 3 | [StreamToPrint](../content/writeups/stream-to-print.md) | Recorded below |
| 4 | [AlwaysPCN](../content/writeups/alwayspcn.md) | Recorded below |
| 5 | [SDL Mini Projects](../content/writeups/sdl2-minis.md) | Recorded below |
| 6 | [CHIP-8 Emulator](../content/writeups/chip8.md) | Recorded below |
| 7 | [DFT String](../content/writeups/dft-string.md) | Recorded below |
| 8 | [C++ Order Book](../content/writeups/cpp-orderbook.md) | Recorded below |
| 9 | [Cu-Dna](../content/writeups/cu-dna.md) | Recorded below |

## Direction for the portfolio

- Ask about one project at a time. Start with why I built it, how the idea evolved and what I learnt. Let me talk it through. Follow up on anything unclear and add the answers here as we go.
- Keep the eventual write-ups in my voice. Check technical details against the actual project repositories and supplement the high-level account with concrete examples from the code. Keep my recollections distinct from what the implementation does today.
- Use real application screenshots where possible. Avoid mock interfaces standing in for the product. Diagrams are welcome when they explain something hard to see in a screenshot, such as a thought process, an architecture, a flow or the relationships in a tree.
- Update the portfolio’s project summaries alongside the articles. Keep the public site and this interview log separate.
- Introduce me as a quant researcher and developer in Singapore. Lead with joining Citadel Securities in 2027 and then cover my previous research at WorldQuant. Keep recent write-ups on the homepage so the DFT example is one of several projects visitors can discover.
- Show each employer’s and university’s logo on Experience. See [media sources](portfolio-media.md) for the originals.

## 1. Drawbridge

- Use [the deployed Drawbridge site](https://drawbridge.ankvale.com/) for the project and article links. Keep the code references next to the implementation details they support.

### What I wanted to remember

- When I’m reading a research paper or trying to learn something from a book, I’ll get stuck on a section. I’ll Google it, read other articles or ask an AI to explain it. Something in that explanation often sends me down another rabbit hole.
- That leaves a trail of articles and AI conversations. What gets lost is the connection between the exact point in the text and the train of thought it set off. When I revisit the paper to revise, I can’t easily retrace how I got there.
- I also want to test my understanding. Can I now answer the questions I had the first time I read this? Seeing the questions again is valuable in its own right.
- The central idea is to anchor both notes and AI conversations to the source. If I need clarification on a sentence in an AI reply, I want to start another conversation from that sentence and come back to the original line of questioning once I understand the detour.
- A single chat works well enough on the first pass. On review, the whole tree of questions has been serialised into a single line. It’s hard to tell where a digression started and where the main thread resumed. Keep that observation in the eventual piece.

### Influences and the name

- I liked being able to link Markdown files together in Obsidian and see those links on a graph. Anchoring a whole AI conversation was the part I couldn’t find a good fit for in my own setup.
- I found [Thinket](https://thinket.ai/en) while researching alternatives and thought it was worth recommending. It lets you highlight a passage in a PDF or an AI reply and ask about it in a side panel. **Stanley confirmed the name and link.**
- I wanted a local folder that I own and can version with Git, plus an interface familiar to someone who uses VS Code. I didn’t want to spend a lot of time learning another application. I chose Electron for cross-platform desktop support and file access.
- At first I pictured a drawing pad or scratchpad where I could sketch ideas and bridge different nodes together. That’s where the repository name Drawbridge came from. It stuck as the design evolved. I may still change the name.

### The hardest design decision

- Development was heavily AI-assisted. I knew the reading experience I wanted, but it took several iterations to decide what the application should do and what its underlying objects should be. Was this a scratchpad with ideas branching out of it? What exactly is a conversation in a folder of documents?
- In the Kinetic Overcharge interview I recalled how [Matt Pocock’s skills](https://github.com/mattpocock/skills) helped me articulate the intent behind Drawbridge, break the work into issues and give an agent enough direction to work independently for a long session.
- I call the workspace a **Forest**. PDFs, Markdown files and images are ordinary files. I wanted a conversation to behave much like a file, too. I should be able to open it, see it in the explorer, link it to a document and branch off it again.
- The common abstraction is a **Forest Node**. A **File Node** has a standalone file. A conversation is a **Virtual Node**. Its turns are stored in the Forest’s hidden `.meta` directory along with the records that describe relationships. The goal is a self-contained workspace I can move or back up as a folder.
- A **Reference** connects a branch to its **Parent**. An **Anchor** identifies the specific place inside that parent. A PDF can have a text selection or a rectangular region, useful for scans and diagrams. An image can have a region. A conversation can have selected text inside a message.
- I considered allowing links to go anywhere. For now the branch hierarchy is a tree per root, with at most one parent per node and no cycles. That keeps the file explorer manageable and makes the path back to the source clear. Symlink-like references or a directed acyclic graph with multiple parents are possibilities for later.

### Why editable Markdown was awkward

- A passage I highlight today might be rewritten or removed tomorrow. How should its branch survive the edit?
- An early version wrapped the selected text in a link to a JSON redirect in `.meta`. Drawbridge could open the right destination, including a conversation, when the link was followed. In another editor, even a link meant for an ordinary document could lead to an unhelpful JSON file. Long links also made the raw Markdown awkward to read and edit.
- I wanted a small, movable marker that could be removed without deleting the words around it. Explain how that evolved using the actual code. The current version uses a clickable ⚓ at the cursor. The note about a line-level chain icon in the voice transcript describes the design intent.
- A file link uses a normal relative Markdown path, with a hidden ID so Drawbridge can track it. Conversations still need a JSON redirect. Removing a tag loses the exact position while preserving the conversation and its parent relationship. This is a useful example of why the reference and the anchor are separate.

### What goes into the AI request

- Highlighting a term such as “Transformer” in [*Attention Is All You Need*](https://arxiv.org/abs/1706.03762) may not tell the model which part I’m confused about. It also needs enough surrounding material to understand what I’m asking about. Work out how the selection, surrounding pages and message history become context and instructions.
- A key decision was whether to send the whole chain of ancestors. The trail I want to navigate as a reader can be longer than the context needed to answer a particular question.
- I did most of my early testing with DeepSeek because the API was inexpensive and I had credits available. Later I added OpenAI, Anthropic’s Claude and OpenRouter. The provider file store lets me upload files and attach them to chats where supported.
- Markdown autocomplete and AI-assisted editing are still experimental. What’s on either side of the cursor? Should a suggestion include the document’s parent and anchor? How much history is useful? I’m still refining the prompts and deciding how much context to supply.
- The project is open source and available to try. I’m still testing it and working it into my own routine for reading papers. I want to see what else needs improving as I use it more.

### Source checks for the eventual article

These are implementation details checked separately against [Drawbridge v0.0.1](https://github.com/StanleyNeoh/drawbridge/tree/v0.0.1), the public revision at the time of the interview.

- The [domain model](https://github.com/StanleyNeoh/drawbridge/blob/v0.0.1/docs/DOMAIN.md) distinguishes parent, reference and anchor. A branch can refer to its parent as a whole. A closed Forest can be moved with its hidden folders. Provider settings and window preferences are stored separately in the local app profile.
- The [Markdown change](https://github.com/StanleyNeoh/drawbridge/commit/092ea3f8129c2400d2f5350a556773447d87aaea) replaced linked passages with cursor tags. The [storage code](https://github.com/StanleyNeoh/drawbridge/blob/v0.0.1/desktop/src/store/markdown-anchors.ts) writes relative links to files and redirects under `.meta/redirects/` for conversations. A missing tag leaves the document available as context without a focus marker.
- The history shows a trial with [ancestor context](https://github.com/StanleyNeoh/drawbridge/commit/1e394cbb2d0debe9ecf3fb2d391b82851435da91) followed by the [immediate-parent rule](https://github.com/StanleyNeoh/drawbridge/commit/3effad64a7e3921afc6475fcc1d92ae56850873b). A conversation attached to a PDF can use a window of pages or the whole paper. A follow-up anchored in a reply gets that message or the parent chat through that message, plus its own history. It does not automatically inherit the PDF or later messages from the parent chat.
- [Markdown suggestions](https://github.com/StanleyNeoh/drawbridge/blob/v0.0.1/desktop/src/shared/markdown-suggestions.ts) default to up to 800 characters on each side of the cursor. The [prompt](https://github.com/StanleyNeoh/drawbridge/blob/v0.0.1/desktop/src/research/prompts/markdown-suggestion.ts) marks the gap and asks for text to insert there. Edits can also be proposed for review.
- The [desktop guide](https://github.com/StanleyNeoh/drawbridge/blob/v0.0.1/desktop/README.md#provider-setup-and-data-flow) describes provider differences. The workspace is local, but hosted providers receive the context sent to them. DeepSeek Flash supports Provider Store attachments. Local mock simulates replies offline.

### Visuals to consider after the interviews

- Use screenshots of the actual Drawbridge desktop application in the article and for its project preview. The app bundles *Attention Is All You Need* under **Open example paper**. Avoid presenting invented chats or a portfolio simulation as the application.
- A separate explanatory diagram could show a paper with a Markdown note and a conversation attached to it, then a clarifying question branching from a particular reply. Show the difference between the path back to the paper and the context sent to the model.
- One possible worked example, suggested during editing, is a question about the scaling factor in section 3.2.1 followed by a detour into softmax gradients. Present it explicitly as a hypothetical illustration.

## 2. Kinetic Overcharge

- Use both versions of the game and successive rounds of concept art in the write-up. Keep the [field kit](../src/app/writeups/kinetic-overcharge/field-kit/page.tsx) as a separate reference linked from it. [Capture notes](portfolio-media.md) distinguish actual runs from studies and model renders.

### How we turned gliding into flight

- I was in secondary school, playing Minecraft with my friends. Elytra had just come out. We loved the way gliding felt, but we kept losing altitude and there was no built-in firework boost yet.
- We were experimenting with command blocks. We set them up so dropping a particular type of item would spawn a creeper at the item’s position and make it explode immediately.
- The interesting part was what happened in flight. By the time the item fell, I’d flown past it. The explosion went off **behind me** and gave me a kick. I could use that extra speed to pull up, climb and keep flying.
- That feeling is the reason I wanted to revisit this game. It was smooth, I could feel my momentum and I was constantly working against gravity. In a lot of games flying feels like travelling from A to B. Here, flying was fun in itself.
- We built a big city map with obstacles on the ground and in the air. We wanted people to fight at both levels and reward anyone who could navigate well at speed. The three classes were **Hacker, Rogue and Operator**. What we could do with them depended on what we could get Minecraft to do.
- This was before I’d learnt to program. A lot of the enjoyment came from discovering what we could express with the tools we had. Looking back, solving those little problems with command blocks was an early sign that I’d enjoy programming.

### The return to Minecraft and the homing missile

Stanley clarified that the first version had no trident. The group came back to the game years later. Keep these as two separate memories.

- One of my favourite things we built on that later visit was a homing missile. We put a creeper on a trident and set the enemy as the trident’s owner. The trick was to use the trident’s return behaviour to make it fly towards the other player. The creeper had a one-tick fuse so it could explode as it got close.
- The returning trident could pass through a wall. We used the fact that the creeper would come off it at an obstacle. Once the two were far enough apart, we triggered the explosion and cleared the pair. To the player it looked like the missile had hit the wall.
- We wanted aiming to matter. A nearby opponent shouldn’t get picked just because they were close. We found a clever command-block technique online and implemented it ourselves. The original source and exact commands are unknown.
  1. For each candidate, move the command’s execution point five steps in the direction the player is looking.
  2. Face the candidate from there and step backwards five steps. If we were looking towards them, we should end up near where we started.
  3. Check whether that end point falls within a small radius of the player. Of the candidates that pass, choose the closest one.
  4. Use that player as the trident’s owner and launch it with the creeper riding along.
- Keep the distinction between the player and the command’s execution point. The player stayed put during this check. This is my recollection of how we built it. The surviving Godot code has its own targeting rules.
- We wanted to bring the same feeling of having to earn a lock into the Operator’s homing missile in Kinetic Overcharge.

### Two takes on the same game in December 2026

- Around mid-December a friend and I were talking about how good AI coding tools had become. Could we turn the game we remembered into a standalone game? We’d have more freedom to develop the classes and mechanics. The part we wanted to preserve was the feeling of a boost from behind while gliding.
- My friend used **Muse and DeepSeek**. Stanley confirmed the spelling of Muse. What surprised me was how quickly he had a good-looking, playable browser game with voice chat and peer-to-peer play. He’d fit it all into **one HTML file of roughly 10,000 lines**. I remember WebRTC, PeerJS and a TURN relay being part of that setup. These are my impressions of his separate prototype.
- I used **Godot and GPT-6.3 Astra**. My first drafts worked, but they were less complete. Voice chat was missing and we needed to run a separate server. Seeing how easy it was to play my friend’s version pushed me to ask for peer-to-peer setup with less work for the players.
- I spent roughly a week prompting, generating concept art with AI, playing, tuning the mechanics and trying to keep the game balanced without losing the original feel. We kept the three classes and expanded what they could do.

### What I learnt about working with AI

- Generating code came easily. The hard part was **how much freedom to give the model while keeping the result close to what I had in mind**. Sometimes the model came up with a better decision than I would have made. A constraint I’d added to help it could get in the way.
- On Drawbridge, Matt Pocock’s skills helped me get the intent out of my head, turn it into individual issues and let an agent work through a long session while I did something else.
- I found myself using that workflow much less on the game. Sometimes a capable model could put a feature together directly and breaking it into tickets just added work. I also enjoyed testing the game. I could play it, feel what had changed and give feedback on one feature at a time.
- The attraction of a long autonomous run is being able to do something productive in the meantime. The risk is that later work can break an earlier change. If the same AI wrote both the feature and its regression tests, I still have to judge whether those tests capture what I care about.
- I haven’t found a single workflow that fits every project. How capable the model is, how much I trust the checks, and how easy or enjoyable it is to test the result all affect when I want to step in.

### Minecraft timeline checked against release records

- Assuming Java Edition, elytra first appeared in [snapshot 15w41a](https://minecraft.wiki/w/15w41a) on 7 October 2015 and reached [release 1.9](https://minecraft.wiki/w/Java_Edition_1.9) on 29 February 2016.
- [Firework propulsion](https://minecraft.wiki/w/Elytra#History) arrived in snapshot 16w50a and [release 1.11.1](https://www.minecraft.net/en-us/article/minecraft-1112-released) on 20 December 2016. The initial story fits **Java releases 1.9 through 1.11**. The precise build is unknown. Describe the lack of built-in propulsion, since players could still trade speed for height.
- [Tridents and Loyalty](https://www.minecraft.net/en-us/article/minecraft-snapshot-18w07a) first appeared in snapshot 18w07a in February 2018 and shipped in [Java 1.13](https://www.minecraft.net/en-us/article/update-aquatic-out-java) that July. This fits Stanley’s clarification about the later revisit. The dates establish when the features were available, leaving the exact dates of the friends’ sessions open.

### What the public game does

Checked the [public V2.2.2 source](https://github.com/StanleyNeoh/kinetic-overcharge/tree/v2.2.2) separately from the two Minecraft memories and the friend’s browser prototype. Recheck the public version before writing up the game.

- The interview estimate for the discussion was around 18 December 2026. The [first Godot movement and multiplayer prototype](https://github.com/StanleyNeoh/kinetic-overcharge/commit/908e989dfeb889c5b7c8c67d528de6ff892e4417) was already committed on 16 December and [PeerJS room setup](https://github.com/StanleyNeoh/kinetic-overcharge/commit/558fa04d67ac5cecbe963e2a025a5d715442ef2a) on 17 December. Use “mid-December” for the recollection.
- The [game guide](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.2/v2/game/README.md) describes a first-person Godot 4.8 game for up to eight players. V2 has ten arenas, five time-trial routes per arena, solo exploration, Pursuit, practice and team combat with bots. The pilots are Iris Vale (Hacker), Bram Ward (Operator) and Ren Calder (Rogue). All three have wings and a grapple.
- In the [glide code](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.2/v2/game/pilot.gd#L276-L306), diving builds speed and climbing spends it. Going faster makes turns wider. The [stall decision](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.2/docs/agents/decisions/0011-glide-stalls.md) explicitly refers back to elytra. Turn against the flight path or lose speed in a steep climb and the wings lose lift. Dive and ease back towards level flight to recover.
- The clearest link to the dropped item is the [boost](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.2/v2/game/pilot.gd#L450-L465). A rear pulse adds to the pilot’s existing velocity. Its strength increases by 35% near terrain. The base cost is 10 HP and it delays healing. Flying close to obstacles gives the player a reason to take a risk.
- The [Operator’s lock](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.2/v2/game/team_combat.gd#L1883-L1935) selects the visible opponent closest to the centre of the aim cone. The initial half-angle is 25°. Keeping the target visible and within 35° for 0.2 seconds completes the lock. The [missile](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.2/v2/game/team_combat.gd#L1491-L1514) leads a moving target and has a limited turn rate. [Breaking sight](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.2/v2/game/team_combat.gd#L1599-L1620) stops guidance and terrain can stop the projectile.
- [Current multiplayer](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.2/v2/game/README.md#L67-L83) includes WebRTC rooms, direct hosting, and team and match voice chat. Keep the early setup friction in the story and make clear that the game has moved on. [PeerJS signalling](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.2/v2/game/peer_signaling.gd) and [TURN relay support](https://github.com/StanleyNeoh/kinetic-overcharge/blob/v2.2.2/v2/game/public_ice.gd) serve different purposes.

### Visuals to consider after the interviews

- Pair a real in-game flight capture with a simple side view of the original sequence. Show the item falling behind, the kick and the climb.
- A top-down sketch could show the five steps out and five steps back for two candidates, one inside the tolerance and one outside. Beside it, show how V2 chooses a target by aim and visibility. Label these as explanations of two different implementations.

## 3. StreamToPrint

### Who did what

- My brother’s friend was the seller. He ran Facebook Live sales, with customers placing orders in the comments. My brother took on the project and handed development over to me.
- **I was the sole developer after the handoff.** My brother managed communications and looked for contracts. Use “I” for the engineering work and give him credit for the business side. Stanley clarified this after the interview.
- When I started in early 2025, I’d never built a native iOS app or a desktop app, and I’d never used Facebook’s API. Even getting a comment from a live sale onto a label felt ambitious.

### I could read the order, but who placed it?

- The first question was whether I could get the comments at all. I had to work out how Facebook represented live broadcasts and videos. For the sales we tested I could find the video and read its comments. The author’s name was missing. An order code and a quantity are only so useful if you don’t know whose name to print on the label.
- It took some digging to work out what needed to go through Meta App Review before the app could be used with the seller’s Page. The first round took about 20 days. We’d missed the request for access to the commenter’s profile, so we had to submit again. That took roughly another 20 days. These are the waits I remember for this project.
- The delay mattered because we needed another way to get a working system into the seller’s hands in the meantime.

### What happened during a real sale

- In the first version I wrote JavaScript to run when the stream page loaded. It read the comments and usernames from the rendered HTML. I tried collecting comments on a server using Playwright and headless Chromium. I also built a desktop app with Chromium embedded so it could collect comments locally and print over USB.
- It worked often enough to look promising. The HTML could change, pages sometimes failed to load and requests timed out. During live tests some comments slipped through. I couldn’t see what the headless browser had seen or reliably reconstruct where a comment had disappeared. There was no central place to inspect the logs.
- After several iterations we were close to giving up. The original brief allowed a desktop and a USB cable. In the warehouse, the seller needed to carry the handheld printer around while working. A printer tethered to a computer defeated the point of having a handheld printer.

### Starting over with a phone and a server

- I rebuilt the system around two needs. The seller had to walk around with the printer, and I had to be able to diagnose problems from somewhere else.
- I moved comment collection and as much of the processing as practical onto a server I controlled. I could see the logs and fix collection problems remotely. I built a native iPhone app to get the comments from my server, apply the seller’s printing rules and send labels over Bluetooth.
- The inexpensive printer had no documented API that I could use. I worked out the commands with help from GPT-6.3 Astra and GitHub projects that had already documented parts of the protocol. Give those projects credit when describing the integration.
- I also adapted a community GraphQL client that reproduced the page’s requests without running the whole page in Chromium. That reduced the delay before comments came in. I ran into rate limits and had to slow down collection. Once Meta approved the app, I could use the official Graph API. The system retained a switch between the two approaches.

### What I learnt from supporting it

- Close with what worked for the seller and how it changed my approach to logging and observability.
- **At least 13 Facebook Live sales** had used StreamToPrint by the time of this interview in December 2026. That’s a lower bound on sessions with this seller. There’s no count here of customers, orders or labels.
- The main lesson was observability. If a label doesn’t come out during a live sale, I need to work backwards. Did the comment reach my server? Did the phone receive it and recognise an order? Did the printer get the job? Those are the questions I want to be able to answer after the fact.
- I didn’t have the seller’s phone and printer in front of me. I had to learn how to use logs and native crash reports to investigate failures I couldn’t reproduce. Moving work onto the server gave me a place to investigate an incident and make fixes, while the phone handled the parts that needed to happen beside the printer.

### Terminology and evidence for the eventual article

- Keep Meta’s official **Graph API** distinct from the alternative **GraphQL** client. Meta’s [Video Comments reference](https://developers.facebook.com/docs/graph-api/reference/video/comments) covers video comments and mentions `pages_read_engagement`. Meta also describes [Business Asset User Profile Access](https://developers.facebook.com/docs/business-management-apis/business-asset-management/guides/asset-groups/) as a separate feature. [Mixpost’s App Review guide](https://docs.mixpost.app/services/social/facebook/app-review/) explains the connection to personal commenters’ names. These sources confirm the terminology. Stanley’s account is the source for the two submissions, their timing and the approval.
- The [existing portfolio article](../content/writeups/stream-to-print.md) identifies the printer as a Phomemo M110S and mentions SwiftUI, configurable regular expressions and label layouts, a web/API container, a collection worker, PostgreSQL and [webhook delivery](https://streamtoprint.ankvale.com/docs). The product source was unavailable in this workspace. Keep these details attributed to the existing account until they can be checked against the implementation.
- The portfolio article is dated December 2026. Keep the early 2025 start of development in the story so the length of the project and the redesign are clear.

### Visuals to consider after the interviews

- Stanley supplied two original iPhone screenshots, [Streams](../public/stream-to-print/streams.png) and [Printer](../public/stream-to-print/printer.png). Both are free of customer details. The Printer tab says **Phomemo M110**, shows 30 × 20 mm gap labels, preview, test printing and print filters. Keep the model named in the UI distinct from the old article’s M110S hardware attribution. No printer photo was supplied.
- A short diagram could follow one order from the Facebook video through the collection worker, API, phone and Bluetooth printer. Mark where the developer could investigate a missing label. Label any proposed logging points as suggestions unless the code confirms them.

## 4. AlwaysPCN

### How far could I get from Sengkang on park connectors?

- During my long garden leave between WorldQuant and my next job, I started cycling a lot. I’d pick a place and see how far I could get from Sengkang on Singapore’s Park Connector Network (PCN). I could get to Pasir Ris, Punggol, Yishun and even Kallang, mostly on paved paths with very little traffic.
- A friend suggested we cycle home from NUS together. That meant I had to cycle **to** NUS first. Following Google Maps, I managed to miss the park connector altogether and spent part of the ride on an uncomfortable stretch of pavement right beside the road.
- Apple Maps worked a little better for me. What I still wanted to know before setting off was how much of the ride would be on the network, where I’d have to put up with a less pleasant stretch and what the climbs would be like.

### The longer way home from Toa Payoh

- On another ride, a few of us were going to a friend’s place in Toa Payoh. Google Maps took us through a landed estate in Serangoon. We had a steep climb followed by a steep descent. The pavements were so narrow that we kept going out onto the road and back onto the pavement.
- On the way home we found a longer route along the park connectors. There were fewer traffic lights. It actually **felt faster**, and it was certainly more enjoyable. Keep that distinction. We don’t have timings for the two rides.
- That was the choice I wanted a map to help me make. How much farther would I be happy to cycle to avoid a stretch like that? Someone else might be perfectly comfortable on that road. Even for me, there’s a point where the detour gets too long.

### Turning a map into a route planner

- I looked at a few APIs and found a map on WordPress where cyclists had collected routes across Singapore. That gave me the lines on a map. I still needed to turn them into something I could ask for directions.
- Some of the points were practically on top of one another and represented the same place. I wanted to merge those so I’d have fewer vertices to work with and paths could actually meet at a junction.
- The idea was to make each stretch cost more or less depending on how happy I’d be to cycle there. A park connector could be worth going out of my way for. If the detour got silly, I could ease off the penalty on roads and see where the route changed.
- One of my favourite parts was watching that happen on the map as I moved the sliders. With the same start and end points I could try a few compromises and decide which ride I actually wanted to do.

### What I learnt about letting AI take the lead

- This was my first big experiment in letting AI handle almost all of the implementation. I wanted to see what it could do, so I deliberately spent very little time looking at the code.
- The hard parts were trusting it to try and getting it to understand what I wanted. I could see how easy it was to get stuck in a loop. If I assumed it couldn’t do something, I’d take over before giving it a chance. Then I’d never find out what it could have done on its own.

### Taking it out on the bike

- I did ride a route AlwaysPCN suggested. The map gave me a good idea of what to expect before setting off. Once I was on the bike, though, I found the web app awkward to use while cycling.
- That’s why I want to build a mobile app next. I haven’t said which route I tried.
- The current network is a snapshot. I want to look into data.gov.sg as another source, periodically check for updates and eventually make this planner part of a broader cycling product. These are ideas for future work.

### Source checks for the eventual article

- Credit [PCN and Cycling Paths Singapore](https://pcncyclingsingapore.wordpress.com/). The community site describes a static map that riders use to plan their own routes. Its title matches the [map bundled with AlwaysPCN](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/data/doc.kml#L3-L5). Stanley remembered downloading GeoJSON. The checked-in connector data is **KML**. The [road import](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/scripts/build-roads.mjs#L17-L81) produces **GeoJSON** from OpenStreetMap via Overpass. Leave the format of the original download open.
- The [network builder](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/scripts/build-network.mjs#L41-L129) rounds coordinates to five decimal places and reuses a node when the rounded pair already exists. Separately, [the graph merger](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/src/lib/cluster-graph.ts#L29-L262) can cluster nearby points using a quadtree to find neighbours. [Clustering starts off](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/src/hooks/use-advanced-settings.ts#L4-L7). The merger also creates links across gaps of up to 400 metres between the two datasets. A link inferred from proximity doesn’t establish that a crossing exists on the ground.
- The [routing code](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/src/lib/routing.ts#L170-L205) uses Dijkstra’s algorithm with a priority queue. Each segment adds its length multiplied by the weight for its type. At the [default weights](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/src/lib/routing.ts#L51-L78), five kilometres on a connector cost the same as one kilometre on a major road. Hills and traffic lights explain the motivation. The calculation doesn’t directly account for either.
- Changing any of the [seven sliders](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/src/components/panels/RouteWeightsEditor.tsx#L13-L28) [recalculates the route](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/src/hooks/use-route-engine.ts#L208-L264). The [reported network share](https://github.com/StanleyNeoh/alwayspcn/blob/b217b2001398106e8bfd7ea5f8b84e4ee5414726/alwayspcn/src/lib/routing.ts#L229-L247) counts park connectors, cycling paths and the **Future Network**. Make that clear when showing the percentage. Some paths may still be planned.

### Visuals to consider after the interviews

- Use the [existing comparison](../content/writeups/alwayspcn.md) between MacRitchie and Punggol as a separate planner demonstration. The [default settings](../public/alwayspcn/connectors.webp) show 17.8 km and 98.7% network share. With [all weights set to one](../public/alwayspcn/distance.webp) the result is 11.7 km and 3.9%. Neither screenshot shows the NUS or Toa Payoh ride.
- Point out the purple stretches near the start of the longer route and the grey dashed links in the shorter one. The map legend identifies these as planned paths and inferred connections respectively. Keep the legend visible so readers can see the limits of the route summary for themselves.
- A small diagram could show two paths between the same junctions. Keep both lengths fixed, vary the road penalty and show the point at which the cheaper route changes. Label this as an illustration so readers can distinguish it from the real map results.

## 5. SDL Mini Projects

Stanley picked three examples for the write-up. Use **Connect Four** for event handling, **ParticleBox** for mechanical sympathy and **Pong** for reinventing type lists and a variant. Tell the story of how an event crosses threads once, in Connect Four.

### Why I wanted to get closer to the hardware

- I’d always been curious about low-level programming in C++. When I worked in Python or JavaScript, I could get a lot done without thinking about which system calls I was making or what would change if I ran the same program on a different operating system. I wanted to understand more of what was going on underneath.
- At NUS, both **CS3210 Parallel Computing** and **CS3211 Parallel and Concurrent Programming** got me thinking about **mechanical sympathy**. You can come up with an algorithm that does less work on paper and still lose to a simpler one because you keep jumping around in memory. At the sizes you actually run, how well the data fits in the cache and how you access it can matter more than the difference in complexity.
- I wanted a C++ project big enough to run into those decisions myself. When I went looking for beginner projects, I kept coming across web servers, scripts and command-line tools. I’d tried building a [CHIP-8 emulator](../content/writeups/chip8.md) and enjoyed the course projects, but I wanted something I could put in front of my friends and let them try.
- SDL2 gave me a way to do that. Making little games was a lot more fun. Once I had an interface people could interact with, I also had to figure out how to organise a whole application. Who owned the window? What happened between someone clicking a column and the game changing on screen?

### How many copies of the UI was I ever going to need?

- I was used to looking at a file’s imports to see what it depended on. With C++ headers I found it easy to lose track of which parts of the program could reach a piece of shared state. Namespaces helped me organise the names. I still had to work out who was using what.
- Take the UI. I could wrap it in a class and pass a reference through several layers. That gave me the flexibility to have multiple instances, but when was I actually going to create a second UI in one of these games?
- I’d heard people call the singleton pattern an anti-pattern. For these little programs, having one shared instance of things like the UI or engine made my life easier. I didn’t run into much trouble with it. That was my experience at this scale.

### Connect Four and the order of events

- Every interaction might change some state. I wanted one place where I could see what came first and decide how to handle each event. To put different kinds of events in the same queue, I needed a common way to represent them.
- Think about the move that wins the game. First I need to put the last disc on the board. Then I need to highlight the four that won. A move tells me where one disc landed. The result tells me who won and which four cells to mark. I wanted to be able to send both down the same queue, in that order.

### ParticleBox and the cost of looking for neighbours

- The question I kept coming back to was what the computer actually had to do. In ParticleBox I could change how I stored the quadtree while keeping the same idea of dividing up the space. That gave me a way to explore the difference between the algorithm and the way I’d laid out the data in memory.

### How I ended up reinventing the wheel in Pong

- I was still figuring out what I needed for Pong, and I wanted some practice with C++ template metaprogramming. A chat message carries text. A ball update carries a position and a velocity. How could I represent either of those in one packet?
- I could picture a base event class with a different subclass for each kind of event. I wanted to avoid managing pointers and making a separate heap allocation for every event. I knew the possible types ahead of time, so I wanted to try compile-time polymorphism and store the event data directly in a union.
- I ended up writing my own type list and using it to build my own variant. **I only found out that `std::variant` existed after I’d implemented my own.** Keep that order of discovery. Part of the fun was working out what the abstraction needed to do as I built it.
- Once I had a list of the types a packet could hold, I thought, **why stop there?** If the compiler already knows the possible types, could it also use the type of each handler’s argument to work out which handler goes with which event?
- That was how I ended up down a rabbit hole of C++ templates and metaprogramming. I really enjoyed figuring it out. It’s also the kind of code you write once, come back to later and wonder what on earth you were doing. Keep that last thought in the story.

### Source checks for the eventual article

- Stanley confirmed that **both** [NUS courses](https://www.comp.nus.edu.sg/programmes/ug/focus/parallel/) influenced him. The [order book](https://github.com/StanleyNeoh/cpp-orderbook) was specifically a CS3211 assignment.
- Stanley confirmed he meant **mechanical sympathy**. Credit [Martin Thompson’s account](https://mechanical-sympathy.blogspot.com/2011/07/why-mechanical-sympathy.html) of Jackie Stewart’s racing analogy and use the cache example to explain it.
- The [top-level build file](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/CMakeLists.txt#L9-L40) requests **C++20**, SDL2 and Dear ImGui. The [portfolio entry](../content/writeups/sdl2-minis.md) currently lists C++17. Reconcile that when editing the site. The [socket wrapper](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/lib/common/platform_socket.hpp#L4-L58) is one example of where the Windows and Unix code paths differ.
- Keep the distinction between choosing to share one instance and enforcing that restriction in a class. ParticleBox keeps [the window and renderer in the UI namespace](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/6-particlebox/ui.hpp#L11-L18). Pong [defines one shared game object](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/pong/pong.cpp#L5-L25) and [declares it in the header](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/pong/pong.hpp#L212-L217). A header can expose a declaration without creating global state. These are choices about where the objects live.

#### Connect Four

- Follow one legal move in the [standalone game](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/3-connect4/main.cpp#L16-L25). The UI and engine run on separate threads. The object named [`Network`](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/3-connect4/lib/network.hpp#L52-L88) holds two circular buffers in the same process, one in each direction.
- The [mouse handler](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/3-connect4/lib/entity.hpp#L130-L147) knows the column the player picked. It sends a move with the row still set to `-1`. The [engine](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/3-connect4/lib/engine.hpp#L245-L278) works out where the disc lands and sends the row and column back. The [UI loop](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/3-connect4/lib/app.hpp#L51-L66) can keep drawing the falling disc while the engine [searches for a reply](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/3-connect4/lib/engine.hpp#L167-L231) using alpha–beta pruning.
- A win is a good way to explain the union. The [engine sends the move first](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/3-connect4/lib/engine.hpp#L245-L263), then [a game-end event](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/3-connect4/lib/engine.hpp#L299-L315) carrying the winner and four board positions. Both fit in `BotEvent`. The [board checks the tag](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/3-connect4/lib/entity.hpp#L90-L104) to decide whether to [add a disc or mark the four winning cells](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/3-connect4/lib/entity.hpp#L149-L163).

#### ParticleBox

- ParticleBox gives a concrete example of mechanical sympathy. Its [Use Arena checkbox](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/6-particlebox/main.cpp#L64-L106) switches between [a tree of separately allocated children](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/6-particlebox/quadtree.hpp#L96-L105) and [a tree with reusable pools of nodes and indices](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/6-particlebox/quadtree.hpp#L192-L249). Both divide space into quadrants. What changes is where the next node lives in memory. Avoid claiming a measured speedup from the source alone.
- In [OpenMP graph colouring mode](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/6-particlebox/particle_box.hpp#L97-L140) the code groups pairs so two collisions in the same batch never update the same particle. For example, A–B and C–D can run together. B–C has to wait because it shares a particle with each pair.

#### Pong

- The [type list](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/lib/metap/typelist.header.hpp#L6-L30) describes a sequence of types at compile time. The [operations on it](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/lib/metap/typelist.hpp#L10-L75) include taking the first type, filtering, checking membership and finding a matching operation. The list itself holds no messages.
- In the game, [`BodyList`](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/p2p/packet.hpp#L23-L52) lists the possible packet bodies. [`MetaP::Variant`](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/lib/metap/variant.hpp#L8-L62) builds a union of the first type and a nested union for the remaining types. A packet stores one body and keeps its type tag beside it. The same list helps [work out the body size and which types can be sent](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/p2p/packet.hpp#L54-L94).
- Compare a [chat message’s 128-character buffer](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/p2p/body/message.hpp#L8-L36) with the [four floats in a ball update](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/p2p/body/pong_ball.hpp#L8-L27). [Packet creation](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/p2p/packet.hpp#L43-L52) uses placement `new` to construct a body in storage already inside the packet. This explains the goal of avoiding an extra heap allocation per event. Other parts of the game can still allocate memory.
- The [callback templates](https://github.com/StanleyNeoh/sdl2-minis/blob/9bab805937c5e0c180a92761724a58f19aaff12a/9-p2p-pong/lib/metap/functions.hpp#L22-L102) infer argument types at compile time. The incoming tag is still checked at runtime. Keep this as context for the templates.
- For reference, compare the ideas with [Boost.Mp11 type lists](https://www.boost.org/doc/libs/latest/libs/mp11/doc/html/mp11.html) and the [C++ standard library’s variant](https://eel.is/c++draft/variant.general). Stanley’s packet carries its own tag. Avoid suggesting that the custom union implements every guarantee of `std::variant` or that these libraries were dependencies.

### Visuals to consider after the interviews

- Captured the [Connect Four win](../public/sdl2-minis/connect-four.png), [ParticleBox](../public/sdl2-minis/particlebox.png) and [Pong](../public/sdl2-minis/pong.png) directly from the SDL applications at revision `9bab805`. A temporary capture harness used SDL’s software renderer, sent local mouse events to Connect Four and opened Pong in single-player mode without network discovery. The screenshots show native frames and are separate from the web illustrations.
- Use the Connect Four screenshot with a winning line. A two-lane diagram can follow the chosen column to the engine and show the disc position and winning cells coming back in order.
- For the hardware example, use a real ParticleBox capture with **Use Arena** visible. Draw the same small quadtree twice, once with pointers to children and once with indices into the pool. The [existing portfolio illustration](../content/writeups/sdl2-minis.md) explains which particles might collide. It doesn’t show how the C++ application stores them.
- For Pong, put a real capture of the game and chat beside a small example showing the possible packet types and the one body held by a particular packet. Keep the diagram about the data structure.

## 6. CHIP-8 Emulator

### My first attempt at building a C++ application

- I saw a friend build a CHIP-8 emulator. It was a fairly standard beginner project, and I thought it would be good practice to try it myself.
- This was my first attempt at building an application in C++. I followed tutorials and guides as I worked through it.

### What I learnt from simulating a machine

- What stuck with me was getting to implement CHIP-8’s instruction set from scratch. I had to work out how the bytes in a program corresponded to an assembly instruction and then write the C++ that made that instruction do something.
- I had to lay out the machine’s memory myself. Where would the program go? Where would I keep the font? When an instruction told the machine to draw something, how would it know which bytes to read? That was what made simulating hardware interesting to me.
- I also learnt how system calls work.

### Guides and implementation details

- Credit the two resources Stanley listed in the [project README](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/README.md#L55-L57). Tobias V. I. Langhoff’s [Guide to making a CHIP-8 emulator](https://tobiasvl.github.io/blog/write-a-chip-8-emulator/) walks through the machine and its instructions. [Sol’s Graphics Tutorial](https://solhsa.com/gp2/) covers SDL and drawing pixels.
- The [emulator](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/main.cpp#L15-L22) loads a ROM and opens a 64 × 32 display. [Enter pauses or resumes execution and Space steps one instruction](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/ui/ui.hpp#L135-L168). Each [step](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/chip8/chip8.cpp#L31-L50) reads two bytes, decodes them, advances the program counter by two and executes the instruction.
- The emulator and the [command-line disassembler](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/decompile.cpp#L4-L12) share [the instruction parser](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/instructions/parser.hpp#L44-L78). One runs the instructions. The other [prints their addresses, names and arguments](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/instructions/parser.hpp#L100-L113). This gives a concrete way to connect the C++ implementation to something visible on screen.
- A possible connection to the SDL interview is how C++ represents different kinds of work. For a draw instruction, the parser creates a `DisplayInst` with `std::make_unique` and the emulator calls its [virtual `execute` method](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/instructions/instructions.hpp#L15-L24). In Pong, Stanley explored storing different event types directly in a union. This comparison comes from the code. Leave open whether one design inspired the other.

### Memory layout and calls

- For a memory diagram, show the [4,096 bytes of RAM](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/chip8/chip8.hpp#L10-L27) with [80 bytes of font data starting at `0x050` and the ROM starting at `0x200`](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/chip8/chip8.cpp#L9-L37). The C++ class stores the registers, timers and return stack separately. Show how the index register `I` points into RAM.
- Keep system calls distinct from [CHIP-8 subroutine calls](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/instructions/instructions.cpp#L25-L40). `CALL` saves the return address on the stack and `RET` restores it. Langhoff’s [guide to the original `0NNN` instruction](https://tobiasvl.github.io/blog/write-a-chip-8-emulator/#0nnn-execute-machine-language-routine) describes calling native machine code. The [parser](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/instructions/parser.hpp#L54-L90) has no general `0NNN` handler. Avoid attributing a system-call implementation to the emulator.

### Following an instruction from memory to the screen

- The [repository screenshot](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/blob/chip8.png) shows the IBM logo in the emulator window. The [bundled ROM](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/tests/2-ibm-logo.ch8) matches the [August 2024 build in Timendus’s test suite](https://github.com/Timendus/chip8-test-suite/blob/e59dad0079e8a72c8503ccc56189cf54a194a5e6/bin/2-ibm-logo.ch8) byte for byte. [Timendus credits an unknown original author](https://github.com/Timendus/chip8-test-suite#ibm-logo). Use this as an example from the repository. The interview didn’t establish which ROM Stanley ran first.
- The ROM starts at [`0x200`](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/chip8/chip8.hpp#L10-L27). Its first four instructions clear the screen, set `I` to `0x22A` and set `V0` and `V1` to 12 and 8. The fifth instruction, `D01F` at `0x208`, draws the first strip of the logo at (12, 8). The final hex digit `F` means 15 rows. These values were checked against the bundled ROM bytes.
- The [drawing code](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/instructions/instructions.cpp#L168-L188) toggles pixels using XOR and sets `VF` when a lit pixel is turned off. The [existing portfolio illustration](../content/writeups/chip8.md) draws a C twice to show that effect. Keep the illustration distinct from the real ROM, which draws the logo in successive strips.
- The original screenshot is only 207 × 133 pixels. Keep it at a modest size or capture the actual app again after the interviews. Link the two bytes `D0 1F` at `0x208` to the [assembly mnemonic `DRW`](https://github.com/StanleyNeoh/chip8/blob/181f9ea6fb6887c63b46deb303d9a08a47b60352/src/lib/instructions/types.hpp#L30-L32), the sprite bytes at `0x22A` and the first strip of the logo. This gives the memory diagram a concrete purpose.

## 7. DFT String

### The question that came out of Cu-Dna

- This started with [Cu-Dna](../content/writeups/cu-dna.md), a parallel programming assignment where I used CUDA to parallelise wildcard string matching. I could get the GPU to do lots of comparisons at once, but the best approach I knew at the time could still take quadratic work.
- I started wondering whether I actually had to do that many comparisons in the first place. I went looking for a faster algorithm and found out you could turn a string matching problem into polynomial multiplication.

### When did we actually do the matching?

- With the straightforward approach, I could point to the exact line where I was comparing two characters. With the FFT, I’d be looking at these numbers, multiplying them and transforming them back, and at no point did it look like I was doing any string matching. Then suddenly I had all the matches at once. That was the part that felt like magic to me.
- That’s why I wanted to make the explanation interactive. How do you get from multiplying a bunch of numbers to knowing exactly where a string appears? I wanted people to be able to try it for themselves and see the connection.

### What connects the two projects

- The [sequential baseline](https://github.com/StanleyNeoh/cu-dna/blob/ebd693ba55f6c89ff38699f9387bdb1f75c38894/impl/seq_naive.cu#L5-L23) and [basic CUDA kernel](https://github.com/StanleyNeoh/cu-dna/blob/ebd693ba55f6c89ff38699f9387bdb1f75c38894/impl/par_naive.cu#L55-L94) both check successive alignments. The kernel assigns a thread to each pair of strings. For one pair, a text of length `n` and pattern of length `m` can require up to `m(n − m + 1)` character comparisons. That can be quadratic, for example when the pattern is half as long as the text. Keep “best” tied to what Stanley knew at the time.
- The original assignment inspired a separate visual explanation. Cu-Dna treats `N` on either side as a wildcard and the basic kernel records a quality score for the first match per pair. The [website matcher](../src/components/writeups/dft/search.ts) treats `?` in the pattern as a wildcard and reports every matching offset, including overlaps. Keep the CUDA benchmark with Cu-Dna. There was no reported timing comparison between CUDA and the FFT.

### The idea to make visible

- A reader can start by sliding a pattern across a string. The [interactive write-up](../content/writeups/dft-string.md) gives each alignment a mismatch score. A matching letter contributes zero, a wildcard contributes zero and a mismatch contributes a positive number. The question is how to get all the scores together.
- The key step is reversing the text. When two polynomials are multiplied, terms whose exponents add up to the same number land in one coefficient. Reversing the text makes the character pairs in one alignment land together. Expanding the score gives two polynomial products and a constant shared by every alignment.
- The discrete Fourier transform (DFT) gives the values of a polynomial at a set of points. Multiply corresponding values, then use the inverse transform to recover the coefficients. The fast Fourier transform (FFT) computes those transforms efficiently. With `N` padded to the next power of two large enough for `n + m − 1` coefficients, the search takes `O(N log N)` time.

### A visual example to keep

- The [linked diagrams](../src/components/writeups/dft/lab.tsx) share the text, pattern and selected offset. Search for `A?A` in `ABRACADABRA`. The matches `ACA` and `ADA` share the A at position 5, counting from zero.
- Use the first match to show why reversing the text works. Pattern positions 0, 1 and 2 line up with text positions 3, 4 and 5. Reverse the text and those positions become 7, 6 and 5. Now `0 + 7 = 1 + 6 = 2 + 5 = 7`. All three pairs contribute to coefficient 7 in each product. The second match maps to coefficient 5. Both scores are zero.
- Pull back from that one alignment to the [plot of all nine scores](../src/components/writeups/dft/search-demo.tsx). The [calculation table](../src/components/writeups/dft/trace-table.tsx) shows how each offset uses a different coefficient from the same two products. The last scan just picks out the zeros. That’s the explanation for the feeling that every match appeared at once.
- Change the middle `?` to `C`. The first match stays. The score for `ADA` rises from 0 to 4. This gives readers a way to predict what will happen, change one character and check the result for themselves.
- The [butterfly explorer](../src/components/writeups/dft/butterfly-explorer.tsx) lets a reader follow an input through four FFT stages for the 16-point example. The [calculation tests](../tests/dft.spec.ts) compare the results against direct matching and check intermediate transform values. The sample scores were also checked against the running matcher.

## 8. C++ Order Book

### How can two orders miss each other?

- Li Junyi and I worked on this together for CS3211 at NUS. It was a pair assignment, and we discussed the design and pair programmed through the whole thing.
- We had to build a C++ order book that could match orders concurrently. We used a linked list for each side of the book. I found the coordination between the two sides much more interesting than implementing the lists themselves.
- Say I submit a limit buy. First I go through the resting sells, starting with the cheapest, and take what I can at or below my limit. If I still have some quantity left, I have to go over to the buy side and put the remainder there. A sell does the same thing in the other direction.
- The interesting moment is **after I’ve finished looking at the sells but before I’ve added my buy**. What happens if a sell comes in right then? It can look through the buys, miss mine entirely and join the sell list. I’ve already finished looking at that list. We can end up with two orders sitting in the book that should have traded with each other.
- Each list can be perfectly safe to use on its own and we can still get the wrong answer. I had to think about which parts of a whole order needed to happen together and where we could still let threads make progress independently.

### How much concurrency could we keep?

- If the buy goes first, one way to make this work is to let it finish matching and post any remainder before the sell starts looking. That also means a sell can end up waiting for a buy it could never have matched.
- An idea we explored was to keep track of the orders still being processed at the entrance to the book. Could we look at their limit prices and make an incoming order wait only if it might match one of them?
- For example, take an empty book with a pending buy for one unit at 100. A sell at 100 could trade with it. A sell at 101 couldn’t. That one-unit difference in price makes it easy to see why we were interested in letting some buys and sells overlap.

### What the public implementation does

- The [CS3211 Assignment 1 report](https://github.com/StanleyNeoh/cpp-orderbook/blob/c9dab9214376c284552d9002ab5253f31f86cfbb/docs/writeup.pdf) credits Li Junyi and Stanley Neoh. It describes the missed match in section 1.3 and the concurrency they achieved in section 3. Stanley confirmed that they discussed and pair programmed the entire assignment together. Use “we” for the design and implementation and “I” for personal reflections.
- Each [client connection has its own thread](https://github.com/StanleyNeoh/cpp-orderbook/blob/c9dab9214376c284552d9002ab5253f31f86cfbb/engine.cpp#L311-L332). A [shared lookup table](https://github.com/StanleyNeoh/cpp-orderbook/blob/c9dab9214376c284552d9002ab5253f31f86cfbb/engine.cpp#L276-L308) routes orders to a separate book per instrument. Different instruments can progress independently. Within an instrument, resting buys are sorted highest price first and sells lowest first. Earlier timestamps win ties.
- The [three-state lock](https://github.com/StanleyNeoh/cpp-orderbook/blob/c9dab9214376c284552d9002ab5253f31f86cfbb/engine.cpp#L39-L81) admits a group of buys or a group of sells for one instrument. It counts active operations in the group. When the last leaves, the book goes idle and wakes waiting threads. It doesn’t force a buy and a sell to alternate or guarantee arrival order. **The public code checks the side at this gate.** It uses prices when matching orders and placing remainders. Keep the idea of checking pending prices at the gate separate from this implementation.
- Follow a [buy](https://github.com/StanleyNeoh/cpp-orderbook/blob/c9dab9214376c284552d9002ab5253f31f86cfbb/engine.cpp#L83-L158) and a [sell](https://github.com/StanleyNeoh/cpp-orderbook/blob/c9dab9214376c284552d9002ab5253f31f86cfbb/engine.cpp#L160-L231). Two buys take turns matching against the best resting sells. While the first buy inserts its remainder, the second can start matching. During insertion, a thread locks the next node before releasing the previous one. Threads working on different parts of the list can overlap.
- The [cancellation code](https://github.com/StanleyNeoh/cpp-orderbook/blob/c9dab9214376c284552d9002ab5253f31f86cfbb/engine.cpp#L233-L274) also uses the gate. A buy cancellation joins the sell group and can traverse the bids while a new sell works at the head. This keeps the cancellation from racing ahead of a buy that hasn’t posted its remainder yet.
- The report describes testing with ThreadSanitizer, [randomised multi-client inputs](https://github.com/StanleyNeoh/cpp-orderbook/blob/c9dab9214376c284552d9002ab5253f31f86cfbb/scripts/generate.py#L14-L49) and the course grader. The [grader guide](https://github.com/StanleyNeoh/cpp-orderbook/blob/c9dab9214376c284552d9002ab5253f31f86cfbb/docs/grader_README.md#L44-L71) gives an example of the exact error this story is about, adding a buy when a matching sell already exists. Treat this as an illustration of the race the design prevents.

### Visuals to consider after the interviews

- The [existing fill example](../content/writeups/cpp-orderbook.md) explains partial fills. For the concurrency story, start with an empty book and show two timelines. Pause the buy between checking the offers and posting its remainder. Let the sell check the bids. The reader can now see why both searches found nothing.
- Replay the same orders with the implemented gate. The sell waits until the buy is visible, then the two trade. Change the sell limit from 100 to 101 to show where the proposed price check could allow overlap. Label the hypothetical and implemented behaviour clearly.

## 9. Cu-Dna

### What I remember about the assignment

- Stanley identified this as a shared assignment for **CS3211** at NUS. Use “we” for the work. No teammate was named for this project.
- I thought parallelising wildcard string matching would be fairly straightforward. We started with the direct approach I described in the DFT interview. We could give the GPU lots of independent pairs of strings to check.
- What I remember spending time on was getting the data onto the GPU. If we packed the strings together and moved them across in a batch, we could save a surprising amount of time without changing the matching algorithm. We tried several ways of moving the same data.
- I don’t remember all the details now. Use our report and recorded results for the technical account. I may add more personal recollections later.

### What the report and source establish

- The [assignment report and figures](https://github.com/StanleyNeoh/cu-dna/tree/ebd693ba55f6c89ff38699f9387bdb1f75c38894/docs) describe one GPU thread per pair. A thread can stop at the first match. The [basic implementation](https://github.com/StanleyNeoh/cu-dna/blob/ebd693ba55f6c89ff38699f9387bdb1f75c38894/impl/par_naive.cu#L55-L94) allows a wildcard on either side. [DFT String](../content/writeups/dft-string.md) visualises all matches of a single pattern.
- The [batched version](https://github.com/StanleyNeoh/cu-dna/blob/ebd693ba55f6c89ff38699f9387bdb1f75c38894/impl/par_naive.cu#L96-L139) concatenates strings and keeps offsets so their boundaries can be recovered. “One copy” refers to a bulk copy per buffer, since there are several buffers. The [many-copy variant](https://github.com/StanleyNeoh/cu-dna/blob/ebd693ba55f6c89ff38699f9387bdb1f75c38894/impl/par_naive_many_calls.cu#L86-L145) copies separate pieces into allocated memory. The team also compared asynchronous copies and managed memory. The timings don’t isolate transfer time or prove overlap.
- [Recorded results](https://github.com/StanleyNeoh/cu-dna/blob/ebd693ba55f6c89ff38699f9387bdb1f75c38894/docs/results.csv) on the A100 partition compare three-run average runtimes in seconds. In `seql_tiny`, many synchronous copies took 4.33217 s and batched synchronous copies took 0.698648 s, about 6.2× as fast. In `seql_big`, those figures were 110.29333 s and 112.16767 s respectively. Batching didn’t win every time. Exclude timeouts.
- The [old write-up](../content/writeups/cu-dna.md) called 13× the largest speedup over the sequential version. The recorded `small` case gives about 12.7× on the H100 partition and 17.4× on the A100 partition. The supplied benchmark is a separate program from the team’s sequential version. Use a named workload and explicit comparison in the article.

### Visuals to consider

- Show the same short example strings as separate copies and as one packed buffer with offsets. Pair this with a labelled comparison of the measured runtimes. Keep the toy matcher clearly separate from the benchmark.
