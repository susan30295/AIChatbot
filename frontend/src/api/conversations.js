import axios from 'axios';

// 假設後端 API 的基礎 URL
const baseUrl = '/api'; 

export const getConversations = async () => {
    try {
        const url = `${baseUrl}/conversations`;
        const response = await axios.get(url);
        // 假設後端直接回傳對話陣列
        return response.data.data; 

    } catch (error) {
        console.error('[Get Conversations Failed]:', error);
        return []; // 失敗時回傳空陣列
    }
};
export const createConversation = async () => {
    try {
        const url = `${baseUrl}/conversations`;
        // 使用 POST 請求，告知後端創建一個新的對話
        const response = await axios.post(url, {}); 

        // 假設後端回傳新的對話物件
        return response.data.data; 

    } catch (error) {
        console.error('[Create Conversation Failed]:', error.response ? error.response.data : error.message);
        throw new Error('創建新對話失敗');
    }
};