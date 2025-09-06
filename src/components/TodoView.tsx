import type { Todo } from '../types';

export default function TodoView({ todo }: { todo: Todo }) {
  return (
    <article>
      <p>{todo.text}</p>
      <button>Edit</button>
      <button className="contrast">Remove</button>
    </article>
  );
}
