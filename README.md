📌 AI Chatbot — Fullstack Project
這是一個簡易版本的 AI Chatbot Web App，模擬 ChatGPT 的基本聊天功能。
使用者可以建立多個對話、發送訊息、查看歷史紀錄，AI 回覆將同步寫入資料庫。
本專案採用：
React （前端）
Express + Node.js（後端）
PostgreSQL（pgAdmin）（資料庫）
Gemini Chat Completion API（AI 回覆）

🚀 功能簡介（Features）
建立多個聊天對話（Conversation）
顯示所有對話列表
查看單一對話所有訊息
使用者送出訊息後，後端會自動呼叫 AI API
AI 回覆會寫回資料庫
聊天 UI（左側列表、右側訊息泡泡）
刷新頁面後仍可看到所有歷史紀錄

🧩 系統架構（Architecture）
架構流程：
React 前端發送請求（例如：新增訊息）
Express API 接收請求 → 寫入資料庫
後端呼叫 Gemini API 取得 AI 回覆
後端把 AI 回覆再寫入資料庫
前端更新畫面顯示對話

🛠 技術棧（Tech Stack）
Frontend
    React (CRA)
    Axios
Backend
    Node.js
    Express
    pg + pgAdmin
    dotenv
    Database
    PostgreSQL
    pgAdmin GUI
AI API
    Gemini Chat Completion API

📦 專案結構（Project Structure）
ai-chatbot/
  backend/
    src/
      routes/
      controllers/
      db/
    .env 
    package.json
  frontend/
    src/
    package.json
  .gitignore
  README.md

⚙️ 安裝與啟動方式（Installation & Run）
📍 1. 後端 Backend
安裝套件
    cd backend
    npm install
建立 .env（手動建立）
    AI_API_KEY=你的key
    DB_HOST=localhost
    DB_PORT=5432
    DB_USER=postgres
    DB_PASSWORD=你的密碼
    DB_DATABASE=aichatbot
啟動後端
    npm run dev
📍 2. 前端 Frontend
    cd frontend
    npm install
    npm start
🔌 API 文件（RESTful API Docs）
➤ 建立對話
POST /api/conversations
➤ 取得對話列表
GET /api/conversations
➤ 取得對話所有訊息
GET /api/conversations/messages?id=1
➤ 建立訊息＋AI 回覆
POST /api/messages
Body:
{
  "conversationId": 1,
  "content": "Hello"
}
Response：
{
  userMessage: {...},
  assistantMessage: {...}
}
🗄 資料庫 Schema
conversations
| Column     | Type      | Description |
| ---------- | --------- | ----------- |
| id         | SERIAL PK | 流水號       |
| title      | TEXT      | 對話標題      |
| createTime | TIMESTAMP | 建立時間      |
| updateTime | TIMESTAMP | 更新時間      |

messages
| Column          | Type                     | Description |
| --------------- | ------------------------ | ----------- |
| id              | SERIAL PK                | 流水號       |
| conversationId  | INT FK                   | 所屬對話      |
| role            | ENUM('user','assistant') | 角色         |
| content         | TEXT                     | 訊息內容      |
| createTime      | TIMESTAMP                | 建立時間      |
| updateTime      | TIMESTAMP                | 更新時間      |

🎥 Demo 操作流程
    打開頁面 → 新增一個對話
    點進對話 → 輸入訊息
    前端送給後端 → 後端寫入 user message
    後端呼叫 AI API → 寫入 assistant message
    畫面更新顯示 AI 回覆
    pgAdmin → 兩筆訊息被寫入資料庫
刷新頁面 → 歷史訊息仍在
✔️ 專案狀態（Project Status）
    ✔️ React UI 基礎
    ✔️ Express API
    ✔️ PostgreSQL schema
    ✔️ AI API 串接
