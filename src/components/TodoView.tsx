import { useEffect, useRef, useState } from 'react';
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
  const [shouldSetDefault, setShouldSetDefault] = useState<boolean>(false);
  const inputButton = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (shouldSetDefault && editMode) {
      inputButton.current!.value = todo.text;
      setShouldSetDefault(false);
    }
  }, [shouldSetDefault, editMode, todo.text]);

  function handleClickEdit() {
    setEditMode(true);
    setShouldSetDefault(true);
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
            <input
              type="text"
              name="title"
              placeholder="Todo text"
              ref={inputButton}
            ></input>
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
