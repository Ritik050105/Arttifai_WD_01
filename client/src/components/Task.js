import React from 'react';

function Task({ task, onToggle, onDelete }) {
  return (
    <div className={`task ${task.completed ? 'completed' : ''}`}>
      <span onClick={() => onToggle(task._id)}>
        {task.text}
      </span>
      <button onClick={() => onDelete(task._id)}>Delete</button>
      <button onClick={() => onDelete(task._id)}>Completed</button>
    </div>
  );
}

export default Task;