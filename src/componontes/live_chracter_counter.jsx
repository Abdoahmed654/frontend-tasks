import React, { useState, useEffect } from 'react';

export default function CharCounter() {
  const [text, setText] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (text.length < 10) setStatus('Too short'); 
    else if (text.length <= 20) setStatus('Good'); 
    else setStatus('Too long');
  }, [text]);

  const handleChange = (e) => {
    if (e.target.value.length <= 30) {
      setText(e.target.value);
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', marginTop: '10px' }}>
      <h3>Character Counter</h3>
      <input 
        value={text} 
        onChange={handleChange} 
        placeholder="Type here..." 
      />
      <p>Count: {text.length} / 30</p> 
      <p>Status: <strong>{status}</strong></p> 
    </div>
  );
}