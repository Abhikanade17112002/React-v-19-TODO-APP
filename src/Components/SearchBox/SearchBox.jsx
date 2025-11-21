import React, { useEffect, useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { useDispatch } from "react-redux";
import { addTodo } from "../../store/Slices/TodoSlice";
const SearchBox = ({ todos }) => {
  const [addInput, setAddInputValue] = useState("");
  const dispatch = useDispatch();

  const handleAddInputChange = (e) => {
    setAddInputValue(e.target.value);
  };

  const handleAddTodo = () => {
    if (addInput.trim() !== "") {
      const alreasyExists = todos.filter(
        (todo) => todo.todo?.toLowerCase() === addInput?.toLowerCase()
      );
      if (alreasyExists.length > 0) {
        alert("This todo item already exists.");
      } else {
        const todoItem = {
          taskId: Math.round(Math.random() * 1000) + 1,
          taskContent: addInput,
          taskStatus: false,
        };
        console.log(dispatch);

        dispatch(addTodo(todoItem));
      }
      setAddInputValue("");
    } else {
      alert("Please enter a valid todo item.");
    }
  };

  useEffect(()=>{
    localStorage.setItem("TODOTASKS",JSON.stringify(todos));
  },[todos])

  return (
    <div className="search-box-container">
      <div className="search-box">
        <div className="searchinput">
          <input
            type="text"
            placeholder="Add your todo..."
            onChange={handleAddInputChange}
            value={addInput}
          />
        </div>
        <div className="addbtn">
          <button onClick={handleAddTodo}>
            Add{" "}
            <span>
              <IoMdAdd />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchBox;
