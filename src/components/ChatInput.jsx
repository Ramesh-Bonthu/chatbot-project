import { useState } from 'react';
import { Chatbot } from 'supersimpledev';
import loading from './../assets/loading-spinner.gif';

export function ChatInput({chatMessages,setChatMessages}){

  const [inputText,setInputText] = useState('');

  function saveInputText(event){
    setInputText(event.target.value);
  }

  async function sendMessage(){

    setInputText('');

    const newChatMessages = [
      ...chatMessages,
      {
        message:inputText,
        sender:"user",
        id:crypto.randomUUID()
      }
    ];

    setChatMessages([
      ...newChatMessages,
      {
        message:<img src={loading} className='loading-spinner' />,
        sender:"robot",
        id:crypto.randomUUID()
      }
    ]);

    const response = await Chatbot.getResponseAsync(inputText);
    setChatMessages([
      ...newChatMessages,
      {
        message:response,
        sender:"robot",
        id:crypto.randomUUID()
      }
    ]);
  }
  return (
    <div className = "chat-input-container">
      <input 
        type="text" 
        className = "chat-input"
        placeholder="Send a message to Chatbot" 
        size="30" 
        onChange = {saveInputText}
        value = {inputText}
      />
      <button onClick={sendMessage}
        className = "send-button"
      >Send</button>  
    </div>
  );
}