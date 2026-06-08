const express = require('express');
const multer = require('multer');
const cors = require('cors');

const app = express();
app.use(cors());

const storage = multer.diskStorage({
  destination: 'public/',
  filename: (req, file, cb) => {
    const id = Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
    cb(null, `transcript-${id}.html`);
  }
});
const upload = multer({ storage });

app.post('/upload', upload.single('transcript'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Arquivo não enviado.' });
  const url = `${req.protocol}://${req.get('host')}/${req.file.filename}`;
  res.json({ url });
});

app.use(express.static('public'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Transcript server rodando na porta ${PORT}`));