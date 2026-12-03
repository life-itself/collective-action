# Home page plan: collectiveaction.fyi

Status: plan for the builder, 2026-12-03 (Claude; revised after an independent critique; not yet reviewed by Rufus). Project: [2601 Collective Action Explainer](../2601-collective-action-explainer.md). Reads with [brief.md](brief.md), [exemplars.md](exemplars.md), [course-summary.md](course-summary.md), and the pages `climate.md`, `ai.md` and `why.md`.

## The design in one paragraph

The home page is the general explainer, built by growing `/why` into a full landing page and putting it at the root. It opens with a paradox ("Everyone's being sensible. That's the trap."), then tells three short failures from unrelated worlds in the climate page's ledger form, each with its "made sense" line, so the reader sees the shape before being told its name. Then scale (the kitchen to the planet), the two big live cases, and the turn from red to blue: six escapes, the moves they share, and the doors onward. `/why` redirects to `/`. The current wiki intro moves to `/wiki`. One page, one argument, one share link: the bare domain.

## 1. Use cases and visitors, ranked

| # | Who | Arrives from | First screen must give | First minute must give |
|---|---|---|---|---|
| 1 | **The cold click.** Someone frustrated about how badly we're doing on the big things; not a specialist | A reply under a "we failed / they're idiots" post on X, Bluesky or LinkedIn, where the post isn't about one issue (climate posts get `/climate`, AI posts get `/ai`). Phone. | The paradox in the headline, and a lede that grants their anger before it reframes it. No jargon, no "wiki". | The five-line summary and one story they didn't know (Mosul) that shows the shape |
| 2 | **The warm send.** A friend or colleague Rufus messages the link to | Email, WhatsApp, Slack. More patience. | A claim they haven't heard put this way | The whole argument by headings alone, and a case surprising enough to retell (Mosul, the trenches, Törbel's cows) |
| 3 | **The talk audience.** People who just heard Rufus say it | A slide or QR code | The same line they heard on stage | The cases and the five questions to take away, and the course as the next step |
| 4 | **The learner.** Wants to understand it properly | Search, a recommendation, or a second visit | A visible route to the course (navbar) | The course section: which chapter answers which question, and that it's free |
| 5 | **The digger.** Researcher, practitioner or game-theory reader | Search (most land on a wiki page, not here) | A "Wiki" link in the navbar | The names line and wiki links in the foot |
| 6 | **The returner.** Rufus himself, or anyone grabbing a link to post | Typed URL | Navbar: Climate, AI race, Course, Wiki | Nothing; they're already gone |

Design consequences:

- Visitors 1 and 2 decide everything above the fold and the page order. Visitors 4 to 6 are served by the navbar and the last quarter of the page.
- Stories come before structure. The second screen is a story (Mosul), not a set of links and not a definition. The issue cards come fourth: someone who wants climate or AI was probably sent to that page directly, and the navbar carries both.
- The page must work by headings alone. Every `h2` is a claim, not a label.
- The page must not read as a site index. One section for the course, the wiki in the foot.

## 2. The page's single job and its hook

**Job:** in one minute, make a first-time visitor think "the big failures share one structure: sensible for each, disastrous for all, and people have escaped it before", then send them through the one door that fits them.

**Headline options:**

1. **Everyone's being sensible. *That's the trap.*** (recommended)
2. Nobody wants this. *We're doing it anyway.* (close second)
3. We'd all be better off together. *So why don't we?* (current `/why`)
4. It's not stupidity. It's a *trap.* (current `/climate`)
5. Good reasons. *Terrible results.*

**Pick: 1.** Reasons:

- It states the paradox as a claim, which reads better on a preview card and in a reply than a question does (3 asks; 1 answers).
- It carries the family word. The issue pages are "It's not stupidity. It's a trap." and "It's not madness. It's a trap." The home page is the general form, with "trap" in warm red.
- It leaves 4 with the climate page. Two pages with the same headline would make shared cards indistinguishable.
- Rufus can say it on stage and the page confirms it.

