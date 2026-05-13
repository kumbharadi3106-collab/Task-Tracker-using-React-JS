import React from 'react';
import TaskCard from './TaskCard';
import '../styles/TaskColumn.css';

function TaskColumn({ title, tasks, toggleTaskStatus, deleteTask }) {
  return (
    <div className="task-column">
      <h2>{title} ({tasks.length})</h2>
      <div className="task-list">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} toggleTaskStatus={toggleTaskStatus} deleteTask={deleteTask} />
        ))}
        {tasks.length === 0 && <p className="empty-message">No tasks here</p>}
      </div>
    </div>
  );
}

export default TaskColumn;
