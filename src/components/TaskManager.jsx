import React, { useState } from 'react';

const TaskManager = ({ employeeId, tasks, assignTask, updateTaskStatus }) => {
  const [taskInput, setTaskInput] = useState('');

  const handleAssign = () => {
    if (!taskInput.trim()) return;
    assignTask(employeeId, taskInput);
    setTaskInput('');
  };

  return (
    <div className="tasks">
      <input
        placeholder="Assign Task"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
      />
      <button onClick={handleAssign}>Assign</button>
      <ul>
        {tasks.map((t, i) => (
          <li key={i}>
            {t.task} - <b>{t.status}</b>
            <button onClick={() => updateTaskStatus(employeeId, i, 'Completed')}>✓</button>
            <button onClick={() => updateTaskStatus(employeeId, i, 'Failed')}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskManager;
