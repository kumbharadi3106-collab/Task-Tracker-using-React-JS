import React, { useState } from 'react';
import '../styles/TaskInput.css';

function TaskInput({ addTask }) {
  const [inputText, setInputText] = useState('');
  const [priority, setPriority] = useState('Medium');

  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (inputText.trim() === '') return;
    addTask(inputText, priority);
    setInputText('');
    setPriority('Medium');
  };

  const handleInputChange = (event) => {
    setInputText(event.target.value);
  };

  const handlePriorityChange = (event) => {
    setPriority(event.target.value);
  };

  return (
    <form className="task-form" onSubmit={handleFormSubmit}>
      <input type="text" placeholder="Type a new task here..." value={inputText} onChange={handleInputChange} />
      <select className="priority-select" value={priority} onChange={handlePriorityChange}>
        <option value="Low">Low Priority</option>
        <option value="Medium">Medium Priority</option>
        <option value="High">High Priority</option>
      </select>
      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskInput;
