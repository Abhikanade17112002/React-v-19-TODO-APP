import React from "react";
import { FaCheckDouble } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { ImCross } from "react-icons/im";
const TodoItem = ({ item, index , setTodos }) => {

  const handleDeleteIndividualToItem = ( event,todoId ) =>{
    console.log("Todo ID ==> " + todoId);

    setTodos( ( prevTodos ) =>{
      return prevTodos.filter( ( todo ) => todo.id !== todoId ) ;
    }) ;
    
  }
  const handleTodoCompleteStatus = ( event , todoId  ) =>{
    setTodos( ( prevTodos ) =>{
      return prevTodos.map( ( todo ) =>{
        if( todo.id === todoId ){
          return {
            ...todo ,
            status : !todo.status
          }
        }
        return todo ;
      }) ;
    
  })
}
  return (
    <div className="todo-item">
      <div className="index">{index + 1 }</div>
      <div className={`content ${ item?.status === true ? "text-strike" : "" }`}>{item.todo}</div>
      <div className="actions">
        <div className="check">
          {
            item?.status === true ? <ImCross  onClick={(event)=>handleTodoCompleteStatus(event,item.id)} /> :        <FaCheckDouble  onClick={(event)=>handleTodoCompleteStatus(event,item.id)}/>
          }
   
        </div>
        <div className="delete" onClick={(event)=>handleDeleteIndividualToItem( event , item.id)}>
          <MdDeleteForever />
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
