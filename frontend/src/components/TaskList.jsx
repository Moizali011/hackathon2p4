import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const TaskList = ({ authToken, onTaskUpdate }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch tasks from API
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/tasks', {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        setTasks(result.data || []);
      } else {
        throw new Error(result.message || 'Failed to fetch tasks');
      }
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle task updates from WebSocket
  useEffect(() => {
    // This would be called when receiving task updates from WebSocket
    const handleTaskUpdate = (update) => {
      switch (update.type) {
        case 'task_created':
          setTasks(prev => [update.task, ...prev]);
          break;

        case 'task_updated':
          setTasks(prev => prev.map(task =>
            task.id === update.task.id ? update.task : task
          ));
          break;

        case 'task_deleted':
          setTasks(prev => prev.filter(task => task.id !== update.taskId));
          break;

        case 'task_list':
          setTasks(update.tasks || []);
          break;

        default:
          console.log('Unknown task update type:', update.type);
      }
    };

    // Register the handler with the parent component or context
    if (onTaskUpdate) {
      onTaskUpdate(handleTaskUpdate);
    }
  }, [onTaskUpdate]);

  // Update tasks when receiving updates from WebSocket
  useEffect(() => {
    const handleTaskUpdate = (update) => {
      switch (update.type) {
        case 'task_created':
          setTasks(prev => [update.task, ...prev]);
          break;

        case 'task_updated':
          setTasks(prev => prev.map(task =>
            task.id === update.task.id ? update.task : task
          ));
          break;

        case 'task_deleted':
          setTasks(prev => prev.filter(task => task.id !== update.taskId));
          break;

        case 'task_list':
          setTasks(update.tasks || []);
          break;

        default:
          console.log('Unknown task update type:', update.type);
      }
    };

    // Listen for task updates from parent component
    if (onTaskUpdate) {
      return onTaskUpdate(handleTaskUpdate);
    }
  }, [onTaskUpdate]);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold mb-4">My Tasks</h2>
        <div className="flex justify-center items-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2">Loading tasks...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold mb-4">My Tasks</h2>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      </div>
    );
  }

  // Group tasks by completion status
  const completedTasks = tasks.filter(task => task.completed);
  const pendingTasks = tasks.filter(task => !task.completed);

  // Sort tasks by creation date (newest first)
  const sortedPendingTasks = [...pendingTasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const sortedCompletedTasks = [...completedTasks].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

  // Priority badge component
  const PriorityBadge = ({ priority }) => {
    let bgColor = 'bg-gray-200';
    let textColor = 'text-gray-800';

    switch (priority) {
      case 'high':
        bgColor = 'bg-red-200';
        textColor = 'text-red-800';
        break;
      case 'medium':
        bgColor = 'bg-yellow-200';
        textColor = 'text-yellow-800';
        break;
      case 'low':
        bgColor = 'bg-green-200';
        textColor = 'text-green-800';
        break;
      default:
        bgColor = 'bg-gray-200';
        textColor = 'text-gray-800';
    }

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${bgColor} ${textColor}`}>
        {priority}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <h2 className="text-xl font-bold mb-4 p-4 bg-gray-50">My Tasks</h2>

      {sortedPendingTasks.length === 0 && sortedCompletedTasks.length === 0 ? (
        <div className="p-8 text-center text-gray-500">
          <p>No tasks yet. Add a task using the chat!</p>
        </div>
      ) : (
        <>
          {/* Pending Tasks */}
          {sortedPendingTasks.length > 0 && (
            <div className="border-b border-gray-200">
              <div className="px-4 py-2 bg-gray-100 font-semibold">Pending ({sortedPendingTasks.length})</div>
              <ul className="divide-y divide-gray-200">
                {sortedPendingTasks.map((task) => (
                  <li key={task.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 truncate">{task.title}</h3>
                        {task.description && (
                          <p className="mt-1 text-sm text-gray-500 line-clamp-2">{task.description}</p>
                        )}
                        <div className="mt-2 flex items-center space-x-2">
                          <PriorityBadge priority={task.priority} />
                          {task.dueDate && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              Due: {new Date(task.dueDate).toLocaleDateString()}
                            </span>
                          )}
                          <span className="text-xs text-gray-500">
                            Created: {new Date(task.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Completed Tasks */}
          {sortedCompletedTasks.length > 0 && (
            <div>
              <div className="px-4 py-2 bg-gray-100 font-semibold">Completed ({sortedCompletedTasks.length})</div>
              <ul className="divide-y divide-gray-200">
                {sortedCompletedTasks.map((task) => (
                  <li key={task.id} className="p-4 hover:bg-gray-50 transition-colors opacity-70">
                    <div className="flex items-start">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 truncate line-through">{task.title}</h3>
                        {task.description && (
                          <p className="mt-1 text-sm text-gray-500 line-clamp-2 line-through">{task.description}</p>
                        )}
                        <div className="mt-2 flex items-center space-x-2">
                          <PriorityBadge priority={task.priority} />
                          {task.dueDate && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              Due: {new Date(task.dueDate).toLocaleDateString()}
                            </span>
                          )}
                          <span className="text-xs text-gray-500">
                            Completed: {new Date(task.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
};

TaskList.propTypes = {
  authToken: PropTypes.string.isRequired,
  onTaskUpdate: PropTypes.func
};

export default TaskList;