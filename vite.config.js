import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                blog: resolve(__dirname, 'blog.html'),
                research: resolve(__dirname, 'research.html'),
                about: resolve(__dirname, 'about.html'),
                diagnostics: resolve(__dirname, 'blog/diagnostics.html'),
                drug_discovery: resolve(__dirname, 'blog/drug-discovery.html'),
                forecasting: resolve(__dirname, 'blog/forecasting.html'),
                xai: resolve(__dirname, 'blog/xai.html'),
                federated: resolve(__dirname, 'blog/federated-learning.html'),
                nlp: resolve(__dirname, 'blog/nlp-sentiment.html'),
            },
        },
    },
});
