import './App.scss';
import { useState } from 'react';
import type { Todo } from './types';
import NewTodo from './components/NewTodo';
import TodoView from './components/TodoView';

const App = () => {
  const [todos, setTodos] = useState<Todo[]>([{ text: 'Todo 1' }]);

  const todosElements = todos.map((todo) => {
    return <TodoView todo={todo}></TodoView>;
  });

  function onNewTodo(todo: Todo) {
    setTodos([...todos, todo]);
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
