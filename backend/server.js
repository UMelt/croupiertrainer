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

    db.get('SELECT password FROM users WHERE employee_id = ?', 
        [employee_id], 
        async (err, row) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (!row || !(await bcrypt.compare(password, row.password))) {
                return res.status(401).json({ error: 'Invalid employee number or password' });
            }
            const token = crypto.randomBytes(32).toString('hex');
            recordToken(employee_id, token);
            res.json({ token });
        }
    );
});





//get and set picture bet data routes

app.post('/stats/picturebets/record', requireLogin, (req, res) => {
        const entries = Object.entries(req.body.stats || {});

        if (entries.length === 0) {
            return res.json({ok: true});
        }

        try{
            db.run(`BEGIN`);
            for (const [pattern, data] of entries){
                db.run(`
                    INSERT INTO picturebets_stats (employee_id, pattern, total_time, times_completed) VALUES (?, ?, ?, ?)
                    
                    ON CONFLICT (employee_id, pattern) DO UPDATE SET total_time = total_time + excluded.total_time, times_completed = times_completed + excluded.times_completed`,
                    [req.employeeId, pattern, data.totalTime, data.timesCompleted]);
            }
            db.run(`COMMIT`);
            res.json({ok: true});
        } catch (err) {
            db.run('ROLLBACK').catch(() => {});
            res.status(500).json({ error: err.message });
        }
});

app.post('/stats/picturebets', requireLogin, (req, res) => {
    const employeeId = req.employeeId;

    db.all(`SELECT * FROM picturebets_stats WHERE employee_id = ?`, [employeeId], (err, rows) => {
        if (err) {
            return res.status(500).json({error: err.message});
        }
        return res.json(rows);
    });
})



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