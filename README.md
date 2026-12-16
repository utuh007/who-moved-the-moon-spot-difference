# Who Moved the Moon?

Twin observatory gardens, 24 cases, 288 tells, 4 suspects — name the culprit before dawn.

A complete spot-the-difference game for desktop browser, played with keyboard and mouse.
Two near-identical gardens sit side by side (BEFORE / AFTER); every tell you find is ringed
in gold on both panels, numbered, and stamped as a clue (paw, feather, leaf or key) into the
case file. The counter always shows how many tells are LEFT. When the case is clear, accuse
one of four suspects — Professor Bramble the badger, Miss Vesper the fox, Old Tommaso the
tortoise, or Pip the magpie — from the clue majority for a bonus star.

## Play

- 6 wings × 4 cases: Moon Garden Glasshouse, Observatory Terrace, Aviary Dome,
  Canal Boathouse, Rooftop Apiary, Winter Orangery. Difficulty rises Dusk → Before Dawn.
- Modes: Story Cases, Dawn Rush (half time), Zen Garden (no dawn), Daily Case.
- The dawn timer is a rising sun; moonbeam hint narrows onto a tell; twin loupe zooms
  both panels in sync. Combo scoring, synth chimes, 72 stars to earn.
- Keys: click a tell · H hint · L loupe · P pause · M cases · R rush · Z zen · D daily.

## Run

Static files, no build step, no network: serve `game/` with any static server,
or `node serve.ts` and open http://localhost:8124.

Hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` writes `out/dossier.json`.

Original idea, art, sounds and names. MIT licensed.
