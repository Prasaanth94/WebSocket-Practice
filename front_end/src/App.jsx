import { useState } from 'react'

import './App.css'

function App() {
  const [messages, setMessages] = useState([
    {id: 1, text: 'Welcome to the chat!'}
  ]);

  const [input, setInput] = useState('');

  const handleSend = () =>{
    if(input.trim() !== '') {
      const newMessage = {
        id: Date.now(),
        text: input
      };
      setMessages([...messages, newMessage]);
      setInput('');
    }
  };

  return (
    <>
    <div className='chat-container'>
      <h1 className='chat-title'>Simple Chat interface</h1>

      <div className='messages'>{messages.map(msg => (
        <div key={msg.id} className='message'>{msg.text}</div>
      ))}</div>
      <div className='input-area'>
        <input
        type="text"
        placeholder='Type a message...'
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className='input-box'
        onKeyDown={(e) => e.key === 'Enter' && handleSend()}/>
      </div>
      </div> 
    </>
  )
}

export default App
