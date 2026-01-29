import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        references: resolve(__dirname, 'references.html'),
        contact: resolve(__dirname, 'contact.html'),
        impressum: resolve(__dirname, 'impressum.html'),
        // Services
        planning: resolve(__dirname, 'services/planning.html'),
        installation: resolve(__dirname, 'services/installation.html'),
        repair: resolve(__dirname, 'services/repair.html'),
        motorization: resolve(__dirname, 'services/motorization.html'),
        specials: resolve(__dirname, 'services/specials.html'),
        // English
        en_main: resolve(__dirname, 'en/index.html'),
        en_about: resolve(__dirname, 'en/about.html'),
        en_references: resolve(__dirname, 'en/references.html'),
        en_contact: resolve(__dirname, 'en/contact.html'),
        en_planning: resolve(__dirname, 'en/services/planning.html'),
        en_installation: resolve(__dirname, 'en/services/installation.html'),
        en_repair: resolve(__dirname, 'en/services/repair.html'),
        en_motorization: resolve(__dirname, 'en/services/motorization.html'),
        en_specials: resolve(__dirname, 'en/services/specials.html'),
      }
    }
  }
});
