const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');

// RESTful API 設計: /api/messages 是資源的集合

// 獲取所有 (GET /api/messages)
router.get('/', messageController.getAllMessages);

// POST /api/messages  -> 創建一條新訊息
router.post('/', messageController.createMessage);

// 其他 RESTful 路由，例如:
// GET /api/messages/:id -> 獲取單一訊息
// router.get('/:id', messageController.getMessageById);

// 測試 ai api
router.post('/ai', messageController.aiSendMessage);

module.exports = router;