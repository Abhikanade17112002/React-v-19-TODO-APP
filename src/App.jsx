import React, { useEffect } from 'react'
import Todo from './Components/Todo/Todo';
import { useDispatch } from 'react-redux';
import { fetchTodos } from './store/Slices/TodoSlice';

const App = () => {
 const dispatch = useDispatch() ;
  useEffect(()=>{
    console.log("Called API");
    
     dispatch( fetchTodos() ) ;
  },[]) ;
  return (
    <div className="main-app">


      <Todo />
      

    </div>
  )
}

export default App