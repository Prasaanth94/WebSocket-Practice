import { useState, useRef, useEffect } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState([
    { id: Date.now(), text: 'Welcome to the chat!' }
  ]);
  const [input, setInput] = useState('');
  
  // Use ref to keep WebSocket instance
  const ws = useRef(null);

  // Initialize WebSocket connection on mount
  useEffect(() => {
    ws.current = new WebSocket('ws://localhost:8000');

    ws.current.onopen = () => {
      console.log('WebSocket connected');
    };

    ws.current.onmessage = (event) => {
      // Add incoming message to messages list
      setMessages(prev => [
        ...prev, { id: Date.now(), text: event.data }
      ]);
    };

    ws.current.onerror = (e) => {
      console.error('WebSocket error:', e);
    };

    ws.current.onclose = () => {
      console.log('WebSocket closed');
    };

    // Cleanup on component unmount
    return () => {
      ws.current.close();
    };
  }, []);

  const handleSend = () => {
    if (input.trim() === '') return;

    // Send message via WebSocket
    ws.current.send(input);
    // Optionally, add your own message to the chat
    setMessages(prev => [
      ...prev,
      { id: Date.now(), text: `You: ${input}` }
    ]);
    setInput('');
  };

  return (
    <div className="chat-container">
      <h1>React WebSocket Chat</h1>

      {/* Messages list */}
      <div className="messages">
        {messages.map(msg => (
          <div key={msg.id}>{msg.text}</div>
        ))}
      </div>

      {/* Input and send button */}
      <div className="input-area">
        <input
          type="text"
          placeholder="Type message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="input-box"
        />
        <button onClick={handleSend} className="send-button">Send</button>
      </div>
    </div>
  );
}

export default App;
