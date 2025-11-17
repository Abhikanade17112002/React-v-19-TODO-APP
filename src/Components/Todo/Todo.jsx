import React, { useState } from "react";
import Heading from "../Heading/Heading";

import SearchBox from "../SearchBox/SearchBox";
import TodoList from '../TodoList/TodoList';
import DateAndTime from "../DateAndTime/DateAndTime";

const Todo = () => {
  const [todos, setTodos] = useState([]);

  console.log(todos);
  
  return (
    <div className="todo-container">
      <Heading />
      <DateAndTime/>
      <SearchBox
        todos={todos}
        setTodos={setTodos}
      />
      <TodoList todos={todos}/>
    </div>
  );
};

export default Todo;
