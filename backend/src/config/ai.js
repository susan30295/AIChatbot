const { GoogleGenAI } = require('@google/genai');

const apiKey = process.env.AI_API_KEY;
const aiClient = new GoogleGenAI({ 
    apiKey: apiKey 
});
const AI_MODEL = "gemini-2.5-flash";
// 驗證
if (!process.env.AI_API_KEY) {
    console.error("🚨 警告: AI_API_KEY 未設定，AI 服務將會失敗。");
}

module.exports = { 
    aiClient, 
    AI_MODEL 
};