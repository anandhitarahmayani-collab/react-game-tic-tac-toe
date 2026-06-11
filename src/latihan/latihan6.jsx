import { useState } from 'react';

export default function Form() {
  const [name, setName] = useState('Taylor');
  const [age, setAge] = useState(42);

  return (
    <div style={{ marginTop: '10px' }}>
      <div style={{ marginBottom: '10px' }}>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          style={{ padding: '6px', fontSize: '14px', borderRadius: '4px', border: '1px solid #ccc', marginRight: '10px' }}
        />
        <button 
          onClick={() => setAge(age + 1)}
          style={{ padding: '6px 12px', cursor: 'pointer', fontSize: '14px' }}
        >
          Increment age
        </button>
      </div>
      <p>Hello, <b>{name}</b>. You are <b>{age}</b> years old.</p>
    </div>
  );
}