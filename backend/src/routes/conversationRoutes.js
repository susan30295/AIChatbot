const express = require('express');
const router = express.Router();
const conversationController = require('../controllers/conversationController');

// RESTful API 設計: /api/conversation 是資源的集合

// 獲取所有 (GET /api/conversation)
router.get('/', conversationController.getAllConversations);

// POST /api/conversation  -> 創建一個新對話
router.post('/', conversationController.createConversation);

// 其他 RESTful 路由，例如:
// GET /api/conversations/:id -> 獲取單一對話
// router.get('/:id', conversationController.getConversationById);

// 獲取單一對話所有訊息
router.get('/messages', conversationController.getConversationMessages);

// 刪除對話
router.delete('/', conversationController.deleteConversation);

module.exports = router;