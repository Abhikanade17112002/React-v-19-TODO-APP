import React from 'react'
import TodoItem from '../TodoItem/TodoItem'

const TodoList = ({todos,setTodos}) => {

  const handleClearTodoList = (event) =>{
    setTodos( [] ) ;
    alert("Cleared Todo List") ;
  }
    
  return (
    <div className='todo-list-container' >
      
        {
            todos && todos.map( (todo,index)=> <TodoItem  key={todo.id} item={todo} index={index} setTodos={setTodos} />)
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