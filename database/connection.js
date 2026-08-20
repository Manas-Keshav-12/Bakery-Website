// Future MySQL connection module
// This file is prepared for future database integration.
// The visual prototype does NOT require a working database.

/*
const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'bake_a_tude',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
*/

// Placeholder export — replace with the MySQL pool above when ready
module.exports = {
  notImplemented: true,
  message: 'MySQL connection not yet implemented. Using data/ files for the visual prototype.'
};
