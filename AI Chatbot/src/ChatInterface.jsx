import React, { useRef, useEffect } from 'react';

const ChatInterface = ({ messages, onSend, input, setInput }) => {
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="chat-interface" role="region" aria-label="Chat conversation">
      <div className="messages">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`message ${msg.sender}`}
            aria-label={msg.sender === 'user' ? 'Your message' : 'AI response'}
          >
            {msg.text}
          </div>
        ))}
      </div>
      <form
        className="chat-form"
        onSubmit={e => {
          e.preventDefault();
          if (input.trim()) onSend(input);
        }}
        aria-label="Send message"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          aria-label="Type your message"
        />
        <button type="submit" aria-label="Send">Send</button>
      </form>
    </div>
  );
};

export default ChatInterface;
