---
title: Collective Action Explainer
type: project
description: A linkable, compelling explainer that reframes "we failed on climate" as a hard but solvable collective action problem.
created: 2026-11-30
owner: rufus
status: done
completed: 2026-12-07
resolution: fixed
phase: closed
parent: courses
url: https://collectiveaction.fyi
done_when:
  - item: "Must give Rufus one URL he can post in a reply, which is compelling on its own (Rufus, 2026-11-30)"
    status: done
    checked: 2026-12-07
    evidence: "[collectiveaction.fyi](https://collectiveaction.fyi/) and [/climate](https://collectiveaction.fyi/climate) live; Rufus judged the project done (7 Dec 2026)"
  - item: "A root one-pager on collective action, with issue sub-pages (Rufus, 2026-11-30)"
    status: done
    checked: 2026-12-07
    evidence: "Home page plus [/climate](https://collectiveaction.fyi/climate), [/ai](https://collectiveaction.fyi/ai) and [/arms-race](https://collectiveaction.fyi/arms-race), all load"
  - item: "The whole wiki and course move to collectiveaction.fyi (Rufus, 2026-12-03)"
    status: done
    checked: 2026-12-07
    evidence: "[/course](https://collectiveaction.fyi/course) loads; collective-action.seedsofrenaissance.org/course redirects (301) to the same path"
status_notes:
  - "2026-12-07 — Closed: Rufus says it is done. done_when taken from Rufus's criterion and decisions in the body. Kept separate from 2655, not merged (Rufus)."
tags:
  - collective-action
  - climate
  - explainer
---

# Collective Action Explainer — SCQ

