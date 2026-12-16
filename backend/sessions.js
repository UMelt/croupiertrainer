import db from './db/db.js';


export function recordToken(employee_id, token) {
    const now = new Date();
    const dateNow = now.toISOString();
    const expires = new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString();

    db.run(`INSERT INTO sessions.sessions (employee_id, token, date, expires) VALUES (?, ?, ?, ?)`,
        [employee_id, token, dateNow, expires],
    );
}

export function checkToken(token) {
    return new Promise((resolve, reject) => {
        db.get(
            'SELECT employee_id FROM sessions WHERE token = ? AND expires > ?',
            [token, new Date().toISOString()],
            (err, row) => {
                if (err) return reject(err);
                resolve(row ? row.employee_id : null);
            }
        );
    });
}

export function expireTokens(){
    const now = new Date().toISOString();
    db.run(`DELETE FROM sessions.sessions WHERE expires <= ?`, [now]);
}