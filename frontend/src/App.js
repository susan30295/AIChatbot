import logo from './logo.svg';
import './App.css';

import ChatPage from './components/ChatPage'; // 引入新建的 ChatPage

function App() {
  return (
    <div className="App">
      {/* 渲染 ChatPage 元件 */}
      <ChatPage />
    </div>
  );
}

export default App;
