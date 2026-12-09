# Design notes

What this site borrows from five portfolios it admires, three sentences each.

## Bruno Simon

His portfolio shows that a personal site can be something you play with, not just read. That is where the hero's 3D agent network comes from: instanced nodes with signals hopping between neighbours, as a picture of the multi-agent RAG work. Unlike a full 3D world, it stays decorative and optional: it loads after the page is usable, pauses off-screen, and gives way to a static gradient on weak GPUs or with reduced motion.

## Brittany Chiang (v4)

Her v4 site made the dark, typographic, developer portfolio a recognisable genre. The mono eyebrows over section titles, a single bright cyan accent on a dark background and the vertical experience timeline follow that lineage. Content comes first: every section stays readable as plain text with JavaScript off.

## Lee Robinson

His site argues that a fast, minimal page is itself a demonstration of skill. That drove the performance work: server components by default, a single SVG icon sprite, lazy-loaded forms and animation code, and `content-visibility` on below-the-fold sections. The blog follows the same idea, with MDX files in the repo, code highlighted at build time and an RSS feed.

## Josh W. Comeau

His writing treats motion as something to design, including what happens for people who opt out of it. Every animation here (scramble titles, magnetic buttons, scroll reveals, the timeline line) has a reduced-motion path that shows the final state instantly. The small delights, like confetti on a sent message or the rotating role line, are meant to feel friendly and never block reading.

## Rauno Freiberg

His interaction work is about getting small details exactly right. That shows in the filter pill that slides between project categories, the cursor-following tilt on project cards, and focus rings that are visible but quiet. Layout stability is treated as part of that craft: titles animate over reserved space, lazy forms reserve their height, and anchor jumps land precisely.
