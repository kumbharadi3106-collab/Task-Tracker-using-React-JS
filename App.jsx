import React, { useState } from 'react';
import TaskInput from './components/TaskInput';
import TaskColumn from './components/TaskColumn';
import './styles/App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Study for presentation', priority: 'High', isDone: false },
    { id: 2, text: 'Setup project', priority: 'Medium', isDone: true }
  ]);

  const addTask = (taskText, priority) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      priority: priority,
      isDone: false
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTaskStatus = (taskId) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, isDone: !task.isDone };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  const deleteTask = (taskId) => {
    const filteredTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(filteredTasks);
  };

  const priorityValues = { High: 3, Medium: 2, Low: 1 };
  
  const sortedTasks = [...tasks].sort((a, b) => priorityValues[b.priority] - priorityValues[a.priority]);

  const todoTasks = sortedTasks.filter((task) => !task.isDone);
  const doneTasks = sortedTasks.filter((task) => task.isDone);

  return (
    <div className="app-container">
      <h1>Task Tracker with Priority</h1>
      <TaskInput addTask={addTask} />
      <div className="board">
        <TaskColumn title="To Do" tasks={todoTasks} toggleTaskStatus={toggleTaskStatus} deleteTask={deleteTask} />
        <TaskColumn title="Done" tasks={doneTasks} toggleTaskStatus={toggleTaskStatus} deleteTask={deleteTask} />
      </div>
    </div>
  );
}

export default App;
