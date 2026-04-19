import { useTodoStore } from './store/TodoStore';
import { useState } from 'react';

function App() {
  const { todos, addTodo, deleteTodo, toggleTodo } = useTodoStore();
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (text.trim()) {
      addTodo(text);
      setText('');
    }
  };

  return (
    <div className="container">
      <h1>Заметки</h1>

      <div className="inputRow">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Новая задача..."
        />
        <button onClick={handleAdd}>Добавить</button>
      </div>

      {todos.map(todo => (
        <div className="todo" key={todo.id}>
          <span
            onClick={() => toggleTodo(todo.id)}
            className={todo.isCompleted ? 'completed' : ''}
          >
            {todo.text}
          </span>

          <button
            className="deleteBtn"
            onClick={() => deleteTodo(todo.id)}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;