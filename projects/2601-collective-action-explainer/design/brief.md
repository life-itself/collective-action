# Design brief: collectiveaction.fyi home page and site frame

Status: draft v2 (after art-director critique), 2026-12-04 (Claude, for Rufus). Bead: moloch-3sz. Process: `designing-look-and-feel` skill (brief → mood board → directions → full page → build).

## Rufus's words (2026-12-04)

"we need to work on design. why so much horizontal space. i would have navbar right aligned. overall get the main page right in claude artifact ... really use my design skill to work through this to get a good design for the site. this stuff matters. you can draw on other design we've done - you could copy wisdom and ai but not sure that is right vibe."

## Goal

A home page that a frustrated reader arriving from a social link gets in one screen: *it's a trap, not stupidity, and traps can be escaped*. It also works as the front door to the climate, AI race and arms race pages, the course and the wiki. Then carry the same look through the site frame (navbar, footer) and the issue pages.

## Feel (stage 0, to confirm)

**Plain about the trap, steady about the way out.**

In pictures: one big picture and plain words, like a newspaper front page, not a pamphlet.

- Plain: says the hard thing flatly, like a good newspaper graphic, not a campaign. No doom, no hype.
- Grave but not grim: the Earthrise photo sets the scale (one planet, everyone on it); the page doesn't shout over it.
- Two colours with jobs: warm red is the trap, cool blue is the way out. Nothing else is coloured.
- A little wry: the lowercase deadpan aside ("it has a name. and people have escaped it before.") stays.

**Not:** a campaign site (many calls to action, urgency), a doom site, a docs wiki (sidebar left, contents right), a startup landing page (card triads, gradients, tracked-caps eyebrows), parchment-and-serif "wisdom" (the Wisdom and AI register).

## Who it's for and what each needs

| Reader | Arrives | Needs |
|---|---|---|
| Frustrated about climate or AI, not a specialist | Phone, from X/Bluesky/Substack | The paradox in the first screen; short sections; the whole argument in five lines |
| Curious reader on a laptop | Desktop, 1280–1600 wide | A page that uses the screen: a layout with structure, not a thin strip in a sea of grey |
| Learner coming back | Either | Clear way to the course, the issue pages and the wiki |
| Anyone seeing the link shared | A social feed | A share card (og image) that carries the idea as a thumbnail |

## Fixed

- Earthrise photo (hero and logo), the fonts Archivo, Source Serif 4, IBM Plex Mono. (Colours were fixed; reopened by Rufus 2026-12-04, see below.)
- The copy (this is a design job, not a rewrite).
- Flowershow: `layout: plain` pages with raw HTML in `<div class="xp">`, no scripts in `.md`, CSS in `custom.css`. The navbar and footer are Flowershow's, styled from CSS and `config.json`.
- No site sidebar plus page TOC on these pages.

## What's wrong now (measured at 1440 × 900, live site)

- **Empty margins.** The reading text is a 704px column starting at x = 368, so 368px of blank paper sits either side (about half the screen) for most of the page. The column is a good measure (about 65 characters): the fix is to give the other half a job, not to widen the text.
- **It already has the tics we want to avoid.** Three "READ →" cards in tracked capitals; the 4 / 200 / 10,000 / 8 bn row set small and timid; the "Built with Flowershow" badge over the content.
- **Navbar links not right-aligned.** The links container ends at x = 819, so the links sit in the middle of the bar, with a gap before search and the icons at the far right. The CSS sets `justify-content: flex-end` on a container that doesn't grow.
- **No structure across the width.** Centred column + full-width bands + card grids give three different widths with no grid tying them together.
- **Hero.** The Earthrise hero is strong; the five-line summary box under it sits on black in a white card, which reads as a pasted-in widget.

## Done-check

1. Rufus approves a home page design in the artifact.
2. It is live on collectiveaction.fyi, checked at 1440 and 390 wide: one grid width that the bands, text and cards all share; at 1440 no section is a lone column in blank paper; at 390 the headline and the paradox show without scrolling and nothing overflows.
3. The navbar links are right-aligned, next to search.
4. The issue pages (climate, AI race, arms race) use the same frame and grid where it applies.

## Open questions (with my defaults)

- Feel phrase: "plain about the trap, steady about the way out". Default: use it unless Rufus has a better one.
- Wisdom and AI as a model: take its use of the width, leave its look (caps serif, cream).

## Rufus's reaction to the mood board (2026-12-04)

Decisions, in his words where they matter:

- Agrees with the board analysis overall ("generally I agree with your analysis of the mood board").
- **Evolution of Trust: out.** "intentionally very playful and kind of a bit almost childlike". Not the style.
- **Whole Earth Catalog and Gerd Arntz: in.** "these have real energy to them". Whole Earth: "I even really like the font... it's just beautiful", though it looks "like a typewriter... something's a bit off", and he's unsure whether to copy it.
- **sshhole: take the two halves, not the black terminal look.** AI 2027 "also has kind of the two halves".
- **Colours must change.** "the blue is horrible... the blue doesn't work". The red: "I kind of like the red... very strong, very almost like blood. It's maybe a bit intense." Think of a site style the way sshhole had yellow on black.

So the fixed list loses the warm/cool hex values: colour is now open. Fonts and Earthrise stay.

## Rufus's pick and round-2 notes (2026-12-04)

- **Direction B, Arntz.** "like the landing page." Likes the Arntz hero h1 font. "i really like men as numbers."
- Did not like A's black cover.
- **Mark:** drop the Earthrise image as favicon and navbar logo; "maybe use the arntz man somehow"; try a few logo icon options. Earthrise can go elsewhere, "e.g. on course landing page".
- **Fix:** "that's the trap" needs space from the line above.
- **Fonts:** "we need a better font for navbar and wordmark". Body: "I wonder if we try plex serif or something or just a main font that has a bit more quality or character (do we go for serif or sans ... maybe try a few options there)".
- Then roll out.

Mockup with switchers for body font, nav font and mark: `home/index.html`.
