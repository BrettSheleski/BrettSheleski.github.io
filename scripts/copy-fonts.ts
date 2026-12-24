// Copies the site's fonts, and their licenses, from the npm packages into
// assets/fonts. Run `npm run fonts` after changing the list below or
// updating a font package, then commit the result.
import { copyFileSync, mkdirSync } from "node:fs";

const fonts: Record<string, number[]> = {
  "barlow": [400, 600],
  "barlow-condensed": [600],
  "jetbrains-mono": [400],
};

const out = "assets/fonts";
mkdirSync(out, { recursive: true });

for (const [name, weights] of Object.entries(fonts)) {
  const from = `node_modules/@fontsource/${name}`;
  copyFileSync(`${from}/LICENSE`, `${out}/LICENSE-${name}.txt`);
  for (const weight of weights) {
    const file = `${name}-latin-${weight}-normal.woff2`;
    copyFileSync(`${from}/files/${file}`, `${out}/${file}`);
  }
}
