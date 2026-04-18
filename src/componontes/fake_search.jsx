import React, { useState, useEffect } from 'react';

const data = ['Apple', 'Banana', 'Orange', 'Mango', 'Grapes', 'Watermelon']; 

export default function FakeSearch() {
  const [query, setQuery] = useState('');
  const [filtered, setFiltered] = useState(data);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFiltered(
        data.filter(item => item.toLowerCase().includes(query.toLowerCase()))
      );
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', marginTop: '10px' }}>
      <h3>Search Filter (500ms Delay)</h3>
      <input 
        placeholder="Search fruits..." 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
      />
      <ul>
        {filtered.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
}