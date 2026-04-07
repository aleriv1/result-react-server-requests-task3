// const todosMock = ["A", "l", "e", "n", "a"];

import { useEffect, useState } from "react";
import { onValue, push, ref, remove, set, update } from "firebase/database";
import { db } from "../../firebase";
import { TodoList } from "../TodoList/TodoList";
import styles from "./App.module.scss";
import { NewTodoForm } from "../NewTodoForm/NewTodoForm";
import { TodoSearch } from "../TodoSearch/TodoSearch";
import { TodoSortToggle } from "../TodoSortToggle/TodoSortToggle";

function App() {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isSortEnabled, setIsSortEnabled] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const todosRef = ref(db, "todos");

    const unsubscribe = onValue(
      todosRef,
      (snapshot) => {
        const data = snapshot.val();
        const parsedTodos = data
          ? Object.entries(data).map(([key, value]) => ({ id: key, ...value }))
          : [];
        setTodos(parsedTodos);
        setIsLoading(false);
      },
      () => {
        setIsLoading(false);
      },
    );

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedQuery(searchQuery.toLowerCase());
    }, 400);

    return () => clearTimeout(timeout);
  }, [searchQuery]);

  const addNewTodo = (todo) => {
    setIsLoading(true);
    const todosRef = ref(db, "todos");
    const newTodoRef = push(todosRef);
    const newTodo = {
      // id: newTodoRef.key,
      todoLabel: todo,
      editing: false,
      completed: false,
    };

    set(newTodoRef, newTodo).finally(() => setIsLoading(false));
  };

  const editTodo = (id, editingState) => {
    const todoRef = ref(db, `todos/${id}`);
    update(todoRef, { editing: editingState });
  };

  const changeTodoLabel = (id, todoLabelInput) => {
    const todoRef = ref(db, `todos/${id}`);
    update(todoRef, { todoLabel: todoLabelInput, editing: false });
  };

  const deleteTodo = (id) => {
    const todoRef = ref(db, `todos/${id}`);
    remove(todoRef);
  };

  return (
    <div className={styles.app}>
      <div className={styles.card}>
        <h1 className={styles.header}>todoS Firebase</h1>
        <NewTodoForm addNewTodo={addNewTodo} />
        {isLoading ? (
          <div
            className={styles.loader}
            aria-label="Загрузка"
            role="status"
          ></div>
        ) : (
          <>
            <TodoList
              todos={todos}
              editTodo={editTodo}
              deleteTodo={deleteTodo}
              changeTodoLabel={changeTodoLabel}
              searchQuery={debouncedQuery}
              isSortEnabled={isSortEnabled}
            />
            <div className={styles.controlsRow}>
              <TodoSearch
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />
              <TodoSortToggle
                isSortEnabled={isSortEnabled}
                onToggle={() => setIsSortEnabled((prev) => !prev)}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
