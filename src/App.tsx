import './App.scss';
import { useState } from 'react';
import type { Todo } from './types';
import NewTodo from './components/NewTodo';

const App = () => {
  const [todos, setTodos] = useState<Todo[]>([{ text: 'Todo 1' }]);

  const todosElements = todos.map((todo) => {
    return <p>{todo.text}</p>;
  });

  function onNewTodo(todo: Todo) {
    setTodos((todos) => [...todos, todo]);
  }

  return (
    <>
      <header>
        <h1>TODO app</h1>
      </header>
      <main>{todosElements}</main>
      <footer>
        <NewTodo onNewTodo={onNewTodo}></NewTodo>
      </footer>
    </>
  );
};

export default App;
