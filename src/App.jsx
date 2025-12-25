import { useState} from 'react';
import { ChatInput } from './components/ChatInput';
import { ChatMessageComponent } from './components/ChatMessageComponent';
import './App.css';

function App() {
        const [chatMessages,setChatMessages] = useState([]);

        return (
          <div className="app-container">
            <ChatMessageComponent 
              chatMessages = {chatMessages}
            />
            <ChatInput 
              chatMessages = {chatMessages}
              setChatMessages = {setChatMessages}
            />
          </div>
        );
}

export default App
