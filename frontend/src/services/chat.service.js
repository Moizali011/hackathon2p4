class ChatService {
  constructor() {
    this.ws = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectInterval = 3000; // 3 seconds
    this.listeners = {
      onMessage: [],
      onError: [],
      onConnect: [],
      onDisconnect: []
    };
  }

  /**
   * Connect to WebSocket server
   * @param {string} token - Authentication token
   * @param {string} wsUrl - WebSocket URL (optional)
   */
  connect(token, wsUrl = null) {
    const url = wsUrl || `${process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3000'}?token=${token}`;

    return new Promise((resolve, reject) => {
      try {
        this.ws = new WebSocket(url);

        this.ws.onopen = () => {
          console.log('Connected to chatbot server');
          this.reconnectAttempts = 0; // Reset reconnect attempts on successful connection

          // Notify listeners
          this.listeners.onConnect.forEach(callback => callback());

          resolve(this.ws);
        };

        this.ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);

            // Notify listeners
            this.listeners.onMessage.forEach(callback => callback(data));
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);

            // Notify error listeners
            this.listeners.onError.forEach(callback => callback(error));
          }
        };

        this.ws.onclose = (event) => {
          console.log('Disconnected from chatbot server:', event.code, event.reason);

          // Notify listeners
          this.listeners.onDisconnect.forEach(callback => callback(event));

          // Attempt to reconnect if not a manual disconnect
          if (event.code !== 1000 && this.reconnectAttempts < this.maxReconnectAttempts) {
            setTimeout(() => {
              this.reconnectAttempts++;
              console.log(`Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
              this.connect(token, wsUrl);
            }, this.reconnectInterval);
          }
        };

        this.ws.onerror = (error) => {
          console.error('WebSocket error:', error);

          // Notify error listeners
          this.listeners.onError.forEach(callback => callback(error));

          reject(error);
        };
      } catch (error) {
        console.error('Error creating WebSocket connection:', error);

        // Notify error listeners
        this.listeners.onError.forEach(callback => callback(error));

        reject(error);
      }
    });
  }

  /**
   * Disconnect from WebSocket server
   */
  disconnect() {
    if (this.ws) {
      this.ws.close(1000, 'Manual disconnect'); // 1000 indicates normal closure
      this.ws = null;
    }
  }

  /**
   * Send a message to the server
   * @param {Object} message - Message to send
   */
  sendMessage(message) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      console.error('WebSocket is not connected');
      return false;
    }

    try {
      this.ws.send(JSON.stringify(message));
      return true;
    } catch (error) {
      console.error('Error sending message:', error);
      return false;
    }
  }

  /**
   * Send a chat message
   * @param {string} content - Message content
   */
  sendChatMessage(content) {
    return this.sendMessage({
      type: 'chat_message',
      content
    });
  }

  /**
   * Request task list
   */
  requestTaskList() {
    return this.sendMessage({
      type: 'request_tasks'
    });
  }

  /**
   * Add listener for message events
   * @param {Function} callback - Callback function
   */
  onMessage(callback) {
    this.listeners.onMessage.push(callback);
    return () => {
      const index = this.listeners.onMessage.indexOf(callback);
      if (index > -1) {
        this.listeners.onMessage.splice(index, 1);
      }
    };
  }

  /**
   * Add listener for error events
   * @param {Function} callback - Callback function
   */
  onError(callback) {
    this.listeners.onError.push(callback);
    return () => {
      const index = this.listeners.onError.indexOf(callback);
      if (index > -1) {
        this.listeners.onError.splice(index, 1);
      }
    };
  }

  /**
   * Add listener for connect events
   * @param {Function} callback - Callback function
   */
  onConnect(callback) {
    this.listeners.onConnect.push(callback);
    return () => {
      const index = this.listeners.onConnect.indexOf(callback);
      if (index > -1) {
        this.listeners.onConnect.splice(index, 1);
      }
    };
  }

  /**
   * Add listener for disconnect events
   * @param {Function} callback - Callback function
   */
  onDisconnect(callback) {
    this.listeners.onDisconnect.push(callback);
    return () => {
      const index = this.listeners.onDisconnect.indexOf(callback);
      if (index > -1) {
        this.listeners.onDisconnect.splice(index, 1);
      }
    };
  }

  /**
   * Get connection status
   */
  getConnectionStatus() {
    if (!this.ws) {
      return 'disconnected';
    }

    switch (this.ws.readyState) {
      case WebSocket.CONNECTING:
        return 'connecting';
      case WebSocket.OPEN:
        return 'connected';
      case WebSocket.CLOSING:
        return 'closing';
      case WebSocket.CLOSED:
        return 'closed';
      default:
        return 'unknown';
    }
  }

  /**
   * Check if connected
   */
  isConnected() {
    return this.ws && this.ws.readyState === WebSocket.OPEN;
  }
}

// Create a singleton instance
const chatService = new ChatService();

export default chatService;