import React from 'react'
import TodoItem from '../TodoItem/TodoItem'

const TodoList = ({todos}) => {
    
  return (
    <div className='todo-list-container' >
        {
            todos && todos.map( (todo,index)=> <TodoItem  key={todo.id} item={todo} index={index} />)
        }
    </div>
  )
}

export default TodoList