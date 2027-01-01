// Hands the entry in: copies game/ + screenshots/ to the output dir and
// writes dossier.json. Run: node main.ts
import { writeDossier } from "./vendor/makefun-game.ts";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
console.log(await writeDossier(out));
