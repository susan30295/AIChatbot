// 1. 引入必要的模組
// 建議使用 dotenv 讀取環境變數
// 如果沒安裝 => npm install dotenv
require('dotenv').config();
const cors = require('cors');
const express = require('express');
// 引入資料庫配置，用於啟動時測試連線
const db = require('./src/config/db'); 
// 引入定義的訊息路由
const messageRoutes = require('./src/routes/messageRoutes'); 
const conversationRoutes = require('./src/routes/conversationRoutes'); 

const app = express();
const port = process.env.PORT || 3000;
app.use(cors({
    origin: 'http://localhost:3000', 
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true 
}));

// 2. 設定中介軟體 (Middleware)
// 啟用 JSON 請求的解析，用於處理 POST/PUT 請求的資料
app.use(express.json());

// 3. 核心路由設置
// 所有與 messages 資源相關的路由都放在 /api/messages 下
// 所有與 conversations 資源相關的路由都放在 /api/conversations 下
app.use('/api/messages', messageRoutes); 
app.use('/api/conversations', conversationRoutes); 

// 4. 啟動伺服器
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)

  // 啟動時測試資料庫連線
  db.query('SELECT NOW()')
    .then(() => console.log('✅ PostgreSQL Connected!'))
    .catch(err => console.error('❌ PostgreSQL Connection Failed!', err.stack));
})
