import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project URLs need the repository path; user/org pages and
// custom domains are served from /. Set VITE_BASE_PATH for a custom path.
export default defineConfig({ plugins: [react()], base: process.env.VITE_BASE_PATH || (process.env.GITHUB_ACTIONS ? `/${process.env.GITHUB_REPOSITORY?.split('/')[1] || ''}/` : '/') });
