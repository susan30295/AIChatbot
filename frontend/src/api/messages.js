import axios from 'axios';

// 假設後端 API 的基礎 URL
const baseUrl = '/api';

/**
 * 呼叫後端 API 取得特定對話的歷史訊息 (使用 URL Query Params)
 * @param {number | null} conversationId - 對話 ID，如果提供，將作為 Query Param 傳遞
 * @returns {Promise<Array<object>>} - 包含歷史訊息的陣列
 */
export const getMessages = async (conversationId = null) => {
    try {
        let url = `${baseUrl}/conversations/messages`;

        // 💡 使用 URL 查詢參數 (?conversationId=123) 來傳遞 ID
        // 這是 GET 請求傳遞查詢條件的標準方法
        if (conversationId) {
            url = `${url}?conversationId=${conversationId}`;
        }

        const response = await axios.get(url);
        // 假設後端回傳格式為 { status: 'success', data: [...] }
        return response.data.data;

    } catch (error) {
        console.error('[Get Messages Failed]:', error);
        throw new Error('無法取得歷史訊息');
    }
};


/**
 * 呼叫後端 API 發送新訊息 (使用 Request Body)
 * @param {object} messageData - 包含 conversationId, role, content 的物件
 * @returns {Promise<object>} - 後端返回的結果，包含用戶訊息和 AI 回覆
 */
export const sendMessage = async (messageData) => {
    try {
        const url = `${baseUrl}/messages`;
        
        // 使用 POST 請求，將 messageData 放入請求體 (body)
        const response = await axios.post(url, messageData);

        // 假設後端回傳格式為 { status: 'success', userMessage: {...}, assistantMessage: {...} }
        return response.data;

    } catch (error) {
        console.error('[Send Message Failed]:', error.response ? error.response.data : error.message);
        throw new Error('訊息發送失敗');
    }
};