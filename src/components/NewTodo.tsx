import type { Todo } from '../types';

function getRandomInt() {
  const minCeiled = Math.ceil(0);
  const maxFloored = Math.floor(Number.MAX_SAFE_INTEGER);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

export default function NewTodo({
  onNewTodo,
}: {
  onNewTodo: (x: Todo) => void;
}) {
  function action(formData: FormData) {
    onNewTodo({
      todoId: getRandomInt(),
      text: formData.get('title') as string,
    });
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
