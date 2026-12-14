import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

app.get('/api/readme', async (_req, res) => {
  try {
    const content = await fs.readFile(path.join(__dirname, 'README.md'), 'utf-8');
    res.json({ content });
  } catch {
    res.status(404).json({ error: 'README.md not found' });
  }
});

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
