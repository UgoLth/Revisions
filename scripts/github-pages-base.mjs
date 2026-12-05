import fs from 'node:fs';
import { githubPagesBase } from './base-path.mjs';
if (!process.env.GITHUB_ENV) throw new Error('Ce script est prévu pour GitHub Actions.');
const base = githubPagesBase(process.env.GITHUB_REPOSITORY);
fs.appendFileSync(process.env.GITHUB_ENV, `BASE_PATH=${base}\n`);
console.log(`GitHub Pages base: ${base}`);
