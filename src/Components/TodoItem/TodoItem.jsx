import React from "react";
import { FaCheckDouble } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { ImCross } from "react-icons/im";
import { useDispatch } from "react-redux";
const TodoItem = ({ item, index }) => {
  const dispatch = useDispatch() ;
  const handleDeleteIndividualToItem = (event, todoId) => {
    
    console.log("Todo ID ==> " + todoId);

    dispatch({
      type: "task/delete",
      payload: {
        taskId: todoId,
      },
    });
  };
  const handleTodoCompleteStatus = (event, todoId) => {
    dispatch({
      type: "task/toggle",
      payload: {
        taskId: todoId,
      },
    });
  };
  return (
    <div className="todo-item">
      <div className="index">{index + 1}</div>
      {/* <div className="todo-title">
        {
          item.taskTitle
        }
      </div> */}
      <div className={`content ${item?.taskStatus === true ? "text-strike" : ""}`}>
        {item.taskContent}
      </div>
      <div className="actions">
        <div className="check">
          {item?.taskStatus === true ? (
            <ImCross
              onClick={(event) => handleTodoCompleteStatus(event, item.taskId)}
            />
          ) : (
            <FaCheckDouble
              onClick={(event) => handleTodoCompleteStatus(event, item.taskId)}
            />
          )}
        </div>
        <div
          className="delete"
          onClick={(event) => handleDeleteIndividualToItem(event, item.taskId)}
        >
          <MdDeleteForever />
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
