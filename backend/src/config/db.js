const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,        // 從 .env 讀取
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD, // 從 .env 讀取密碼
  port: process.env.DB_PORT,
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};