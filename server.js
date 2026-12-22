import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Потрібен для локального запуску. На Vercel файли віддаються з public/ напряму.
const app = express();
const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const index = (_request, response) => response.sendFile(path.join(publicDir, 'index.html'));

app.use(express.static(publicDir));
app.get('/healthz', (_request, response) => response.json({ status: 'ok' }));
app.get('/material/:slug', index);
app.get(/^\/(dialog|paintings|writers|books|book-art|eras|gallery|quiz|about|sources)\/?$/, index);

const port = Number(process.env.PORT) || 5173;
app.listen(port, () => console.log(`http://localhost:${port}`));
