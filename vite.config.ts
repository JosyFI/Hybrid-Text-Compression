import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    // Load environment variables based on the current mode
    const env = loadEnv(mode, '.', '');

    return {
        // Server configuration
        server: {
            port: 5000,
            host: '0.0.0.0', // Allows external access (needed for environments like Replit)
            // Fix: Allow the specific host URL used by Replit.
            // NOTE: Since Replit URLs change frequently, you might consider using
            // allowedHosts: ['*'] for a more robust solution in a development environment.
            allowedHosts: [
                'adb2a0e4-7ab8-4291-bd1b-4755542778e6-00-1x66qru57qry5.kirk.replit.dev'
            ],
            // Hot Module Replacement (HMR) configuration
            hmr: {
                clientPort: 443, // Often required for HMR in remote environments (like Replit)
            },
        },

        // Plugins
        plugins: [react()],

        // Global constant replacements (for exposing env vars securely)
        define: {
            // Note: process.env is often used in React apps, but Vite uses import.meta.env
            // This setup makes it available via process.env for compatibility.
            'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
            'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
        },

        // Module resolution aliases
        resolve: {
            alias: {
                '@': path.resolve(__dirname, '.'), // Allows imports like `import Component from '@/src/Component'`
            }
        }
    };
});
