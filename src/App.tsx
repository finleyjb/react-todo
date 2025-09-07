import './App.scss';
import { useState } from 'react';
import type { Todo } from './types';
import NewTodo from './components/NewTodo';
import TodoView from './components/TodoView';

const App = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  function handleTodoEdit(todo: Todo) {
    setTodos(
      todos.map((t) => {
        {
          return t.todoId === todo.todoId ? todo : t;
        }
      }),
    );
  }

  function handleTodoRemoval(todoId: number) {
    setTodos(todos.filter((t) => t.todoId !== todoId));
  }

  const todosElements = todos.map((todo) => {
    return (
      <TodoView
        todo={todo}
        onEdit={handleTodoEdit}
        onRemove={handleTodoRemoval}
        key={todo.todoId}
      ></TodoView>
    );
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
