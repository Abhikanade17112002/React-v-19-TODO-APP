import React, { useEffect, useState } from "react";
import Heading from "../Heading/Heading";

import SearchBox from "../SearchBox/SearchBox";
import TodoList from '../TodoList/TodoList';
import DateAndTime from "../DateAndTime/DateAndTime";

const Todo = () => {
  const [todos, setTodos] = useState(()=>{
    const todos = JSON.parse(localStorage.getItem("todos"));

    return todos != null ? todos : [] 
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos])



  return (
    <div className="todo-container">
      <Heading />
      <DateAndTime />
      <SearchBox
        todos={todos}
        setTodos={setTodos}
      />
      <TodoList todos={todos} setTodos={setTodos} />
    </div>
  );
};

export default Todo;
