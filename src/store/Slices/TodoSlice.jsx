import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios';


const localTasks = JSON.parse(localStorage.getItem("TODOTASKS"))



const initialState = {
    tasks : localTasks != null ? localTasks : [{
        taskId:0 ,
        taskTitle:"Test Title",
        taskContent:"Test Content",
        taskStatus:false
    }] ,

    loading : "idle"
} ;



export const fetchTodos = createAsyncThunk( "todos/fetch" , async ( ) => {

    const response = await axios.get("https://dummyjson.com/todos?limit=10") ;

    return response.data ;

})


export const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo : (state,action) => {
         console.log("Add Todo Payload ");
         console.log(action.payload);
         
        state.tasks.push(action.payload)
    },
    deleteTodo: (state,action) => {
         console.log("Delete Todo Payload ");
         console.log(action.payload);
        state.tasks = state.tasks.filter( (task) => task.taskId !== action.payload.taskId )
    },
    toggleTodo: (state, action) => {
        console.log("Toggle Todo Payload ");
         console.log(action.payload);

        state.tasks = state.tasks.map( (task) => {
             
            if( task.taskId === action.payload.taskId ){


                return {
                    ...task ,
                    taskStatus : !task.taskStatus
                }

            }
            else{
                return task ;
            }
            
         })
    },
    clearTodo : (state) =>{
         
        state.tasks = [] ;
    }
  },

  extraReducers : ( builder )=>{
     
    builder.addCase( fetchTodos.pending ,( state , action )=>{
        state.loading = "loading"
    })
    builder.addCase( fetchTodos.fulfilled , ( state , action ) =>{
         state.loading = "idle"

         console.log(action.payload.todos);


         const transformedArray =  action.payload.todos.map((todo)=>{
            return {
        taskId:todo.id ,
        taskTitle:"Test Title",
        taskContent:todo.todo,
        taskStatus:todo.completed
    }
         })
         
         state.tasks = [...state.tasks , ...transformedArray] ;

    })

  }
})

// Action creators are generated for each case reducer function
export const { addTodo, deleteTodo, clearTodo ,toggleTodo } = todoSlice.actions


export default todoSlice.reducer