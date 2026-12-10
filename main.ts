// Baccarat Rouge 540: Write the Home Recipe
// Writes an original inspired-by home perfume recipe to entry.txt.
// Blend logic: Hedione + Iso E Super form the airy woody bulk, Ambroxan
// gives the ambergris warmth, and small doses of safranal, jasmine,
// fir balsam, Evernyl and ethyl maltol supply the published top/base notes.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Baccarat Rouge 540 — Home Recipe (inspired-by, public notes)

Makes ~10 ml eau de parfum. Aroma chemicals: perfumery suppliers (Perfumer's Apprentice, Pell Wall). Perfumer's alcohol/190-proof ethanol: pharmacy.

Concentrate (drops; ~20 drops = 1 ml):
Top: safranal 10% 6, jasmine absolute 10% 8, Hedione 30
Heart: Iso E Super 40, Ambroxan/Ambrofix 10% 30
Base: cedarwood Atlas 10, fir balsam 10% 6, Evernyl (oakmoss substitute) 10% 8, ethyl maltol 10% 12 (sugar sweetness)

Blend base, then heart, then top; swirl 1 min, rest sealed 24 h. Add 8 ml alcohol (~20% concentrate), shake. Macerate dark/cool 2-4 weeks, shaking every few days; saffron-jasmine glow settles into warm amber-wood. Filter if cloudy; glass spray bottle.

Wear/store: 1-2 sprays, pulse points; 6-10 h, strong sillage—go light. Store dark, upright, away from heat. Patch-test; stay at/under 20% concentrate, avoid broken skin/eyes, keep from children/flame. Original blend, not the commercial formula.`;

const charCount = [...recipe].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${charCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, recipe + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(`wrote ${outFile} (${[...recipe].length} chars)`);
