import React from 'react';
import '../styles/TaskCard.css';

function TaskCard({ task, toggleTaskStatus, deleteTask }) {
  return (
    <div className={`task-card ${task.isDone ? 'done' : ''}`}>
      <div className="task-header">
        <span className={`priority-badge ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>
      <p className="task-text">{task.text}</p>
      <div className="task-actions">
        {!task.isDone ? (
          <button className="btn-complete" onClick={() => toggleTaskStatus(task.id)}>Done</button>
        ) : (
          <button className="btn-undo" onClick={() => toggleTaskStatus(task.id)}>Undo</button>
        )}
        <button className="btn-delete" onClick={() => deleteTask(task.id)}>Delete</button>
      </div>
    </div>
  );
}

export default TaskCard;
