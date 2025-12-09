import React, { useState } from 'react';
import '../styles/TodoInput.css';

interface TodoInputProps {
  onAdd: (title: string) => void;
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onAdd(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="input-form">
      <div className="input-wrapper">
        <span className="input-icon">:D</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe una nueva tarea!"
          className="input-field"
        />
      </div>
      <button
        type="submit"
        disabled={!input.trim()}
        className="submit-btn"
      >
        <span className="btn-icon">+</span>
        <span className="btn-text">Añade!</span>
      </button>
    </form>
  );
}
