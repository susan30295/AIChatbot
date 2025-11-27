import React, { useState, useEffect, useRef } from 'react';
import { getMessages, sendMessage } from '../api/messages';
import { getConversations, createConversation } from '../api/conversations';
/**
 * ChatPage 元件：包含聊天介面的主要結構
 *
 * 這個元件負責呈現：訊息列表、輸入框和送出按鈕。
 */
function ChatPage() {
    const [conversationId, setConversationId] = useState(1);
    // 1. 建立 messages 狀態
    const [messages, setMessages] = useState([]);
    const messageListRef = useRef(null);
    const [conversations, setConversations] = useState([]);
    // 新增一個載入狀態
    const [isLoading, setIsLoading] = useState(true);
    // 2. 建立 inputValue 狀態
    // 綁定輸入框內容，初始值為空字串
    const [inputValue, setInputValue] = useState('');
    const [isAITyping, setIsAITyping] = useState(false);
    useEffect(() => {
        console.log(conversations)
    }, [conversations])
    useEffect(() => {
        // 定義一個非同步函數來執行數據獲取
        const fetchMessages = async () => {
            try {
                setIsLoading(true); // 開始載入

                // 呼叫 API，並傳入 conversationId
                const historyMessages = await getMessages(conversationId);

                // 檢查回傳是否為陣列，然後更新狀態
                if (Array.isArray(historyMessages)) {
                    setConversationId(historyMessages[0].conversationId || null);
                    setMessages(historyMessages[0].messages);
                } else {
                    // 處理 API 回傳非預期格式的情況
                    console.error("API 回傳格式錯誤:", historyMessages);
                    setMessages([]);
                }
                setTimeout(() => scrollToBottom(), 50);
            } catch (error) {
                console.error('載入歷史訊息失敗:', error);
                // 即使失敗也設定為空陣列
                setMessages([]);
            } finally {
                setIsLoading(false); // 結束載入
            }
        };
        fetchMessages();
        // 依賴陣列為空 []：表示這個 useEffect 只會在元件「第一次載入」時執行一次
    }, [conversationId]); // 放入 conversationId，確保 ID 改變時會重新載入
    useEffect(() => {
        const fetchConversations = async () => {
            try {
                setIsLoading(true);

                // 1. 載入對話列表
                const conversationsList = await getConversations();
                setConversations(conversationsList);

                // 💡 決定要載入的對話 ID
                let targetId = conversationId;
                if (!targetId && conversationsList.length > 0) {
                    // 如果沒有選定的對話，預設選擇列表中的第一筆
                    targetId = conversationsList[0].id;
                }
            } catch (error) {
                console.error('載入資料失敗:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchConversations();
        setTimeout(() => scrollToBottom(), 50);
    }, [conversationId]);
    const handleConversationClick = (id) => {
        // 只有點擊到不同的對話 ID 時才重新設定，觸發 useEffect 重新載入訊息
        if (id !== conversationId) {
            setConversationId(id);
        }
    };
    const handleInputChange = (event) => {
        // 當使用者在輸入框輸入時，更新 inputValue 狀態
        setInputValue(event.target.value);
    };
    const handleSendClick = async () => { // 🚨 設為 async 函數
        if (inputValue.trim() === '' || isAITyping) {
            return;
        }
        const userContent = inputValue.trim();
        const tempId = Date.now(); // 暫時 ID
        // 1. 立即創建用戶訊息並顯示在畫面上 (Optimistic Update)
        const newUserMessage = {
            id: tempId,
            role: "user",
            content: userContent,
        };
        // 清空輸入框
        setInputValue('');
        // 更新前端 messages 狀態
        setMessages(prevMessages => [...prevMessages, newUserMessage]);
        // 啟用 AI 正在打字狀態
        setIsAITyping(true);
        try {
            // 2. 準備發送給後端的數據
            const messageData = {
                conversationId: conversationId,
                role: 'user', // 發送者角色
                content: userContent,
            };
            // 3. 呼叫後端 API
            const response = await sendMessage(messageData);
            // 4. 後端返回用戶和 AI 訊息，更新狀態
            if (response.userMessage && response.assistantMessage) {
                setMessages(prevMessages => [
                    ...prevMessages,
                    // 將後端返回的 AI 訊息加入陣列
                    response.assistantMessage
                ]);
            }
        } catch (error) {
            console.error("發送訊息與接收 AI 回覆失敗:", error.message);

            // 錯誤處理：通知用戶或從 messages 中移除剛才的 userMessage
            const errorId = Date.now() + 1;
            const errorMessage = {
                id: errorId,
                role: 'assistant',
                content: `[錯誤] 無法取得 AI 回覆: ${error.message}`
            };
            setMessages(prevMessages => [...prevMessages, errorMessage]);
        } finally {
            // 5. 無論成功或失敗，結束 AI 正在打字狀態
            setIsAITyping(false);
            setTimeout(() => scrollToBottom(), 50);
        }
    };
    // 輔助函數：按下 Enter 鍵時也觸發送出
    const handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            handleSendClick();
        }
    };
    const scrollToBottom = () => {
        if (messageListRef.current) {
            // 將滾動條設為最大高度
            messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
        }
    };
    const handleNewConversation = async () => {
        if (isLoading) return; // 防止重複點擊
        try {
            setIsLoading(true);
            const newConversation = await createConversation();
            if (newConversation && newConversation.id) {
                // 1. 將新的對話加入列表 (放在最前面)
                setConversations(prev => [newConversation, ...prev]);
                // 2. 切換到新的對話 (會觸發 useEffect 重新載入，訊息會是空的)
                setConversationId(newConversation.id);
            }
        } catch (error) {
            alert('無法創建新對話: ' + error.message);
        } finally {
            setIsLoading(false)
        }
    };
    return (
        <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
            <div style={{
                width: '250px',
                borderRight: '1px solid #ccc',
                padding: '10px',
                overflowY: 'auto',
                flexShrink: 0
            }}>
                <h2>對話紀錄</h2>
                <button
                    onClick={handleNewConversation}
                    style={{ marginBottom: '10px', padding: '8px', width: '100%' }}
                    disabled={isLoading}
                >
                    + 新增對話
                </button>
                {isLoading ? (
                    <p>載入中...</p>
                ) : conversations.length === 0 ? (
                    <p>無對話紀錄</p>
                ) : (
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {conversations.map((conv) => (
                            <li
                                key={conv.id}
                                onClick={() => handleConversationClick(conv.id)}
                                style={{
                                    padding: '10px',
                                    borderBottom: '1px solid #eee',
                                    cursor: 'pointer',
                                    backgroundColor: conv.id === conversationId ? '#e6f7ff' : 'transparent',
                                    borderRadius: '4px'
                                }}
                            >
                                {/* 顯示對話標題 */}
                                <strong>{conv.title || `對話 ${conv.id}`}</strong>
                                {/* 顯示最後更新時間（可格式化） */}
                                <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>
                                    {conv.createTime ? (() => {
                                        // 找到時區偏移符號 '+' 的位置
                                        const plusIndex = conv.createTime.indexOf('+');
                                        if (plusIndex === -1) {
                                            // 如果沒有時區，我們假設它只包含時間
                                            return conv.createTime.split('.')[0];
                                        }
                                        // 提取時間部分 (14:41:14.567853)
                                        const timeWithDecimal = conv.createTime.substring(0, plusIndex);
                                        // 移除毫秒/微秒部分，只保留 HH:MM:SS
                                        const timePart = timeWithDecimal.split('.')[0];
                                        // 2. 格式化輸出
                                        // 如果您只想要時:分
                                        const parts = timePart.split(':');
                                        return `${parts[0]}:${parts[1]}`; // 輸出 HH:MM
                                        // 如果您想要時:分:秒
                                        // return timePart; // 輸出 HH:MM:SS
                                    })() : 'N/A'}
                                </p>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            <div style={{
                flexGrow: 1, // 佔據剩餘空間
                padding: '10px',
                display: 'flex',
                flexDirection: 'column',
                maxWidth: '800px' // 給予一個最大寬度
            }}>
                {/* 1. 訊息顯示區 (Messages List) */}
                <div className="messages-list" ref={messageListRef} style={{
                    height: '400px', overflowY: 'scroll', borderBottom: '1px solid #eee', marginBottom: '10px'
                }}>
                    {isLoading ? (
                        <p style={{ textAlign: 'center', color: '#6c757d' }}>載入歷史訊息中...</p>
                    ) : messages.length === 0 ? (
                        <p style={{ textAlign: 'center', color: '#6c757d' }}>開始您的新對話吧！</p>
                    ) : (
                        // 渲染所有訊息
                        messages
                            .map((message) => (
                                // 根據 role 決定訊息的對齊方式和樣式
                                <div
                                    key={message.id}
                                    // 根據 message.role 來應用不同的 flex 樣式，模擬左右對齊
                                    style={{
                                        display: 'flex',
                                        justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start',
                                        margin: '10px 0',
                                    }}
                                >
                                    {/* 訊息泡泡 (Message Bubble) */}
                                    <div
                                        style={{
                                            maxWidth: '80%',
                                            padding: '8px 12px',
                                            borderRadius: '18px',
                                            // 根據 role 改變背景顏色
                                            backgroundColor: message.role === 'user' ? '#007bff' : '#f1f0f0',
                                            color: message.role === 'user' ? 'white' : 'black',
                                            // 讓使用者訊息在右邊，AI 訊息在左邊
                                        }}
                                    >
                                        {message.content}
                                    </div>
                                </div>
                            ))
                    )}
                </div>
                {/* 🚨 顯示 AI 正在打字狀態 🚨 */}
                {isAITyping && (
                    <div style={{ textAlign: 'left', margin: '10px 0' }}>
                        <div style={{ padding: '8px 12px', borderRadius: '18px', backgroundColor: '#e0f7fa' }}>
                            AI 正在輸入...
                        </div>
                    </div>
                )}
                {/* 2. 輸入與操作區 */}
                <div className="chat-input-area" style={{ display: 'flex' }}>

                    <input
                        type="text"
                        placeholder={isLoading ? "載入中，請稍候..." : "請輸入您的訊息..."} // 🚨 載入時禁用輸入
                        className="chat-input"
                        style={{ flexGrow: 1, padding: '8px', marginRight: '10px' }}
                        value={inputValue}
                        onChange={handleInputChange}
                        onKeyPress={handleKeyPress}
                        disabled={isLoading || isAITyping} // 🚨 載入時禁用輸入
                    />

                    <button
                        className="send-button"
                        style={{ padding: '8px 15px' }}
                        onClick={handleSendClick}
                        disabled={inputValue.trim() === '' || isLoading || isAITyping} // 🚨 載入時禁用送出
                    >
                        {isAITyping ? "等待回覆" : "送出"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ChatPage;