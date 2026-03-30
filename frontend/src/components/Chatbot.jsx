import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleChatbot, addChatMessage } from '../store/slices/chatSlice';
import { generateAIResponse } from '../services/chatService';
import './Chatbot.css';

/**
 * Chatbot Component (Global)
 * 📌 Mục đích: Hỗ trợ user qua chat AI
 * 📍 Vị trí: Fixed bottom-right
 */
const Chatbot = () => {
  const dispatch = useDispatch();
  const { isOpen, messages } = useSelector(state => state.chat);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!inputValue.trim()) return;

    // Add user message
    dispatch(addChatMessage({
      sender: 'user',
      content: inputValue,
      timestamp: Date.now(),
    }));

    setInputValue('');
    setIsLoading(true);

    // Simulate AI response delay
    setTimeout(async () => {
      const response = await generateAIResponse(inputValue);
      dispatch(addChatMessage({
        sender: 'bot',
        content: response,
        timestamp: Date.now(),
      }));
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="chatbot">
      {/* Chat Button */}
      <button
        className="chatbot__toggle"
        onClick={() => dispatch(toggleChatbot())}
        title="Mở chat"
      >
        <i className="fas fa-comment-dots"></i>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot__window">
          {/* Header */}
          <div className="chatbot__header">
            <div className="chatbot__header-info">
              <div className="chatbot__avatar">
                <i className="fas fa-robot"></i>
              </div>
              <div>
                <p className="chatbot__name">EduDoc AI</p>
                <p className="chatbot__status">Đang trực tuyến</p>
              </div>
            </div>
            <button
              className="chatbot__close"
              onClick={() => dispatch(toggleChatbot())}
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          {/* Messages */}
          <div className="chatbot__messages">
            {messages.length === 0 && (
              <div className="chatbot__greeting">
                <p>Chào bạn! 👋</p>
                <p>Mình có thể giúp gì cho việc học tập của bạn hôm nay?</p>
              </div>
            )}

            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`chatbot__message chatbot__message--${msg.sender}`}
              >
                <p className="chatbot__message-text">{msg.content}</p>
              </div>
            ))}

            {isLoading && (
              <div className="chatbot__message chatbot__message--bot">
                <div className="chatbot__typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form className="chatbot__form" onSubmit={handleSendMessage}>
            <input
              type="text"
              className="chatbot__input"
              placeholder="Hỏi EduDoc AI..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
            />
            <button
              type="submit"
              className="chatbot__send"
              disabled={isLoading || !inputValue.trim()}
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
