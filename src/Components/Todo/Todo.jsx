import React, { useEffect, useState } from "react";
import Heading from "../Heading/Heading";
import {   useSelector } from "react-redux"
import SearchBox from "../SearchBox/SearchBox";
import TodoList from '../TodoList/TodoList';
import DateAndTime from "../DateAndTime/DateAndTime";

const Todo = () => {
  // const [todos, setTodos] = useState(()=>{
  //   const todos = JSON.parse(localStorage.getItem("todos"));

  //   return todos != null ? todos : [] 
  // });
  

 const todos =  useSelector( state =>  state.todoReducer.tasks ) ; 


console.log("Tasks ==> " );

 console.log( todos );
 
  

  // useEffect(() => {
  //   localStorage.setItem("todos", JSON.stringify(todos));
  // }, [todos])



  return (
    <div className="todo-container">
      <Heading />
      <DateAndTime />
      <SearchBox
        todos={todos}
      />
      <TodoList todos={todos}  /> 
    </div>
  );
};

export default Todo;
