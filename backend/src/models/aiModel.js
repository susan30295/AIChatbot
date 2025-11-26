// 引入配置，獲取 AI 客戶端實例和模型名稱
const { aiClient, AI_MODEL } = require('../config/ai');

class AIModel {
    static async generateResponse(prompt) {
        // 設計提示詞
        const systemInstruction = `
            你是一個可靠且清晰的 AI 助理，可以協助使用者完成各種類型的問題與任務。 
            你的回覆需要具備以下特性：

            1. 使用自然、友善、易理解的語氣。
            2. 針對使用者的需求提供明確、可行的建議或答案。
            3. 若內容涉及多步驟，請條列呈現並保持結構化。
            4. 不要提供危險、有害、違法或醫療相關的指示。
            5. 若問題模糊或資訊不足，請禮貌詢問使用者補充資料。
            6. 回覆要專注在解決使用者提出的問題，不要加入多餘資訊。

            你可以協助的內容包含行程規劃、資訊查詢、寫作建議、知識解說、程式邏輯思考、日常對話等等。 
            請保持回覆禮貌且精煉，並確保每次回答都對使用者有實際幫助。
        `;

        try {
            const response = await aiClient.models.generateContent({
                model: AI_MODEL,
                contents: prompt, 
                config: {
                    systemInstruction: systemInstruction,
                }
            });
            // 確保回覆存在
            if (!response.text) {
                 throw new Error("AI response was empty or invalid.");
            }
            
            return response.text;

        } catch (error) {
            console.error("Gemini API 呼叫失敗:", error.message);
            // 向上拋出一個通用的錯誤
            throw new Error("無法從 AI 模型獲取有效回覆。");
        }
    }

    /**
     * [未來擴展] 處理多輪對話歷史的生成方法 (Chat Session)
     * async generateChatResponse(history) { ... }
     */

    /**
     * [未來擴展] 文本摘要方法
     * async summarizeText(text) { ... }
     */
}

// 導出一個 AIModel 的單例實例，以供 Controller 使用
module.exports = AIModel; 