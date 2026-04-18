import React, { useState } from 'react';

function FormChild({ onAddUser }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && Number(age) > 18) {
      onAddUser({ name, age });
      setName('');
      setAge('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Age" type="number" value={age} onChange={e => setAge(e.target.value)} />
      <button type="submit">Add User</button>
    </form>
  );
}

export default function SimpleUserForm() {
  const [users, setUsers] = useState([]);

  const addUser = (user) => setUsers([...users, user]);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', marginTop: '10px' }}>
      <h3>simple user form</h3>
      <FormChild onAddUser={addUser} />
      <h4>user list:</h4> 
      <ul>
        {users.map((u, i) => <li key={i}>{u.name} - {u.age} years</li>)}
      </ul>
    </div>
  );
}