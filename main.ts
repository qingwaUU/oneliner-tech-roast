// One-line tech roast: the support loop where bot and human keep escalating to each other.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const ENTRY = `Our AI support bot escalated my ticket to a human, who escalated it straight back to the bot.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
