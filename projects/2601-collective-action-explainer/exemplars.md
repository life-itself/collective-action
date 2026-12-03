# One-page explainer exemplars for a collective action problems page

> [!note] Superseded in part (Rufus, 2026-11-30)
> Rufus does not want a "do something in 20 seconds" interaction, a 2-minute length target, animated explorables (Nicky Case) or data-viz sites (Show Your Stripes) as the model. Read patterns 4 and the length remarks below in that light. The model is sshhole.com as a concept landing page; see [brief.md](brief.md).

Verification note: every URL below returned HTTP 200 on 2026-11-30. sshhole.com, heartbleed.com, spectreattack.com, ncase.me/polygons, worrydream.com and climateclock.world were read via fetch. The JS-heavy pages (ncase.me/trust, showyourstripes.info, pudding.cool, crowds) did not render in the fetcher, so my notes on them come from prior knowledge and are marked (from memory). Dead or blocked URLs dropped: log4shell.com (525), ncase.me/loop (404), 2degreesup.com, thecommons.fyi, NYT/Guardian/WaPo (blocked or dead from here).

## 1. sshhole.com (the exemplar)

- **Hook:** a pun name and domain ("*sshole": the asterisk is the locked-password marker in Unix, and the name is mildly rude), then the whole problem in two plain sentences: on one kind of Linux, accounts that should never take a password accept any password over 256 characters. A deadpan "yes. i know. yes." follows. The stakes and the oddness land before any scrolling.
- **Structure:** hook, then a numbered timeline from 1980 to 2026 that serves as both table of contents and narrative (each step is a small "and then this happened" that builds the bug), then "how I ran into it", then a six-panel comic TL;DR, then are-you-affected and fix steps.
- **Tone:** lowercase, wry, conversational, with dramatic asides. It treats a technical story as a detective story.
- **Length:** long, but made of many short sections, so it works as a scan. It is longer than our 2-minute target, which means the design must be tighter.
- **Visuals:** "receipts" (screenshots of old commits and mailing-list posts, each linked to source), a six-panel SVG comic, and an interactive "try it" widget (presets plus a slider) that lets the reader see the bug themselves.
- **CTAs:** concrete and few: update, a workaround if you cannot, how to check for compromise. A recruiting link sits at the bottom.
- **On page vs linked away:** the story and the fix are on the page. Primary sources (specs, commits, bug trackers, the author's site, the repo) are all linked away as receipts, not summarised.
- **Name and domain:** the name is the page. It is memorable, sayable and shareable, and it makes the link itself a joke worth clicking.
- **Lessons for us:** a named thing with a pun-level domain, a two-sentence paradox up top, a story told as a chain of "each step sensible, outcome absurd" (this is exactly the collective action shape), one hands-on widget, a comic TL;DR, receipts for credibility.

## 2. Exemplars (rated 1-5 for relevance to the collective action brief)

1. **https://ncase.me/trust/ - The Evolution of Trust (Nicky Case) - 5.** A game-theory explorable on why cooperation collapses or survives (iterated prisoner's dilemma). Technique: you play the dilemma in the first 20 seconds, then rules and strategies are layered in one idea per screen, ending with takeaways about what makes cooperation work (repeat interaction, low-cost mistakes, rewards for cooperation). Directly the same subject. (from memory; page is JS-rendered)
2. **https://ncase.me/polygons/ - Parable of the Polygons - 5.** Mild individual preferences produce a segregated whole. Technique (read): it opens with a one-line paradox claim, makes you drag one shape before explaining anything, escalates with a slider, and closes with three takeaways. The "harmless individual choices, harmful aggregate" shape is the same as ours.
3. **https://spectreattack.com and https://meltdownattack.com - Meltdown/Spectre - 3.** Named-bug site with a logo, a one-sentence stakes line, and a ~20-question FAQ. Technique: a branded logo plus a plain-English opening sentence, then an FAQ so readers can jump to their own question. Too long and technical for 2 minutes, but the logo-and-name packaging is the template for sharing.
4. **https://heartbleed.com - The Heartbleed Bug - 3.** The original named-bug site: logo, short intro, "what leaks / how to stop it", then a ~40-question FAQ in question headings. Technique: question-form headings that match what the reader is already asking. Borrow the headings, not the length (~2,500 words).
5. **https://showyourstripes.info - Warming stripes (Ed Hawkins) - 4.** A climate page with essentially one image: a barcode of blue-to-red stripes you can pick for your country and download. Technique: one abstract visual that needs no explanation, personalised to the viewer and built to be posted. A model for a single shareable graphic. (from memory; the fetcher saw only the hashtag)
6. **https://ncase.me/crowds/ - The Wisdom and Madness of Crowds (Nicky Case) - 4.** An explorable on how individual choices combine into collective outcomes (why crowds sometimes get it right and sometimes spiral). Technique: small playable simulations with a plain conclusion after each. Relevant to coordination failures. (from memory)
7. **https://climateclock.world - Climate Clock - 3.** A live countdown ("we have N years") as the page's hook. Technique: a single ticking number that makes abstract urgency concrete. Note the page itself is a typical campaign homepage: several CTAs (learn, amplify, toolbox, newsletter, donate) dilute the number. Borrow the number, not the layout.
8. **https://slatestarcodex.com/2014/07/30/meditations-on-moloch/ - Meditations on Moloch (Scott Alexander) - 4 for ideas, 1 for format.** The classic literary treatment of multipolar traps: every actor does the locally sensible thing and the whole loses. Technique: a personified villain ("Moloch") as the name for the collective action trap. Format is a very long essay, so borrow the personification, not the structure.
9. **https://pudding.cool/2018/08/pockets/ - Women's Pockets (The Pudding) - 2.** A data essay with a strong single claim, and scroll-driven visual evidence in place of paragraphs. Technique: scrollytelling where each scroll step reveals one chart or object. Not on topic, but the benchmark for mobile scrolling craft. Pudding's homepage (https://pudding.cool) is a good source of further models.
10. **https://worrydream.com/ClimateChange/ - What can a technologist do about climate change (Bret Victor) - 2.** A very long essay (about 400 links) with a personal, candid opening. Technique: a confessional hook that admits an earlier mistake. Mostly a negative example for length, but a good model for honest tone on climate.
11. **https://explorabl.es - Explorable Explanations hub - 3.** A directory of interactive explainers across topics. Technique: a source for patterns (play first, explain second). Use it to find more examples, not as a model page.

(Fewer than 12 were verified as strong fits. Climate-specific one-pagers on collective action are scarce, which is itself the opportunity.)

## 3. Recurring patterns

1. A name or domain that is the hook: short, sayable, a little funny or strange (sshhole, Heartbleed, Meltdown, #ShowYourStripes).
2. The paradox or stakes in the first one or two sentences, in plain language, before any background.
3. A logo, icon or single image that carries the idea and survives being a thumbnail on social.
4. The reader does something in the first 20 seconds (drag a shape, play a round, move a slider, see their own country) before being told the point.
5. One idea per screen, in short sections, so it works as a phone scroll and every scroll step has a small payoff.
6. A chain of cause and effect told as story steps (timeline, "and then"), not a list of abstract concepts. Each step is reasonable alone; the outcome is absurd.
7. Questions as headings or a short FAQ, matching what the reader is already thinking.
8. Receipts: claims link to primary sources, so the page stays short but trustworthy; depth is linked away, not included.
9. A comic, diagram or TL;DR block that gives a skimmer the whole argument.
10. Few, concrete calls to action ("do this", "share this") at the end, after the reader has the idea, plus a clear "what changes things" closing takeaway.
11. A distinct voice: playful, direct, willing to be funny or admit uncertainty.

## 4. Anti-patterns

1. The wall of text or the long essay (Moloch, the Bret Victor piece): wrong for a 2-minute phone read from a social link, however good the ideas.
2. A homepage with many competing CTAs and no single idea (campaign sites like Climate Clock's): the reader leaves without the point or the next step.
3. Doom without agency, or abstraction without a concrete example: climate pages that end on despair, or define the term ("tragedy of the commons") with no playable or personal instance, lose the scroller. Our brief says hard but not hopeless, so show a concrete hopeful case.
