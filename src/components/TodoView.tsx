import { useState } from 'react';
import type { Todo } from '../types';

export default function TodoView({
  todo,
  onEdit,
  onRemove,
}: {
  todo: Todo;
  onEdit: (todo: Todo) => void;
  onRemove: (todoId: number) => void;
}) {
  const [editMode, setEditMode] = useState<boolean>(false);

  function handleClickEdit() {
    setEditMode(true);
  }

  function handleSubmitEdit(formData: FormData) {
    onEdit({ todoId: todo.todoId, text: formData.get('title') as string });
    setEditMode(false);
  }

  let contentLine;
  if (editMode) {
    contentLine = (
      <>
        <form action={handleSubmitEdit}>
          <fieldset role="group">
            <input type="text" name="title" placeholder="Todo text"></input>
            <input type="submit" value="update"></input>
          </fieldset>
        </form>
      </>
    );
  } else {
    contentLine = <p>{todo.text}</p>;
  }

  return (
    <article>
      {contentLine}
      <button onClick={handleClickEdit}>Edit</button>
      <button className="contrast" onClick={() => onRemove(todo.todoId)}>
        Remove
      </button>
    </article>
  );
}
