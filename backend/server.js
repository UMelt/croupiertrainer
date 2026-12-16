import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './db/db.js';
import { recordToken, checkToken, expireTokens } from './sessions.js';

import bcrypt from 'bcryptjs';
import crypto from 'crypto';





const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend'), { index: 'login.html' }));



async function requireLogin(req, res, next) {
    const token = req.headers.authorization;
    const employeeId = await checkToken(token);

    if (!employeeId) {
        return res.status(401).json({ error: 'Not logged in' });
    }

    req.employeeId = employeeId;
    next();
}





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
        recordToken(employee_id, token);
        res.json({ token });
    });
});

//simple session route just to check for a valid token upon login

app.post('/session', requireLogin, (req, res) => res.json({ok: true}));










app.get('/', (req, res) => {
    res.redirect('../frontend/login.html');
});

expireTokens();
setInterval(expireTokens, 30 * 60 * 1000);

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});