Its risk, and the guard: under an angry post, "everyone's being sensible" can sound like letting people off. So the lede must do the "yes, and" beat in its second sentence (it does, below), as the climate page does with "Yes, it's a political failure." If Rufus finds 1 too forgiving, use 2, which sides with the reader from the first word, and put "it's a trap" in the deadpan line. Both are worth showing him.

Option 3's thought is not lost: it is the definition in section B.

## 3. Page structure, section by section

Nine blocks. Draft copy is real and in the climate page's voice; the builder may tighten but should not pad. Classes named are existing `.xp` classes.

### A. Hero (`.hero`, `.eyebrow`, `h1`, `.lede`, `.deadpan`, `.tldr`)

Does: the paradox, the "yes, and", then the whole argument for skimmers. Same pattern as `/climate` (`/why` had no TL;DR).

> eyebrow: `collective action`
>
> **h1:** Everyone's being sensible. *That's the trap.*
>
> **lede:** Nobody wants a hotter planet or a reckless race to build AI. We're getting both, and you're right to be angry about it. But fools and villains don't explain it. Each country, company and person is making the choice that makes sense where they stand, and the sum of those choices is a disaster nobody chose.
>
> **deadpan:** it has a name. and people have escaped it before.
>
> **TL;DR, "The whole page in five lines":**
> 1. We keep getting outcomes nobody wants: a hotter planet, an AI race, empty seas.
> 2. Each player is doing what makes sense for them. Added up, it's a disaster. That's a collective action problem.
> 3. So replacing the people in charge rarely fixes it. The game has to change.
> 4. People have changed it before: a Swiss village, the hole in the ozone layer, smallpox.
> 5. The big ones need a breakthrough in cooperation. More blame won't get us there.

Links: none. Nothing to tap before the idea lands.

### B. "Three disasters nobody chose" (`.ledger`, then `.def`)

Does: the sshhole move. Three short stories from worlds that have nothing to do with each other (a battlefield, a fishery, the internet), each told the way the climate ledger tells its steps: what happened, then why it made sense. The reader sees the pattern for themselves; only then does the page name it. This is the section visitor 2 retells.

Presentation: the climate page's `.ledger`, with `.ledger-head` ("Year" / "What happened, and why it made sense" / "Result"). The right column carries one word per row in the `.ppm` slot, no bars.

> **h2:** Three disasters nobody chose
>
> A battlefield, a fishery and the internet. Watch for what they have in common.
>
> - **2014 · Mosul** — **1,500 fighters take a city from an army many times their size.** The soldiers weren't cowards. Each saw others leaving, took off his uniform and went too. *Made sense:* nobody wants to be the last one standing. → result: `fell` · [the story](/course/0-intro)
> - **1992 · Newfoundland** — **A fishery worked for centuries is closed.** Cod had fed the coast for generations. Every boat reasoned the same way, and the fish ran out. *Made sense:* the fish I leave, someone else takes. → result: `closed` · [the story](/course/1-basics)
> - **2014 · Heartbleed** — **A bug exposes much of the internet.** The security software half the web relied on was kept going by about one full-time developer and $2,000 a year in donations. Every company used it. *Made sense:* why pay for something you already get free? → result: `broke` · [the story](/course/1-basics)
>
> Nobody in those stories was stupid, and nobody wanted the ending. That's the shape. It has a name.
>
> **`.def`:** A collective action problem: we'd all be better off acting together, but each of us does better going it alone, or can't afford to go first.

