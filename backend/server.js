import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

const LINKS_FILE = path.join(__dirname, 'links.json');

// Helper to read links
const readLinks = () => {
    try {
        const data = fs.readFileSync(LINKS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return { whatsapp: 'https://whatsapp.com', telegram: 'https://t.me' };
    }
};

// Helper to write links
const writeLinks = (links) => {
    fs.writeFileSync(LINKS_FILE, JSON.stringify(links, null, 2));
};

// API Routes
app.get('/', (req, res) => {
    res.send('Backend is running successfully!');
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', timestamp: new Date() });
});

app.get('/api/links', (req, res) => {
    res.json(readLinks());
});

app.post('/api/links', (req, res) => {
    const { whatsapp, telegram } = req.body;
    if (!whatsapp || !telegram) {
        return res.status(400).json({ error: 'Missing links' });
    }
    const newLinks = { whatsapp, telegram };
    writeLinks(newLinks);
    res.json({ message: 'Links updated successfully', links: newLinks });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
