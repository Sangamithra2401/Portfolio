const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let db;
(async () => {
  try {
    db = await mysql.createPool({
      host:     process.env.DB_HOST     || 'localhost',
      user:     process.env.DB_USER     || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME     || 'portfolio_db',
    });
    console.log('✅ MySQL connected');
  } catch (err) {
    console.warn('⚠️  MySQL not connected – running in demo mode');
    db = null;
  }
})();

const SEED = [
  { id:1, title:'Pharmacy Inventory Management System', description:'Backend system for inventory and medicine management with stock tracking, expiry alerts, and role-based access control.', technologies:['Java','Spring Boot','REST API','MySQL'], github_url:'https://github.com/Sangamithra2401/Pharmacy-inventory-management-system' },
  { id:2, title:'Elementum', description:'Responsive UI/UX prototypes using Figma with modern layouts, clean visual hierarchy and user-focused interaction design.', technologies:['Figma','UI/UX','Prototyping'], github_url:'https://github.com/Sangamithra2401/elementum' },
  { id:3, title:'Mini Healthcare Support Web App', description:'A responsive healthcare website providing health information, appointment details, and support resources.', technologies:['HTML5','CSS3','JavaScript'], github_url:'https://github.com/Sangamithra2401/Mini-healthcare-support-web-app' },
  { id:4, title:'Calculator Application', description:'Functional calculator with keyboard support, calculation history and a clean responsive design.', technologies:['HTML5','CSS3','JavaScript'], github_url:'https://github.com/Sangamithra2401/calculator' },
  { id:5, title:'Tic-Tac-Toe Game', description:'Interactive two-player game with dynamic gameplay, win detection, score tracking, and smooth animations.', technologies:['HTML5','CSS3','JavaScript'], github_url:'https://github.com/Sangamithra2401/Tic-Tac-Toe' }
];

function parse(row) {
  return { ...row, technologies: typeof row.technologies === 'string' ? JSON.parse(row.technologies) : row.technologies };
}

app.get('/api/health', (req, res) => res.json({ status: 'ok', db: db ? 'connected' : 'demo mode' }));

app.get('/api/projects', async (req, res) => {
  try {
    if (!db) return res.json(SEED);
    const [rows] = await db.query('SELECT * FROM projects ORDER BY id ASC');
    res.json(rows.map(parse));
  } catch { res.status(500).json({ error: 'Failed' }); }
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ error: 'All fields required' });
  try {
    if (db) await db.query('INSERT INTO contacts (name,email,message) VALUES (?,?,?)', [name, email, message]);
    console.log(`📧 Message from ${name} <${email}>`);
    res.json({ success: true });
  } catch { res.status(500).json({ error: 'Failed' }); }
});

app.listen(PORT, () => {
  console.log(`🚀 Portfolio API running at http://localhost:${PORT}`);
  console.log(`   Health:   http://localhost:${PORT}/api/health`);
  console.log(`   Projects: http://localhost:${PORT}/api/projects`);
});
