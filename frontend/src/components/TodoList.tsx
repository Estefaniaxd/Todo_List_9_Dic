import React, { useState, useEffect } from 'react';
import { Todo } from '../types';
import TodoItem from './TodoItem';
import TodoInput from './TodoInput';
import '../styles/TodoList.css';

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Cargar tareas del localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      const parsedTodos = JSON.parse(savedTodos);
      setTodos(parsedTodos.map((todo: any) => ({
        ...todo,
        createdAt: new Date(todo.createdAt)
      })));
    }
  }, []);

  // Guardar tareas en localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title,
      completed: false,
      createdAt: new Date()
    };
    setTodos([newTodo, ...todos]);
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id: string, newTitle: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, title: newTitle } : todo
    ));
    setEditingId(null);
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div className="todo-container">
      <div className="todo-wrapper">
        {/* Header */}
        <div className="header-section">
          <h1 className="header-title">Mi Lista de Tareas</h1>
        </div>

        {/* Card Principal */}
        <div className="todo-card">
          {/* Input */}
          <div className="input-section">
            <TodoInput onAdd={addTodo} />
          </div>

          {/* Todo Items */}
          <div className="items-section">
            {todos.length === 0 ? (
              <div className="empty-state">
                <p className="empty-text">No hay tareas. ¡Crea una nueva!</p>
              </div>
            ) : (
              <div className="items-list">
                {todos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    isEditing={editingId === todo.id}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onEdit={editTodo}
                    onEditStart={() => setEditingId(todo.id)}
                    onEditCancel={() => setEditingId(null)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
