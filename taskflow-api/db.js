const mysql = require('mysql2/promise');

// Pool de connexions vers la base taskflow.
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  // Les DATETIME sont renvoyés en texte ("2026-11-02 09:00:00") plutôt qu'en objets Date.
  dateStrings: true,
});

module.exports = pool;