Notes: the definition is word for word the one on `/climate` and `/ai`; keep it identical everywhere. No game-theory labels (Mosul is a stag hunt, cod a prisoner's dilemma, Heartbleed a volunteer's dilemma; the page doesn't say so). Check "half the web" against chapter 1's wording and use the course's figure.

### C. "Same game, bigger number" (`.scale`)

Does: why the big ones are harder than the small ones. Reused from `/why` unchanged; Rufus approved it.

> **h2:** Same game, bigger number
>
> Start with a shared kitchen. Everyone wants it clean; nobody wants to be the one who always cleans. With four flatmates you can talk it through, notice who skips, and nag. It mostly works.
>
> scale strip: **4** flatmates and the washing-up · **200** households and the street's litter · **10,000** boats and a shared fishery · **8 bn** people and the climate
>
> Add players and it gets harder: you can't see who skipped, you'll never meet most of them, and your own effort makes no visible difference. Same game. Same people, more or less. What changed was the number.

### D. "The two biggest are happening now" (`.issues`, then `.cmp` table)

Does: lands the argument on the issues of the day, routes to the issue pages, and hands over the diagnostic tool. Merges `/why`'s "Where it matters now" and "Five questions" into one section, so the questions arrive with something to bite on.

> **h2:** The two biggest are happening now
>
> cards:
> - `read →` **Climate.** For 34 years almost every government has agreed it's dangerous. For 34 years emissions have risen. → `/climate`
> - `read →` **The AI race.** The people building it say it could go badly wrong. Then they build it faster. → `/ai`
> - `soon` **Arms races.** Each side arms because the other might. (`.issue.off`, no link)
>
> Five questions tell you how hard a trap is to escape. Here's why the kitchen mostly works and the climate doesn't.
>
> | | A shared kitchen (`th.c`) | Climate (`th.w`) |
> |---|---|---|
> | How many players? | Four | Two hundred governments, eight billion people |
> | Will they meet again? | Every morning | Every year |
> | Can they see who cheats? | Yes. The pan is right there. | Partly. Mostly self-reported. |
> | Can they punish it? | Yes. Nagging works. | No |
> | Can anyone fix it alone? | Yes, grudgingly | No |
>
> The AI race has far fewer players, which should make it easier. It isn't yet, and [that page says why](/ai).

Notes: two data columns only; a third pushes the table off a phone screen. Cell wording matches the verdicts on `/climate`. Cards capped at four; when arms races ships, change the h2 to "The three biggest…".

### E. "People have got out before" (`.qs` with `.v.ok` and `.v.mid` chips)

Does: the turn from red to blue. Six escapes at rising scale, from one village to every country on Earth.

Presentation: the climate page's `.qs` list. `dt` is the case and date (linked), `dd` is two or three sentences, the chip is a one-word verdict in cool blue.

> **h2:** People have got out before
>
> Six escapes, from one village to the whole planet.
>
> - **Törbel, 1517** `centuries` A Swiss village sharing one mountain pasture made a rule: nobody sends up more cows than they can feed through the winter on their own hay. Grass eaten is hard to see. Cows and hay are not. The rule was still in force centuries later. → [`/course/2-village-toolkit`](/course/2-village-toolkit)
> - **The trenches, 1915–16** `held` (`.v.mid`) On quiet stretches of the Western Front, enemy units learned to shoot to miss, because they'd be facing each other again tomorrow. It took orders from high command to stop it. → `/course/2-village-toolkit#live-and-let-live`
> - **A bank run, 2007** `stopped` Queues round the block outside Northern Rock: if everyone else is taking their money out, you'd better too. The government guaranteed every deposit and the queues went home. → `/course/1-basics`
> - **The nuclear test ban, 1963** `holding` Three nuclear powers, two of them bitter rivals, banned the tests that each could detect from home. None of them has tested in the open air since. → `/ai`
> - **The ozone hole, 1987** `recovering` A treaty with a trade-ban stick, and a cheap substitute made by the same firms. The ozone layer is on track to recover. → `/climate`
> - **Smallpox, 1980** `gone` It killed perhaps 300 million people in the twentieth century. The US and the Soviet Union worked together to wipe it out, in the middle of the Cold War. → `/course/6-planetary-leap`
>
> These were the doable ones: few players, cheating you could see, a stick, a cheap way out. But each of them looked impossible until it happened.

Notes: "the doable ones" is required honesty (Barrett's caution on Montreal). Don't say Törbel or Ostrom "solved" the commons, and don't say the rule has run "since 1517" unbroken: the course says the rule dates from 1517 and was still in force centuries later. Northern Rock: say the run stopped, not that the bank was saved (it was nationalised in 2008).

### F. "Change the game, not the people" (`.ways`)

Does: turns the stories into a short list of moves and states the thesis in the heading. This is the "breakthrough in cooperation, not blame" section.

> **h2:** Change the game, not the people
>
> The escapes look different. The moves repeat.
>
> - **Make cheating visible.** Törbel swapped grass nobody could measure for cows anyone could count. The test ban covered exactly the tests that could be detected.
> - **Give the deal a stick.** The ozone treaty banned trade with countries that stayed out. A deal nobody can be punished for breaking is a wish.
> - **Make cooperating cheap.** The ozone deal had a cheap substitute ready. When the right thing is also the cheap thing, going first stops being a sacrifice.
> - **Make it safe to go first.** A guarantee ended the bank run in days. Many players hold back only because nobody else has moved.
>
> Blame asks who the villain is. A more useful question: what would make cooperating the sensible choice for each player?
>
> Hard is not the same as hopeless. Climate and the AI race are bigger than anything on that list, and they need a breakthrough in cooperation. Knowing what kind of problem it is comes first.

Notes: four moves, each tied to a case the reader has just met. The widening circle (the author's bet in chapter 6) is left to the course: it needs more than a line and it has to be flagged as a bet. The last two paragraphs are the page's thesis and the last body text before the doors.

### G. "Want to understand it properly? There's a free course." (`.ways`, `.cta`)

Does: sells the course by its questions, not its syllabus. Three doors and a button; no chapter list.

> **h2:** Want to understand it properly? There's a free course.
>
> *Intro to Collective Action*: eight chapters by Rufus Pollock, free to read, with the stories, pictures and sources behind this page. Three ways in:
>
> - **[Why do armies, playgrounds and dictatorships collapse the same way?](/course/0-intro)** Chapter 0: one pattern, from the school bully to the Berlin Wall.
> - **[Why did enemy soldiers shoot to miss?](/course/2-village-toolkit)** Chapter 2: what small groups already know about making cooperation hold.
> - **[Eight billion people and nobody in charge. Where do we push?](/course/6-planetary-leap)** Chapter 6: rules with teeth, technology, and widening who counts as "us".
>
> **`.cta`:** Start the course → `/course`

Why these three: 0 is the on-ramp, 2 holds the two most retellable cases on this page, 6 is where the argument lands. `/course` lists the rest.

### H. Foot (`.foot`, `.aka`, `.note`)

Does: the names, the wiki door for visitor 5, the credit.

> **`.aka`:** you may know it as: tragedy of the commons · free-rider problem · prisoner's dilemma · coordination failure · Moloch
>
> Look things up in the wiki: [the many names for the same problem](/Names%20of%20collective%20action%20problems) · [real cases, sorted by kind of trap](/Cases%20on%20the%20pattern%20map) · [Elinor Ostrom on governing the commons](/Governing%20the%20commons) · [reading list](/Collective%20action%20bibliography) · [all pages](/wiki)
>
> **`.note`:** By Rufus Pollock and [Life Itself](https://lifeitself.org). Sources for every claim are on the pages each case links to.

Notes: one `.cta` on the page (section G). The home page keeps claims short and links each case to a page that carries the receipts, so it has no sources list of its own.

## 4. Linking out

**Issue pages.** Navbar, the cards in section D, and inline from the cases in E (ozone → `/climate`, test ban → `/ai`). New issue pages get a card in D. Cards not yet live use `.issue.off` with `soon`.

**The course.** Three levels:

- Inline, from the cases: each case in B and E that the course tells links to the chapter that tells it. This is how most readers will reach the course: by wanting the rest of a story.
- Section G: three chapters by their question, one button.
- Navbar: "Course".

Chapter hooks, for the home page and for reuse in posts and talks:

| Chapter | Hook | Linked from |
|---|---|---|
| 0 Intro | Why do armies, playgrounds and dictatorships collapse the same way? | B (Mosul), G |
| 1 The basics | What kind of trap are you in? Five questions to diagnose any case. | B (cod, Heartbleed), E (bank run) |
| 2 The village toolkit | Why did enemy soldiers shoot to miss? | E (Törbel, trenches), G |
| 3 The manufactured tribe | How do you make strangers feel like family? | not on the home page |
| 4 Strangers and states | How did kings and gods get millions of strangers to cooperate? | not on the home page |
| 5 Modernity's try | Why did the ozone treaty work when the climate treaty failed? | not on the home page (`/climate` covers it and links on) |
| 5b What did the lifting? | Was it culture, rules or technology? | not on the home page |
| 6 The planetary leap | Eight billion people and nobody in charge. Where do we push? | E (smallpox), G |

Where a chapter is long and the case sits mid-page, link to the heading anchor, after checking it on the live site (`#live-and-let-live` in chapter 2 is one). Otherwise link to the chapter.

**Cases: the shopfront nine.** Three failures (section B) and six escapes (section E), plus the two live issues as cards.

| Case | When | Kind | Why it earns its place | Lands on |
|---|---|---|---|---|
| Mosul | 2014 | Failure | Recent, shocking, nothing to do with climate: shows the shape is general | `/course/0-intro` |
| Newfoundland cod | 1992 | Failure | The classic commons collapse, in one line | `/course/1-basics` |
| Heartbleed | 2014 | Failure | The reader's own world: the internet they use | `/course/1-basics` |
| Törbel's cows | 1517 | Escape | The best single mechanism in the course | `/course/2-village-toolkit` |
| The trenches | 1915–16 | Escape, then broken from above | Cooperation between enemies; the most retellable story on the site | `/course/2-village-toolkit` |
| Northern Rock | 2007 | Escape | One move changed the game in days | `/course/1-basics` |
| Nuclear test ban | 1963 | Escape, holding | Rivals who fear each other can still deal; sets up `/ai` | `/ai` |
| Ozone hole | 1987 | Escape | The planetary-scale success; sets up `/climate` | `/climate` |
| Smallpox | 1980 | Escape | Cold War enemies cooperating; a problem actually finished | `/course/6-planetary-leap` |

Mix: three failures and six escapes; four before 1990 and five in living memory; scales from a village of a few hundred to every country on Earth. Left out on purpose: Kyoto (lives on `/climate`), the Great Stink and the Washington Naval Treaty (good, but no page on the site to land on yet), Rapa Nui and the other collapse stories the course's own shortlist rejects as weak evidence, and the animal cases (drongos, slime moulds: delightful, but they pull the page off its argument).

Presentation rule: failures are ledger rows with a "made sense" line; escapes are a name, a date, two or three sentences and a one-word chip. No images in v1. If the page later wants pictures, the course holds licensed ones (`course/0-intro/assets/mosul-2014.jpg`, `course/2-village-toolkit/assets/torbel-stadel.jpg`, `course/1-basics/assets/northern-rock-queue-2007.jpg`).

**The wiki.** Navbar and the foot. Four pages linked by what they answer, then `/wiki`. Don't link wiki pages that don't exist: `Collective action in practice.md` points at several missing pages (Montreal Protocol, Kyoto Protocol, Fisheries collapse), so it is not a shopfront page yet.

## 5. How it relates to /why

**The home page replaces `/why`, and `/why` redirects to `/`.**

- `/why` is the root one-pager from the brief, published at a holding URL while the root was still the wiki intro. Its content was approved; its address was provisional.
- Two pages making the same general argument would split shares and drift apart. The bare domain is the best link Rufus has; the general explainer should be what it opens.
- `/why` went live today, so almost nothing links to it yet.

What carries over, and where:

| `/why` section | On the home page |
|---|---|
| Headline "We'd all be better off together. So why don't we?" | The `.def` definition in B (same thought, in the wording used on `/climate`) |
| Lede and deadpan | Rewritten in A |
| Same game, bigger number | C, unchanged |
| It's not stupidity | The close of B ("Nobody in those stories was stupid") and the heading and close of F |
| Five questions (`.checks`) | D, as a kitchen-versus-climate table |
| Traps we've escaped (`.ways`) | E, grown from four to six with dates, verdicts and links; "shared pastures" becomes Törbel; "the widening circle" is left to the course |
| Where it matters now (`.issues`) | D |
| Foot | H |

New on the home page: the TL;DR, the three failures told as a ledger (B), the moves list (F), the course doors (G), the wiki links (H).

Mechanics for the builder:

- Move the current `README.md` content to `wiki.md` (URL `/wiki`), retitled "The wiki". Put the home page at the root. Preferred: home page in `index.md`, with a short plain `README.md` kept for the GitHub repo page and added to `contentExclude`; check on a deploy that Flowershow then serves `index.md` at `/`. Fallback: the home page is `README.md`, accepting that GitHub will show raw HTML.
- Redirect `/why` to `/`. This repo has no redirect yet, so check the Flowershow docs for how `config.json` declares one and test on deploy. If there is no way, replace `why.md`'s body with one line and a link to `/`.
- Update any `/why` links on `climate.md` and `ai.md` to `/`. Check their `Go deeper` buttons: in the repo source they point at `collective-action.seedsofrenaissance.org/course`; make them `/course`.

## 6. Shareability

**Social preview card (frontmatter; quote the values, the description contains a colon):**

- `title: "Everyone's being sensible. That's the trap."`
- `description: "Nobody wants a hotter planet or an AI race, and we're getting both. Why sensible choices add up to disasters nobody chose, and how people have got out before."`
- `image`: a new card, `assets/og-home.png`, 1200×630. No page in this repo sets a preview image yet, so confirm the frontmatter key in the Flowershow docs and test the card after deploy.

**Card image idea.** No illustration; the type is the brand. Off-white background (`#f5f6f4`), the headline in Archivo condensed black filling the left two thirds with "That's the trap." in warm red (`#c8412a`), and along the bottom the scale strip in Plex Mono: `4 · 200 · 10,000 · 8 bn`, the last number in red. Bottom right, small: `collectiveaction.fyi`. Build it as a one-off HTML file and screenshot it. Make sibling cards for `/climate` and `/ai` from the same template with their own headlines, so a row of shared links reads as one family.

**Lines people will repeat** (each is on the page as drafted):

- "Everyone's being sensible. That's the trap."
- "Same game. What changed was the number."
- "Change the game, not the people."
- "Hard is not the same as hopeless."

**Reply line for Rufus:** "Yes, and there's a structure under it: everyone's being sensible and the total is a disaster. Hard isn't hopeless: collectiveaction.fyi" (for a climate post, link `/climate`; for an AI post, `/ai`; for anything else, the bare domain).

**Anchors:** if raw `id` attributes survive Flowershow's rendering (test one), give sections ids so Rufus can link to a part from a talk or a reply: `#disasters` (B), `#now` (D), `#escapes` (E), `#course` (G).

## 7. Navigation

Change the `nav` block in `config.json` to:

- `title`: `collectiveaction.fyi` (the brand is the address; it links home, so drop the "Home" link)
- `links`: `Climate` → `/climate` · `AI race` → `/ai` · `Course` → `/course` · `Wiki` → `/wiki`

Also in `config.json`: change the site `title` from "Collective Action and Cooperation Wiki" to "Collective Action" and the `description` to the home page's, since both can appear in search results and fallback preview cards. Keep the stag logo for now; a mark to match the explainer look is a separate small job.

Issue pages sit in the navbar by name while there are three or fewer. At four, replace them with one "Issues" link to the cards on the home page.

## 8. Constraints for the builder

- **File:** Markdown at the site root, frontmatter `title`, `description`, `image`, `layout: plain`, `showToc: false`, `showEditLink: false`, as on `climate.md`.
- **Body:** one `<div class="xp">` holding raw HTML. No blank lines and no indentation anywhere inside it (either makes the Markdown parser break out of the HTML block). Copy the line structure of `climate.md` exactly.
- **No scripts.** `<script>` doesn't run in `.md` pages. No interaction, no animation.
- **Reuse `.xp` classes** from `custom.css`: `.hero`, `.wrap`, `.eyebrow`, `.lede`, `.deadpan`, `.tldr`, `h2.sec`, `.def`, `.ledger`/`.ledger-head`/`.yr`/`.why`/`.ppm`, `.scale`, `.issues`/`.issue`/`.tag`, `.cmp-scroll`/`table.cmp`, `.qs`/`.q`/`.v.ok|.mid`, `.ways`, `.cta`, `.foot`, `.aka`, `.note`. Structure: `.hero > .wrap`, then one `<section><div class="wrap">…</div></section>` per block, then `<footer class="foot">`.
- **Headings:** only `h2.sec` for section headings and `h3` inside `.ledger`, `.ways` and `.issue`. A bare `h3` elsewhere is unstyled.
- **One CSS addition, required:** case names and course questions are links inside headings, and `.xp a` is cool blue. Add `.xp .q dt a,.xp .ledger h3 a,.xp .ways h3 a{color:inherit}` to the explainer block in `custom.css`, keeping the underline. Nothing else new: no colours, fonts or components.
- **Colour rule:** warm red means the trap, cool blue means the way out. Sections B to D are the trap (red `em`, the ledger, `th.w`). Sections E to G are the way out (blue chips, blue `.ways` borders). The blue edge on the TL;DR box is the one early hint of the way out, as on `/climate`.
- **Voice:** the climate page's. Short sentences, plain words, a little wry, no exclamation marks. Never hard-wrap the Markdown source.
- **Left out on purpose:** the three kinds of trap (prisoner's dilemma, stag hunt, chicken) and any game-theory vocabulary in the body (Rufus, 2026-11-30). The names appear only in the `.aka` line and the wiki links.
- **Claims:** every fact on the home page is already on `/climate`, `/ai` or a course chapter, with its source there. Don't add one that isn't. Before publishing, check against those pages: Mosul (about 1,500; chapter 0), Heartbleed (about one developer, about $2,000 a year; chapter 1), cod (closed 1992; chapter 1), Törbel (1517 rule; chapter 2), trenches (1915–16; chapter 2), Northern Rock (2007; chapter 1), test ban (1963, three nuclear powers; `/ai`), ozone (`/climate`), smallpox (about 300 million, 1980; chapter 6), "34 years" (`/climate`).
- **Links:** site-relative. Wiki pages with spaces resolve with `%20`. Check every link on the deployed page.
- **Phone first:** check at 375px wide: the h1 wraps without overflow, the ledger's right column fits its one word, the `.cmp` table fits or scrolls inside its box, the `.q` chips don't squeeze the text.

## Done-check

- `/` shows the new page; `/wiki` shows the old intro; `/why` lands on `/`.
- Read by headings alone, the page makes the argument.
- A reader who knows nothing can say back: sensible for each, disastrous for all, escaped before. None reads it as an excuse for the people in charge.
- Every link resolves; the preview card shows the headline and image when the URL is pasted into X, Bluesky, LinkedIn and WhatsApp.
- Rufus would post the bare domain under a "we failed" post without caveats.

## Open points for Rufus

- Headline: "Everyone's being sensible. That's the trap." (recommended) or "Nobody wants this. We're doing it anyway."
- Retiring `/why` in favour of the root.
- How he wants to be credited in the foot.
