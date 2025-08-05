// backend/server.js
const express = require('express');
const cors    = require('cors');

const app = express();

// 1) Active CORS pour ton front-dev (5173) et ton domaine de prod
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://bot.gogokodo.com'
  ]
}));

// 2) Autorise le JSON dans le corps des requêtes
app.use(express.json());

// 3) Stocke la direction choisie manuellement (par défaut : STAY)
let manualDir = 'STAY';
const VALID    = new Set(['LEFT','DOWN','RIGHT','UP']);

// 4) Route pour mettre à jour la direction depuis l’UI
app.post('/setdir', (req, res) => {
  const { dir } = req.body;
  if (!VALID.has(dir)) {
    return res.status(400).json({ error: 'Direction invalide' });
  }
  manualDir = dir;
  return res.json({ move: manualDir, action: 'ACK' });
});

// 5) Maze appelle ce GET à chaque tour pour récupérer le coup
app.get('/action', (_req, res) => {
  return res.json({ move: manualDir, action: 'COLLECT' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Bot backend listening on port ${PORT}`);
});
