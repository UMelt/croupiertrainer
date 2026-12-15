import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './db/db.js';

import bcrypt from 'bcryptjs';
import crypto from 'crypto';

const sessions = new Map();
// stores tokens in memory, store them in a database later on.




const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend'), { index: 'login.html' }));


// get all user
app.get('/users', (req, res) => {
    db.all('SELECT * FROM users', [], (err, rows) => {
        if (err) {
            return res.status(500).json({error: err.message});
        }
        res.json(rows);
    })
})




//login routes

app.post('/login', (req, res) => {
    const {employee_id, password} = req.body;

    db.get('SELECT password FROM users WHERE employee_id = ?', [employee_id], async (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row || !(await bcrypt.compare(password, row.password))) {
            return res.status(401).json({ error: 'Invalid employee number or password' });
        }
        const token = crypto.randomBytes(32).toString('hex');
        sessions.set(token, employee_id);
        res.json({ token });
    });
});










app.get('/', (req, res) => {
    res.redirect('../frontend/login.html');
});


app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});