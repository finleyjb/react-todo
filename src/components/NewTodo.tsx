import type { Todo } from '../types';

export default function NewTodo({
  onNewTodo,
}: {
  onNewTodo: (x: Todo) => void;
}) {
  function action(formData: FormData) {
    onNewTodo({ text: formData.get('title') as string });
  }

  return (
    <form action={action}>
      <fieldset role="group">
        <input type="text" name="title" placeholder="Todo text"></input>
        <input type="submit" value="create"></input>
      </fieldset>
    </form>
  );
}
