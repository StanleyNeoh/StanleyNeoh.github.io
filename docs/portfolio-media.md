# Portfolio media

## Experience and education

The [organisation logos](../public/organizations/) are local copies of the organisations’ site icons. The Citadel Securities icon came from the Google favicon cache. NUS Computing publishes the university crest. The names appear beside the images, so the images use empty alt text.

| Organisation | Source |
| --- | --- |
| [Citadel Securities](../public/organizations/citadel-securities.png) | [citadel-securities.png](https://www.google.com/s2/favicons?domain=www.citadelsecurities.com&sz=128) |
| [WorldQuant](../public/organizations/worldquant.png) | [worldquant.png](https://www.worldquant.com/wp-content/themes/worldquant/dist/assets/fav/apple-icon-180x180.png) |
| [TikTok](../public/organizations/tiktok.png) | [tiktok.png](https://lf16-tiktok-common.ttwstatic.com/obj/tiktok-web-common-sg/mtact/static/images/logo_144c91a.png) |
| [SemiAnalysis](../public/organizations/semianalysis.png) | [semianalysis.png](https://semianalysis.com/wp-content/uploads/2024/11/cropped-Logo2-02-1.png) |
| [GIC](../public/organizations/gic.png) | [gic.png](https://www.gic.com.sg/content/themes/gic_2021/assets/favicons/apple-touch-icon.png) |
| [Koru Partners](../public/organizations/koru-partners.png) | [koru-partners.png](https://www.korupartners.com/apple-touch-icon.png) |
| [National University of Singapore](../public/organizations/nus.png) | [nus.png](https://www.comp.nus.edu.sg/wp-content/uploads/2023/09/cropped-favicon-192x192.png) |
| [University of Waterloo](../public/organizations/waterloo.svg) | [waterloo.svg](https://uwaterloo.ca/profiles/uw_base_profile/themes/uw_fdsu_theme_resp/icon.svg) |

## AlwaysPCN

The [comparison](../src/components/demos/alwayspcn.tsx) uses two captures from the [live planner](https://alwayspcn.ankvale.com/) on 1 January 2027. Select **Cycling** and enter `1.343400,103.824700` and `1.404200,103.902100`. These are the MacRitchie and Punggol pins from the earlier example. The times are the planner’s estimates. The two rides in the interview used other routes.

| First suggestion | Distance | PCN | Walk the bike | Estimate |
| --- | ---: | ---: | ---: | ---: |
| [Default weights](../public/alwayspcn/connectors.webp) | 16.7 km | 58% | 934 m | 75 min |
| [All six weights at 1.00×](../public/alwayspcn/distance.webp) | 15.1 km | 31% | 7.8 km | 127 min |

When refreshing these captures, keep the legend and map credits visible. Check the [article](../content/writeups/alwayspcn.md), captions and [tests](../tests/project-demos.spec.ts) against the new results. The phone views of [road penalties and navigation](https://github.com/StanleyNeoh/alwayspcn/tree/1845e78b95f766c98e6642733fdf229c725cb33b/docs/screenshots) are from the project guide. Navigation shows a simulated location near Gardens by the Bay.

Maps © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [OpenMapTiles](https://openmaptiles.org/) and [OpenFreeMap](https://openfreemap.org/). Government layers contain data from [data.gov.sg](https://data.gov.sg/) under the [Singapore Open Data Licence](https://data.gov.sg/open-data-licence).

## Drawbridge

The [desktop screenshots](../public/drawbridge/) come from the [Drawbridge guides](https://drawbridge.ankvale.com/guides/). They show v1.0.2 on Linux. Passage and Region use a fresh copy of the sample PDF. Chat, Notes and Map use the **Forest ecology** sample. **Mycorrhizae** contains a saved answer. A new question with **Local mock** gives a simulated reply. The Git view shows two local example commits. The [reading tree](../src/components/writeups/figures/forest.tsx) uses a separate hypothetical question about attention.

## Kinetic Overcharge

The [gameplay selector](../src/components/demos/gameplay.tsx) uses the [game’s own recordings](https://github.com/StanleyNeoh/kinetic-overcharge/tree/5b5f0e84169f42aea1ae3a4e0f13901477a108df/v2/concepts/landing), with the 960 × 540 mobile MP4s, original WebP posters and English WebVTT tracks. [Flight](../public/kinetic-overcharge/flight.mp4) follows Cobalt Run through Freefall. [Battle](../public/kinetic-overcharge/battle.mp4) shows King of the Hill with bots in Neon District. Both use [scripted input in the running V2 game](https://github.com/StanleyNeoh/kinetic-overcharge/blob/5b5f0e84169f42aea1ae3a4e0f13901477a108df/v2/docs/landing.md#record-the-game).

The [article](../content/writeups/kinetic-overcharge.md) and [field kit](../src/app/writeups/kinetic-overcharge/field-kit/collections.ts) share [Night Shift and the pilot design passes](../src/components/writeups/kinetic/frames.ts). The public files are WebP copies at up to 1,500 pixels wide. The V1 glide and the ten arena previews reuse the assets already in the portfolio.

| Subject | Origin |
| --- | --- |
| V1 | [Field kit captures](https://github.com/StanleyNeoh/kinetic-overcharge/tree/v2.2.2/v1/docs/v1.0/field-kit/captures) of the glide, rocket launcher, beacon scope, coin reload and underpass |
| V2 practice | [Free World](https://github.com/StanleyNeoh/kinetic-overcharge/tree/v2.2.2/v2/docs/studies/pilot-hitboxes) and local gameplay checks for the grapple, incoming missile and proximity mine |
| Pilots | [Round 1](https://github.com/StanleyNeoh/kinetic-overcharge/tree/v2.2.2/v2/concepts/round-1/characters), [round 2](https://github.com/StanleyNeoh/kinetic-overcharge/tree/v2.2.2/v2/concepts/round-2/characters) and [pose and team studies](https://github.com/StanleyNeoh/kinetic-overcharge/tree/v2.2.2/v2/docs/studies/pilots) |
| Equipment | The first-person aim drawing in round 2 and [model renders](https://github.com/StanleyNeoh/kinetic-overcharge/tree/v2.2.2/v2/docs/studies/equipment) of the launcher, grapple and wings |
| Arena atlas | [Early world studies](https://github.com/StanleyNeoh/kinetic-overcharge/tree/v2.2.2/v2/concepts/round-0/worlds), [arena paintings](https://github.com/StanleyNeoh/kinetic-overcharge/tree/v2.2.2/v2/concepts/round-2/maps), [menu previews](https://github.com/StanleyNeoh/kinetic-overcharge/tree/v2.2.2/v2/game/previews) and game captures from each arena’s first time trial |

The flight images came from scripted offline runs of the local V2 game at `fb245b1` in Godot 4.8, at 1280 × 720 and 60 physics ticks per second. The original game rendered the scene and HUD. The Night Shift sequence shows 0.30, 1.47, 1.80 and 2.50 seconds of one run. The numbers in its captions are readings from those frames.
