/**
 * Utility functions for parsing chat commands
 */
const commandParser = {
  /**
   * Parse a command from user input
   * @param {string} input - User input
   * @returns {Object} Parsed command information
   */
  parseCommand(input) {
    const trimmedInput = input.trim();
    const lowerInput = trimmedInput.toLowerCase();

    // Check for common task creation patterns
    if (this.isCreateTaskCommand(lowerInput)) {
      return {
        command: 'CREATE_TASK',
        title: this.extractTaskTitle(trimmedInput),
        description: this.extractDescription(trimmedInput),
        priority: this.extractPriority(trimmedInput),
        dueDate: this.extractDueDate(trimmedInput)
      };
    }

    // Check for list tasks command
    if (this.isListTasksCommand(lowerInput)) {
      return {
        command: 'LIST_TASKS'
      };
    }

    // Check for mark complete command
    if (this.isMarkCompleteCommand(lowerInput)) {
      return {
        command: 'MARK_COMPLETE',
        title: this.extractTaskTitleForComplete(trimmedInput)
      };
    }

    // Check for delete task command
    if (this.isDeleteTaskCommand(lowerInput)) {
      return {
        command: 'DELETE_TASK',
        title: this.extractTaskTitleForDelete(trimmedInput)
      };
    }

    // Default to unknown command
    return {
      command: 'UNKNOWN',
      originalInput: input
    };
  },

  /**
   * Check if input is a create task command
   * @param {string} input - Lowercase input
   * @returns {boolean} True if it's a create task command
   */
  isCreateTaskCommand(input) {
    return (
      input.startsWith('add ') ||
      input.startsWith('create ') ||
      input.startsWith('make ') ||
      input.includes('new task') ||
      input.includes('task:') ||
      input.includes('add a task') ||
      input.includes('create a task') ||
      input.includes('remind me to')
    );
  },

  /**
   * Check if input is a list tasks command
   * @param {string} input - Lowercase input
   * @returns {boolean} True if it's a list tasks command
   */
  isListTasksCommand(input) {
    return (
      input.includes('show') ||
      input.includes('list') ||
      input.includes('view') ||
      input.includes('see') ||
      input.includes('display') ||
      (input.includes('what') && input.includes('task'))
    );
  },

  /**
   * Check if input is a mark complete command
   * @param {string} input - Lowercase input
   * @returns {boolean} True if it's a mark complete command
   */
  isMarkCompleteCommand(input) {
    return (
      input.includes('complete') ||
      input.includes('done') ||
      input.includes('finish') ||
      input.includes('finished') ||
      input.includes('mark as done')
    );
  },

  /**
   * Check if input is a delete task command
   * @param {string} input - Lowercase input
   * @returns {boolean} True if it's a delete task command
   */
  isDeleteTaskCommand(input) {
    return (
      input.includes('delete') ||
      input.includes('remove') ||
      input.includes('cancel') ||
      input.includes('get rid of')
    );
  },

  /**
   * Extract task title from input
   * @param {string} input - User input
   * @returns {string} Extracted task title
   */
  extractTaskTitle(input) {
    // Look for common patterns indicating a task title
    const patterns = [
      /add (?:a )?(?:new )?(?:task )?:?\s*(.+)/i,
      /create (?:a )?(?:new )?(?:task )?:?\s*(.+)/i,
      /make (?:a )?(?:new )?(?:task )?:?\s*(.+)/i,
      /remind me to (?:do )?(.+)/i,
      /i need to (?:do )?(.+)/i,
      /put down (?:that )?(.+)/i,
      /"(.*?)"/,
      /'(.*?)'/,
      /new task:\s*(.+)/i,
      /task:\s*(.+)/i,
      /do (?:that )?(.+)/i,
      /get (?:that )?(.+)/i,
      /buy (?:some )?(.+)/i,  // For common tasks like "buy groceries"
      /call (?:my )?(.+)/i,   // For common tasks like "call mom"
      /(.*)/  // Fallback: take the entire message if nothing else matches
    ];

    for (const pattern of patterns) {
      const match = input.match(pattern);
      if (match && match[1]) {
        // Clean up the extracted title
        let title = match[1].trim();

        // Remove common endings
        title = title.replace(/(please|pls|now|today|tomorrow|later|soon)$/i, '').trim();

        // Capitalize first letter
        if (title.length > 0) {
          title = title.charAt(0).toUpperCase() + title.slice(1);
        }

        return title;
      }
    }

    // If no specific pattern matched, return the whole message as title (trimmed)
    return input.trim();
  },

  /**
   * Extract task title for complete command
   * @param {string} input - User input
   * @returns {string} Extracted task title
   */
  extractTaskTitleForComplete(input) {
    // Look for patterns like "mark 'task name' as complete"
    const patterns = [
      /mark ['"]([^'"]+)['"] as (?:complete|done|finished)/i,
      /complete ['"]([^'"]+)['"]/i,
      /done with ['"]([^'"]+)['"]/i,
      /finish ['"]([^'"]+)['"]/i,
      /mark (?:task )?['"]([^'"]+)['"]/i,
      /(.+)/  // Fallback: take the entire message
    ];

    for (const pattern of patterns) {
      const match = input.match(pattern);
      if (match && match[1]) {
        return match[1].trim();
      }
    }

    return input.trim();
  },

  /**
   * Extract task title for delete command
   * @param {string} input - User input
   * @returns {string} Extracted task title
   */
  extractTaskTitleForDelete(input) {
    // Look for patterns like "delete 'task name'"
    const patterns = [
      /delete ['"]([^'"]+)['"]/i,
      /remove ['"]([^'"]+)['"]/i,
      /get rid of ['"]([^'"]+)['"]/i,
      /cancel ['"]([^'"]+)['"]/i,
      /(.+)/  // Fallback: take the entire message
    ];

    for (const pattern of patterns) {
      const match = input.match(pattern);
      if (match && match[1]) {
        return match[1].trim();
      }
    }

    return input.trim();
  },

  /**
   * Extract description from input
   * @param {string} input - User input
   * @returns {string} Extracted description
   */
  extractDescription(input) {
    // For now, we'll use the full message as description if it contains more details
    // In the future, this could be enhanced to extract more specific descriptions
    return input.trim();
  },

  /**
   * Extract priority from input
   * @param {string} input - User input
   * @returns {string} Extracted priority ('low', 'medium', 'high') or null
   */
  extractPriority(input) {
    const lowerInput = input.toLowerCase();

    if (lowerInput.includes('urgent') || lowerInput.includes('important') || lowerInput.includes('high priority') || lowerInput.includes('asap')) {
      return 'high';
    } else if (lowerInput.includes('low priority') || lowerInput.includes('whenever') || lowerInput.includes('whenever possible')) {
      return 'low';
    } else {
      // Default to medium if not explicitly specified
      return 'medium';
    }
  },

  /**
   * Extract due date from input
   * @param {string} input - User input
   * @returns {string} Extracted due date in ISO format or null
   */
  extractDueDate(input) {
    const lowerInput = input.toLowerCase();

    // Look for common date patterns
    const datePatterns = [
      /tomorrow/i,
      /in (\d+) days?/i,
      /in (\d+) weeks?/i,
      /on (\d{1,2}[\/\-]\d{1,2}(?:[\/\-]\d{2,4})?)/i,  // MM/DD/YYYY format
      /(\d{1,2}[\/\-]\d{1,2}(?:[\/\-]\d{2,4})?)/i,     // MM/DD/YYYY format anywhere
      /on ([A-Za-z]+ \d{1,2}(?:st|nd|rd|th)?)/i,        // Month Day format
      /next (monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i,
    ];

    for (const pattern of datePatterns) {
      const match = input.match(pattern);
      if (match) {
        // This is a simplified implementation
        // In a real application, you'd want to convert these to actual dates
        if (match[0].includes('tomorrow')) {
          const tomorrow = new Date();
          tomorrow.setDate(tomorrow.getDate() + 1);
          return tomorrow.toISOString();
        }

        // For now, return null since proper date parsing would require more sophisticated handling
        return null;
      }
    }

    return null;
  }
};

export default commandParser;