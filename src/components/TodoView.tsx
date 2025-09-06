import type { Todo } from '../types';

export default function TodoView({ todo }: { todo: Todo }) {
  return <article>{todo.text}</article>;
}
