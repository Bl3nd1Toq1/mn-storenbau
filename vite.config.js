import { defineConfig } from 'vite';
import { glob } from 'glob';
import path from 'node:path';

// Get all HTML files relative to the project root
const htmlFiles = glob.sync('**/*.html', {
  ignore: ['node_modules/**', 'dist/**'],
  posix: true // Ensure forward slashes even on Windows
});

// Create input object with absolute paths for Rollup
const input = {};
htmlFiles.forEach(file => {
  // Create a safe key for rollup (e.g., 'en_services_planning')
  const name = file.replace('.html', '').replace(/\//g, '_');
  input[name] = path.resolve(process.cwd(), file);
});

export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input
    }
  }
});
