import React from 'react'
import TodoItem from '../TodoItem/TodoItem'
import { useDispatch } from 'react-redux'
import { clearTodo } from '../../store/Slices/TodoSlice';

const TodoList = ({todos}) => {

  const dispatch = useDispatch() ;

  const handleClearTodoList = () =>{
    dispatch(clearTodo());
    alert("Cleared Todo List") ;
  }

    
  return (
    <div className='todo-list-container' >
      
        {
            todos && todos.map( (todo,index)=> <TodoItem  key={todo.id} item={todo} index={index}  />)
        }
        <div className="clear-all-btn-container">
          {
            todos.length > 0 && <button className='clear-all-btn' 
            onClick={handleClearTodoList}
            >
            Clear All
          </button>
          }
          
        </div>
    </div>
  )
}

export default TodoList