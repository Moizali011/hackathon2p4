import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

const ChatInterface = ({ authToken }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [ws, setWs] = useState(null);
  const messagesEndRef = useRef(null);

  // Initialize WebSocket connection
  useEffect(() => {
    if (!authToken) return;

    const socket = new WebSocket(`${process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3000'}?token=${authToken}`);

    socket.onopen = () => {
      console.log('Connected to chatbot server');
      setIsConnected(true);

      // Send a welcome message
      setMessages(prev => [...prev, {
        id: Date.now(),
        text: "Hello! I'm your Todo Chatbot. You can ask me to add tasks, list your tasks, or mark tasks as complete.",
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      }]);
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      switch (data.type) {
        case 'chat_response':
          setMessages(prev => [...prev, {
            id: Date.now(),
            text: data.message,
            sender: 'bot',
            timestamp: new Date().toLocaleTimeString()
          }]);

          // Handle task updates
          if (data.taskUpdate) {
            handleTaskUpdate(data.taskUpdate);
          }
          break;

        case 'task_list':
          // Handle task list updates
          setMessages(prev => [...prev, {
            id: Date.now(),
            text: `You have ${data.tasks.length} tasks.`,
            sender: 'bot',
            timestamp: new Date().toLocaleTimeString()
          }]);
          break;

        case 'welcome':
          console.log('Received welcome message:', data.message);
          break;

        case 'error':
          setMessages(prev => [...prev, {
            id: Date.now(),
            text: `Error: ${data.message}`,
            sender: 'bot',
            timestamp: new Date().toLocaleTimeString()
          }]);
          break;

        default:
          console.log('Received unknown message type:', data);
      }
    };

    socket.onclose = () => {
      console.log('Disconnected from chatbot server');
      setIsConnected(false);
    };

    socket.onerror = (error) => {
      console.error('WebSocket error:', error);
      setIsConnected(false);
    };

    setWs(socket);

    // Cleanup function
    return () => {
      if (socket) {
        socket.close();
      }
    };
  }, [authToken]);

  // Scroll to bottom of messages
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!inputValue.trim() || !ws) return;

    // Add user message to UI
    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);

    // Send message via WebSocket
    ws.send(JSON.stringify({
      type: 'chat_message',
      content: inputValue
    }));

    // Clear input
    setInputValue('');
  };

  const handleTaskUpdate = (taskUpdate) => {
    // Handle task updates from the server
    console.log('Task update received:', taskUpdate);
    // This would typically trigger a callback to update the main task list
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-md overflow-hidden">
      {/* Chat header */}
      <div className="bg-blue-600 text-white p-4">
        <h2 className="text-xl font-bold">Todo Chatbot</h2>
        <div className="flex items-center mt-1">
          <div className={`w-3 h-3 rounded-full mr-2 ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
          <span>{isConnected ? 'Connected' : 'Connecting...'}</span>
        </div>
      </div>

      {/* Messages container */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`mb-4 flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.sender === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-800'
              }`}
            >
              <p>{message.text}</p>
              <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-blue-200' : 'text-gray-500'}`}>
                {message.timestamp}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <form onSubmit={handleSendMessage} className="border-t border-gray-200 p-4 bg-white">
        <div className="flex">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your message here..."
            className="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={!isConnected}
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-r-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-400"
            disabled={!isConnected || !inputValue.trim()}
          >
            Send
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Examples: "Add a task: Buy groceries", "Show my tasks", "Mark task 'Buy groceries' as complete"
        </p>
      </form>
    </div>
  );
};

ChatInterface.propTypes = {
  authToken: PropTypes.string.isRequired
};

export default ChatInterface;