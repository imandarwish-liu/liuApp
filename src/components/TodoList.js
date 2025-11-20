import React, { useState } from "react";

export default function TodoList() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  const add = () => {
    if (!text.trim()) return;
    setTodos(prev => [...prev, { id: Date.now(), title: text.trim() }]);
    setText("");
  };

  const remove = (id) => setTodos(prev => prev.filter(t => t.id !== id));

  return (
    <div>
      <h3>Todos</h3>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a task"
      />
      <button onClick={add}>Add</button>

      <ul>
        {todos.map(t => (
          <li key={t.id}>
            {t.title} <button onClick={() => remove(t.id)}>x</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
