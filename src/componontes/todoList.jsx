import React, { useState } from 'react';

export default function TodoList() {
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');

  const isInvalid = input.trim().length === 0 || input.length < 3;

  const addTask = () => {
    if (isInvalid) {
      setError("Input must be at least 3 characters"); 
      return;
    }
    setTasks([...tasks, input]); 
    setInput('');
    setError('');
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>Smart To-Do List</h3>
      <input 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Add task..." 
      />

      <button onClick={addTask} disabled={isInvalid}>Add Task</button>

      {isInvalid && input.length > 0 && (
        <p style={{ color: 'red', fontSize: '12px' }}>Input must be at least 3 chars</p>
      )}
      
      <p>Total Tasks: {tasks.length}</p> 
      
      <ul>
        {tasks.map((t, i) => (
          <li key={i} style={{ marginBottom: '5px' }}>
            {t} <button onClick={() => deleteTask(i)} style={{ marginLeft: '10px' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}