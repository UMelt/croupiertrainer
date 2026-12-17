import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const localPath = path.join(__dirname, 'dissertation.db');
const centralPath = path.join(__dirname, 'central.db');
const sessionsPath = path.join(__dirname, 'sessions.db');

const db = new (sqlite3.verbose()).Database(localPath, (err) => {
    if (err) {
        console.error('Could not open database:', err.message);
    } else {
        console.log('Connected to SQLite at', localPath);
    };
});

db.serialize(() => {
    db.run('PRAGMA foreign_keys = ON');

    db.run('ATTACH DATABASE ? AS central', [centralPath]);
    db.run('ATTACH DATABASE ? AS sessions', [sessionsPath]);

    db.run(`
        CREATE TABLE IF NOT EXISTS central.locations (
            id    INTEGER PRIMARY KEY AUTOINCREMENT,
            name  TEXT NOT NULL UNIQUE
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS admins (
            id           INTEGER PRIMARY KEY AUTOINCREMENT,
            location_id  INTEGER NOT NULL UNIQUE,
            name         TEXT NOT NULL,
            email        TEXT NOT NULL UNIQUE,
            phone        TEXT
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id           INTEGER PRIMARY KEY AUTOINCREMENT,
            employee_id  TEXT NOT NULL UNIQUE,
            password     TEXT NOT NULL,
            name         TEXT NOT NULL,
            parent_id    INTEGER NOT NULL REFERENCES admins(id),
            prog1        REAL NOT NULL DEFAULT 0,
            prog2        REAL NOT NULL DEFAULT 0,
            prog3        REAL NOT NULL DEFAULT 0
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS picturebets_stats (
            employee_id     TEXT NOT NULL REFERENCES users(employee_id),
            difficulty      INTEGER NOT NULL DEFAULT 0,
            pattern         TEXT NOT NULL,
            total_time      REAL NOT NULL DEFAULT 0,
            times_completed INTEGER NOT NULL DEFAULT 0,
            UNIQUE (employee_id, pattern)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS sessions.sessions (
            token       TEXT PRIMARY KEY,
            employee_id TEXT NOT NULL,
            date        TEXT NOT NULL,
            expires     TEXT NOT NULL
        )
    `);




    // TESTING PURPOSES, user password is hash of 'test'
    // db.run(`
    //     INSERT INTO central.locations (name) VALUES (?)`, ["Liverpool"]
    // );

    // db.run(`
    //     INSERT INTO admins (location_id, name, email) VALUES (?, ?, ?)`,
    //     [1, "Simon Garfunkel", "123456789"]
    // );

    // db.run(`
    //     INSERT INTO users (employee_id, password, name, parent_id) VALUES (?, ?, ?, ?)`,
    //     [201791990, "$2b$12$C23g/SdSRtobuJBEPcCcJOnPuqPFPJtA6jqup3MpY1qbkNkmmS.XS", "Adam Harrison", 1],
    // );



});

export default db;