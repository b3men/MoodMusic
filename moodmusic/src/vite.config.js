import { defineConfig } from 'vite';

export default defineConfig({
    root: ".",
    server: {
        host: true,         // permite conexões externas (necessário pro celular e ngrok)
        port: 8083,         // usa porta fixa
        strictPort: true,   // se estiver ocupada, não troca
    },
});