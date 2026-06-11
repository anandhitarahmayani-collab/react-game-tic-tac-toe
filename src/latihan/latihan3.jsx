import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div style={{ marginTop: '10px' }}>
      <button 
        onClick={handleClick}
        style={{ padding: '8px 16px', cursor: 'pointer', fontSize: '14px' }}
      >
        You pressed me {count} times
      </button>
    </div>
  );
}