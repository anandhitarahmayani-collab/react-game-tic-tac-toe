import { useState } from 'react';
import PackingList1 from './latihan/latihan1';
import PackingList2 from './latihan/latihan2';
import Counter from './latihan/latihan3';
import MyInput from './latihan/latihan4';
import MyCheckbox from './latihan/latihan5';
import Form from './latihan/latihan6';

function Square({ value, onSquareClick }) {
  const textColor = value === 'X' ? '#ff4a5a' : value === 'O' ? '#00bac7' : '#fff';
  
  return (
    <button 
      className="square" 
      onClick={onSquareClick}
      style={{ color: textColor }}
    >
      {value}
    </button>
  );
}

export default function Board() {
  const [xIsNext, setXIsNext] = useState(true);
  const [squares, setSquares] = useState(Array(9).fill(null));

  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) return;
    
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = '🎉 Pemenangnya: ' + winner + '!';
  } else if (squares.every(square => square !== null)) {
    status = '🤝 Game Seri!';
  } else {
    status = 'Giliran: ' + (xIsNext ? 'X' : 'O');
  }

  return (
    <div className="game-container">
      <h1 className="game-title">Tic Tac Toe</h1>
      <div className={`game-status ${winner ? 'winner-status' : ''}`}>{status}</div>
      
      <div className="board-grid">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
        
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
        
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>

      <div style={{ marginTop: '20px', marginBottom: '20px' }}>
        <button 
          className="reset-btn"
          onClick={() => {
            setSquares(Array(9).fill(null));
            setXIsNext(true);
          }}
        >
          Main Lagi 🔄
        </button>
      </div>

      {/* Bagian Tugas Latihan */}
      <div style={{ marginTop: '30px', borderTop: '1px solid #ccc', paddingTop: '20px' }}>
        <h3>Tugas React 1:</h3>
        <PackingList1 />
      </div>

      <div style={{ marginTop: '30px', paddingTop: '10px' }}>
        <h3>Tugas React 2:</h3>
        <PackingList2 />
      </div>
      <div style={{ marginTop: '30px', paddingTop: '10px' }}>
        <h3>Tugas React 3:</h3>
        <Counter />
      </div>
      <div style={{ marginTop: '30px', paddingTop: '10px' }}>
        <h3>Tugas React 4:</h3>
        <MyInput />
      </div>
      <div style={{ marginTop: '30px', paddingTop: '10px' }}>
        <h3>Tugas React 5:</h3>
        <MyCheckbox />
      </div>
      <div style={{ marginTop: '30px', borderTop: '1px solid #ccc', paddingTop: '20px' }}>
        <h3>Tugas React 6:</h3>
        <Form />
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}