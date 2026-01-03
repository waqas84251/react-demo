import React, { useState } from 'react';
import './App.css';

/**
 * Main To-Do List Application Component
 * 
 * This component manages the entire to-do list application state and UI.
 * It uses React hooks (useState) for state management and provides
 * functionality to add, complete, and delete tasks.
 */
function App() {
  // State to store all tasks
  const [tasks, setTasks] = useState([]);
  
  // State to store the current input value
  const [inputValue, setInputValue] = useState('');

  /**
   * Handles adding a new task to the list
   * @param {Event} e - Form submit event
   */
  const handleAddTask = (e) => {
    e.preventDefault();
    
    // Trim whitespace and check if input is not empty
    const trimmedValue = inputValue.trim();
    if (trimmedValue === '') {
      return;
    }

    // Create new task object with unique ID, text, and completion status
    const newTask = {
      id: Date.now(), // Using timestamp as unique ID
      text: trimmedValue,
      completed: false
    };

    // Add new task to the beginning of the tasks array
    setTasks([newTask, ...tasks]);
    
    // Clear input field
    setInputValue('');
  };

  /**
   * Toggles the completion status of a task
   * @param {number} taskId - The ID of the task to toggle
   */
  const handleToggleComplete = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  /**
   * Deletes a task from the list
   * @param {number} taskId - The ID of the task to delete
   */
  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  // Calculate statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const activeTasks = totalTasks - completedTasks;

  return (
    <div className="app-container">
      <div className="todo-card">
        {/* Header Section */}
        <header className="todo-header">
          <h1 className="todo-title">✨ My To-Do List</h1>
          <p className="todo-subtitle">Stay organized and productive</p>
        </header>

        {/* Statistics Bar */}
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-value">{totalTasks}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{activeTasks}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{completedTasks}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleAddTask} className="todo-form">
          <input
            type="text"
            className="todo-input"
            placeholder="What needs to be done?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            aria-label="New task input"
          />
          <button type="submit" className="btn btn-primary">
            + Add Task
          </button>
        </form>

        {/* Task List */}
        {tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <p className="empty-text">No tasks yet. Add one to get started!</p>
          </div>
        ) : (
          <ul className="todo-list">
            {tasks.map((task) => (
              <li 
                key={task.id} 
                className={`todo-item ${task.completed ? 'completed' : ''}`}
              >
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleComplete(task.id)}
                  aria-label={`Mark "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
                />
                <span className={`todo-text ${task.completed ? 'completed' : ''}`}>
                  {task.text}
                </span>
                <button
                  className="btn-delete"
                  onClick={() => handleDeleteTask(task.id)}
                  aria-label={`Delete task "${task.text}"`}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