Status: draft (first pass by Claude from Rufus's brief, 2026-11-30; not yet reviewed)
Source: conversation with Rufus, 2026-11-30, prompted by a Climate Dad tweet

## SCQ

### Situation
**Public talk about climate often frames the lack of progress as plain failure, and Rufus has a body of collective action work that offers a different reading.**

- Posts on X and elsewhere regularly describe the climate crisis as a failure, often a political one.
  - Example: Climate Dad (@ClimateDad77), 28 Nov 2026, 36K views: 1.5°C pledged when his son was one; at 12, the planet has had 7 days above 2°C; "the greatest political failure in history measured in one childhood". See [Appendix](#example-post).
- Rufus's view: it is a political failure, and it is also a collective action problem — a wicked one, the hardest kind in human history, never solved at this scale.
- Rufus has just run the *Intro to Collective Action* course (courses repo, November 2026).
- The Collective Action and Cooperation wiki is live at collectiveaction.fyi (moved from collective-action.seedsofrenaissance.org on 2026-12-03), with the course, pages on the classic games, and a page mapping the many names for these problems ([[Names of collective action problems]]).
- Many names are in circulation for the same family of problems: collective action problem, coordination failure, prisoner's dilemma, tragedy of the commons, free-rider problem, Moloch.
- Rufus mentioned an existing landing page on the Seeds of Renaissance site (guess: the course page; not yet confirmed).

### Complication
**When Rufus wants to answer a "we just failed" post, there is nothing short and compelling to link to, so the collective-action reading stays out of the conversation.**

- The blame framing makes the failure look like stupidity or villainy (bad politicians, weak will).
  - It hides that each actor's choice is rational on its own, and that the problem is structurally hard.
  - So readers reach for blame or despair rather than asking what kind of breakthrough in cooperation would solve it.
- What exists is deep but not a one-click answer for someone scrolling a thread: the wiki homepage reads as a reference introduction and the course is hours long (guess, from the README).
- There is no settled term. Rufus does not know which name to use, so replies would be inconsistent and would not build one recognisable idea.
- The reframe carries a risk: "it's a collective action problem" can sound like an excuse or like defeatism. The point is the opposite: hard, not hopeless.
- Evidence: Rufus "constantly" sees these posts; the Climate Dad post is today's case. There is no evidence yet on whether a link would change anyone's view.

### Question
How can Rufus get the collective-action reading into public conversations about climate "failure" in a way that persuades — showing the problem is hard, rational and solvable — rather than excusing or despairing?

Criteria:
- Must give Rufus one URL he can post in a reply, which is compelling on its own (Rufus, 2026-11-30)
- For whom: people reading and posting in climate threads on X and similar — engaged and frustrated, not specialists (guess)
- By when: a first usable version by 2026-12-14 (guess)
- Effort: a few days of Rufus plus AI time; reuse the wiki and course rather than write from scratch (guess)
- Off the table: not yet asked (guess: no new brand or organisation; no rewrite of the course)

Issue tree:
- What is the message, and for whom? — proposed (Claude, 2026-11-30; not yet reviewed)
  - Message: "It's not stupidity, it's a trap. The hardest kind we've faced. Traps can be escaped." — proposed
  - Stance on "political failure": "yes, and": political failure is the symptom; the collective action problem is the structure underneath — proposed
  - Audience: frustrated, non-specialist climate-concerned readers arriving from a thread, often on a phone — proposed
- What do we call it? — open
  - Term in posts: "collective action problem"; "trap" in headlines; Moloch and prisoner's dilemma not as the main term — proposed
  - Other names: a short "you may know it as…" line linking to [[Names of collective action problems]] — proposed
  - Root domain: **collectiveaction.fyi** — decided (Rufus, 2026-12-03). Short and plain, and "fyi" reads like a reply in a thread. A seedsofrenaissance subdomain was too long and tied to a brand readers don't know; .info looks dated. Backup: itsatrap.fyi. Other candidates in [Appendix](#name-and-domain-candidates)
- What form makes it compelling and linkable? — decided in outline (Rufus, 2026-11-30)
  - Model: a concept landing page like sshhole.com: clear hook, engaging at every step; long is fine because readers keep going or skim — decided (Rufus)
  - Not animated explorables (Nicky Case) or data-viz sites (Show Your Stripes); no "do something in 20 seconds" interaction — decided (Rufus)
  - Wait But Why as an analogy for voice and drawings, though prose-heavy — open
  - Exemplar research: [exemplars.md](2601-collective-action-explainer/exemplars.md)
- Where does it live, and how does it connect to the wiki and course? — partly decided
  - Structure: a root one-pager on collective action, with issue sub-pages, e.g. `collectiveaction.fyi/climate` — decided (Rufus, 2026-11-30)
  - One site: the whole wiki and course move from collective-action.seedsofrenaissance.org to collectiveaction.fyi — decided (Rufus, 2026-12-03)
    - Old domain redirects each path to the same path on the new domain (the older flowershow.me redirect drops the path; this one must not)
    - Home page: explainer at root, wiki home moves to e.g. `/wiki`, so the bare domain is the link to share — proposed (Claude); backup is wiki home at root with `/climate` as the shared link
    - After the move: replace the old domain in CLAUDE.md, NEXT.md, course pages and other links
  - Each section links into a course chapter or wiki page; one "go deeper" call to action at the foot — proposed
- How far does it go into specific issues? — proposed
  - Climate page first, built so its general part lifts into the root page — proposed (Rufus noted topic-first may be easier)
  - Climate page argues why it is the hardest kind, what the analysis changes, and what could work (climate clubs, ozone-style deal, border carbon taxes, technology that changes the payoffs) — proposed; check claims against [course-summary.md](2601-collective-action-explainer/course-summary.md)
  - After climate: AI race, then arms races and nuclear — proposed
- How does it get used, and how do we know it works? — proposed
  - Standard reply line plus link; pinned post or bio link — proposed
  - Light signals only: clicks and reply tone on the first ~10 uses; review after a month — proposed

## Ideas offered (parked)

Not evaluated; from Claude's first reply on 2026-11-30, before the SCQ.

- Where it lives: (A) glossary entry on seedsofrenaissance; (B) rebuild the wiki homepage as the explainer, with `/climate`, `/ai` pages, and later a short domain pointing at it; (C) a standalone mini-site with its own domain. Claude leaned to B.
- Naming: use "collective action problem" as the term; avoid Moloch (insider jargon, fatalistic) and prisoner's dilemma (only one of the games) as the headline term.
- Headline idea: "It's not stupidity. It's a trap." or "Why can't we just fix climate change?"
- Page outline: hero; 30-second picture of the trap; "rational for each, disastrous for all"; "we've done it before" (ozone, Ostrom's commons, arms control); what a breakthrough looks like; links to course and wiki.
- Reference: Nicky Case, *The Evolution of Trust* (ncase.me/trust).
- Reply line: "Yes, and it's a collective action problem, the hardest kind we've ever faced. Hard ≠ hopeless: [link]"

## Next

- Live (2026-12-03) at collectiveaction.fyi: home page (`README.md`, planned in [home-page-plan.md](2601-collective-action-explainer/home-page-plan.md)), `/climate`, `/ai`; wiki intro at `/wiki`; `/why` is a "moved" note; site type and nav updated; custom preview cards. Phone width checked, no overflow.
- Open: arms races page; headline and foot credit choices still Rufus's to confirm; LTP not run and not needed unless the pages stall.
- Mockup and brief kept for the record: [mockup.html](2601-collective-action-explainer/mockup.html), [brief.md](2601-collective-action-explainer/brief.md). Domain: collectiveaction.fyi on Cloudflare, old subdomain 301-redirects.

## Appendix

### Example post

Climate Dad (@ClimateDad77), X, 28 Nov 2026, 10:57 AM, 36K views. The post attaches a chart by Chris Gloninger, CCM (Copernicus C3S / ECMWF ERA5 data): 7 days in a row above 2°C, 19–25 November 2026, the longest run on record; 10 days above 2°C in 2026 so far against 5 in every earlier year combined.

### Name and domain candidates

First pass, 2026-11-30. "Free" means no DNS nameservers were found, which is only a hint; check with a registrar before relying on it.

| Name | Idea | Domains that look free |
|---|---|---|
| collectiveaction.fyi | Plain, says what it is; Rufus's example | .fyi |
| Nobody moves first | The trap in three words; but a critic notes it is a stag-hunt framing and not quite true (the EU, UK and China did move) | .com .org .fyi |
| Why can't we just…? | Starts from the reader's frustration | .com .org .fyi |
| Hard, not hopeless | The message itself | .com .org .fyi |
| Everyone defects | Game-theory joke, insider-ish | .com .org .fyi |
| The cooperation trap | Names the thing, pairs with "trap" headlines | .com .org .fyi |
| No one blinks | Chicken framing; fits arms races and AI | .com .org .fyi |
| Good reasons, bad outcomes | The paradox, plainly; long | .com .org .fyi |
| itsatrap.fyi | Meme-funny ("It's a trap!"); .com and .org taken | .fyi |
