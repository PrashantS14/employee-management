import React, { useState } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import './App.css';

const App = () => {
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState({});

  const addEmployee = (employee) => {
    setEmployees([...employees, { ...employee, id: Date.now() }]);
  };

  const removeEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
    const updatedTasks = { ...tasks };
    delete updatedTasks[id];
    setTasks(updatedTasks);
  };

  const assignTask = (employeeId, task) => {
    setTasks(prev => ({
      ...prev,
      [employeeId]: [...(prev[employeeId] || []), { task, status: 'Pending' }]
    }));
  };

  const updateTaskStatus = (employeeId, index, status) => {
    const updated = [...tasks[employeeId]];
    updated[index].status = status;
    setTasks({ ...tasks, [employeeId]: updated });
  };

  return (
    <div className="container">
      <h1>Employee Management System</h1>
      <EmployeeForm addEmployee={addEmployee} />
      <EmployeeList
        employees={employees}
        removeEmployee={removeEmployee}
        tasks={tasks}
        assignTask={assignTask}
        updateTaskStatus={updateTaskStatus}
      />
    </div>
  );
};

export default App;
