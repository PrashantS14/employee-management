import React from 'react';
import TaskManager from './TaskManager';

const EmployeeList = ({ employees, removeEmployee, tasks, assignTask, updateTaskStatus }) => {
  return (
    <div className="list">
      {employees.map(emp => (
        <div key={emp.id} className="card">
          <h3>{emp.name}</h3>
          <p>{emp.role}</p>
          <button onClick={() => removeEmployee(emp.id)}>Remove</button>
          <TaskManager
            employeeId={emp.id}
            tasks={tasks[emp.id] || []}
            assignTask={assignTask}
            updateTaskStatus={updateTaskStatus}
          />
        </div>
      ))}
    </div>
  );
};

export default EmployeeList;
