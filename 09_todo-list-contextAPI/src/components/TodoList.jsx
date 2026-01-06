import { useState } from "react";
import { useTodos } from "../context/TodoContext";

export default function TodoList() {
  const { todos, deleteTodo, editTodo, toggleTodo } = useTodos();
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleEdit = (id, text) => {
    setEditingId(id);
    setEditText(text);
  };

  const handleSave = (id) => {
    if (editText.trim()) {
      editTodo(id, editText);
      setEditingId(null);
    }
  };

  return (
    <ul className="list-group">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="list-group-item d-flex justify-content-between align-items-center"
        >
          <div>
            <input
              type="checkbox"
              className="form-check-input me-2"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            {editingId === todo.id ? (
              <input
                type="text"
                className="form-control d-inline w-50"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
            ) : (
              <span style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
                {todo.text}
              </span>
            )}
          </div>
          <div>
            {editingId === todo.id ? (
              <button
                className="btn btn-success btn-sm me-2"
                onClick={() => handleSave(todo.id)}
              >
                Save
              </button>
            ) : (
              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => handleEdit(todo.id, todo.text)}
              >
                Edit
              </button>
            )}
            <button
              className="btn btn-danger btn-sm"
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
