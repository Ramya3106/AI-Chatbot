import React from 'react';

const StartChatButton = ({ onClick }) => (
  <button
    className="start-chat-btn"
    onClick={onClick}
    aria-label="Start Chat"
  >
    Start Chat
  </button>
);

export default StartChatButton;
