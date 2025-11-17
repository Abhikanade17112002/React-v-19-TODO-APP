import React from "react";
import { FaCheckDouble } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
const TodoItem = ({ item, index }) => {
  return (
    <div className="todo-item">
      <div className="index">{index + 1 }</div>
      <div className="content">{item.todo}</div>
      <div className="actions">
        <div className="check">
          <FaCheckDouble />
        </div>
        <div className="delete">
          <MdDeleteForever />
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
