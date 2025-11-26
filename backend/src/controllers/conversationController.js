const ConversationModel = require('../models/conversationModel');

// 實現 GET /api/conversations
exports.getAllConversations = async (req, res) => {
  try {
    const conversations = await ConversationModel.findAll();
    // 200 OK
    res.status(200).json({ status: 'success', data: conversations });
  } catch (error) {
    console.error('Error fetching conversations:', error);
    // 500 Internal Server Error
    res.status(500).json({ status: 'error', conversation: '無法獲取對話列表' });
  }
};

exports.getConversationMessages = async (req, res) => {
    // 1. 獲取 URL 參數 
    const conversationId = req.query.conversationId;; 

    // 簡單的驗證
    if (!conversationId || isNaN(conversationId)) {
        return res.status(400).json({ status: 'error', message: '無效的對話 ID' });
    }

    try {
        // 2. 調用 Model 獲取數據
        const messages = await ConversationModel.findMessagesByConversation(conversationId);
        
        // 3. 處理回應 (200 OK)
        res.status(200).json({ status: 'success', data: messages });
        
    } catch (error) {
        console.error('Error fetching conversation messages:', error);
        res.status(500).json({ status: 'error', message: '無法獲取訊息列表' });
    }
};

// 實現 POST /api/conversations
exports.createConversation = async (req, res) => {
  try {
    const newConversation = await ConversationModel.create();
    // 201 Created
    res.status(201).json({ status: 'success', data: newConversation });
  } catch (error) {
    console.error('Error creating conversation:', error);
    res.status(500).json({ status: 'error', conversation: '創建對話失敗' });
  }
};
// DELETE /api/conversations
exports.deleteConversation = async (req, res) => {
    // 1. 獲取 URL 參數 (這是關鍵！)
    const conversationId = req.query.id; 

    // 簡單的驗證
    if (!conversationId || isNaN(conversationId)) {
        return res.status(400).json({ status: 'error', message: '無效的對話 ID' });
    }

    try {
        const conversations = await ConversationModel.delete(conversationId);
        // 200 OK
        res.status(200).json({ status: 'success', data: conversations });
    } catch (error) {
        console.error('Error fetching conversations:', error);
        // 500 Internal Server Error
        res.status(500).json({ status: 'error', conversation: '無法刪除對話列表' });
    }
}