import { defineConfig } from 'vite';
import { getBasePath } from './scripts/base-path.mjs';
export default defineConfig({ base: getBasePath(process.env.BASE_PATH) });
