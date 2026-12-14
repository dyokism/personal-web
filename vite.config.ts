import { defineConfig } from 'vite';
import { prerenderStarsPlugin } from './build/prerender-stars';
import { repoStarTargets } from './src/data/projects';

export default defineConfig({
  plugins: [prerenderStarsPlugin(repoStarTargets)],
});
