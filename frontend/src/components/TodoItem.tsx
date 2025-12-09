import React, { useState } from 'react';
import { Todo } from '../types';
import '../styles/TodoItem.css';

interface TodoItemProps {
  todo: Todo;
  isEditing: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newTitle: string) => void;
  onEditStart: () => void;
  onEditCancel: () => void;
}

export default function TodoItem({ 
  todo, 
  isEditing, 
  onToggle, 
  onDelete, 
  onEdit,
  onEditStart,
  onEditCancel 
}: TodoItemProps) {
  const [editValue, setEditValue] = useState(todo.title);

  const handleSaveEdit = () => {
    if (editValue.trim()) {
      onEdit(todo.id, editValue.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      onEditCancel();
    }
  };

  if (isEditing) {
    return (
      <div className="todo-item editing">
        <input
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSaveEdit}
          className="edit-input"
          autoFocus
        />
        <div className="edit-actions">
          <button
            onClick={handleSaveEdit}
            className="edit-save"
            title="Guardar"
          >
            ✓
          </button>
          <button
            onClick={onEditCancel}
            className="edit-cancel"
            title="Cancelar"
          >
            ✕
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className="todo-checkbox"
      >
        {todo.completed && (
          <svg className="check-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="todo-content">
        <p className="todo-title">{todo.title}</p>
      </div>

      {/* Actions */}
      <div className="todo-actions">
        <button
          onClick={onEditStart}
          className="todo-edit"
          title="Editar tarea"
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="todo-delete"
          title="Eliminar tarea"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
