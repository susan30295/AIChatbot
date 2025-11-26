const MessageModel = require('../models/messageModel');
const ConversationModel = require('../models/conversationModel');
const AIModel = require('../models/aiModel'); // 引入 AI Model

// 實現 GET /api/messages
exports.getAllMessages = async (req, res) => {
  try {
    const messages = await MessageModel.findAll();
    // 200 OK
    res.status(200).json({ status: 'success', data: messages });
  } catch (error) {
    console.error('Error fetching messages:', error);
    // 500 Internal Server Error
    res.status(500).json({ status: 'error', message: '無法獲取訊息列表' });
  }
};

// 實現 POST /api/messages
exports.createMessage = async (req, res) => {
  // 從請求體獲取數據，包括可能的 conversationId
  let { conversationId, role, content } = req.body;
  // 驗證基本數據
  if (!role || !content) {
      return res.status(400).json({ status: 'error', message: '缺少 role 或 content 欄位' });
  }
  try {
    if (!conversationId) {
      // 情況一：這是新的對話
      console.log('Detected new conversation, creating conversation record...');
      // 1. 創建新的 Conversation (Model 返回 { id: 新ID })
      const newConversation = await ConversationModel.create(); 
      // 2. 更新 ID，讓 MessageModel 使用
      conversationId = newConversation['id']; 
    }
    // 情況二：創建訊息（無論 ID 是新的還是舊的）
    const newMessage = await MessageModel.create(conversationId, role, content);
    // 3. 呼叫 AI API 產生回應
    console.log(`Calling AI for response to: "${content.substring(0, 30)}..."`);
    const aiResponseText = await AIModel.generateResponse(content); 
    // 4. 創建 AI 訊息 (Assistant Message) 並儲存
    const assistantRole = 'assistant';
    const assistantMessage = await MessageModel.create(
        conversationId, 
        assistantRole, 
        aiResponseText
    );
    // 5. 成功回傳 (返回使用者訊息和 AI 回覆)
    res.status(201).json({ 
        status: 'success', 
        message: '訊息與 AI 回覆已成功創建',
        userMessage: newMessage,            // 返回使用者發送的訊息
        assistantMessage: assistantMessage,  // 返回 AI 的回覆訊息
        conversationId: conversationId    // 如果是新的對話，回傳 ID
    });
  } catch (error) {
    console.error('Error creating message:', error);
    res.status(500).json({ status: 'error', message: '創建訊息失敗' });
  }
};

exports.aiSendMessage = async (req, res) => {
  let { conversationId, role, content } = req.body;
  try {
    // 1. 呼叫 AI Model
    const aiResponseText = await AIModel.generateResponse(content); 
    
    // 2. 終止請求並發送 JSON 響應
    return res.status(200).json({ 
        status: 'success',
        ai_response: aiResponseText 
    });

  } catch (error) {
    console.error('AI Test Error:', error.message);
    // 3. 確保錯誤發生時也能回覆給客戶端
    return res.status(500).json({ 
        status: 'error', 
        message: 'AI Model 呼叫失敗',
        detail: error.message
    });
  }
}