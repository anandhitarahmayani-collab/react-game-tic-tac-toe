import { useState } from 'react';

export default function MyInput() {
  const [text, setText] = useState('hello');

  function handleChange(e) {
    setText(e.target.value);
  }

  return (
    <div style={{ marginTop: '10px' }}>
      <input 
        value={text} 
        onChange={handleChange} 
        style={{ padding: '6px', fontSize: '14px', borderRadius: '4px', border: '1px solid #ccc' }}
      />
      <p>You typed: <b>{text}</b></p>
      <button 
        onClick={() => setText('hello')}
        style={{ padding: '6px 12px', cursor: 'pointer', fontSize: '14px' }}
      >
        Reset
      </button>
    </div>
  );
}