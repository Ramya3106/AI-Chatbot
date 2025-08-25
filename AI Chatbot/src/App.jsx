
import React, { useState } from 'react';
import DoorAnimation from './DoorAnimation';
import StartChatButton from './StartChatButton';
import ChatInterface from './ChatInterface';
import './App.css';

// Dummy AI API function (replace with real API call)
const fetchAIResponse = async (userMessage) => {
  // Simulate API delay
  await new Promise(res => setTimeout(res, 800));
  return `AI: You said "${userMessage}"`;
};

const App = () => {
  const [doorOpen, setDoorOpen] = useState(false);
  const [doorClosed, setDoorClosed] = useState(false);
  const [chatStarted, setChatStarted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const handleStartChat = () => {
    setDoorOpen(true);
    setTimeout(() => setChatStarted(true), 1200); // Animation duration
  };

  const handleSend = async (msg) => {
    setMessages(prev => [...prev, { sender: 'user', text: msg }]);
    setInput('');
    if (!doorClosed) setDoorClosed(true); // Close door after first message
    const aiReply = await fetchAIResponse(msg);
    setMessages(prev => [...prev, { sender: 'ai', text: aiReply }]);
  };

  return (
    <div className="app-container">
      <DoorAnimation
        isOpen={doorOpen && !doorClosed}
        isClosed={doorClosed}
        ariaLabel={doorClosed ? 'Session is private and secure' : 'Welcome, door is open'}
      />
      {!chatStarted && (
        <div className="centered">
          <StartChatButton onClick={handleStartChat} />
        </div>
      )}
      {chatStarted && (
        <ChatInterface
          messages={messages}
          onSend={handleSend}
          input={input}
          setInput={setInput}
        />
      )}
      {doorClosed && (
        <div className="privacy-indicator" aria-live="polite">
          <span role="img" aria-label="Session secured">🔒</span> Session is private
        </div>
      )}
    </div>
  );
};

export default App;
