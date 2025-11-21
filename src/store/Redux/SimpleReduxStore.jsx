import { createStore } from "redux";


const localTasks = JSON.parse(localStorage.getItem("TODOTASKS"))



const initialState = {
    tasks : localTasks != null ? localTasks : [{
        taskId:0 ,
        taskTitle:"Test Title",
        taskContent:"Test Content",
        taskStatus:false
    }]
} ;


const ADD_TODO = "task/add" ;
const DELETE_TODO = "task/delete" ;
const TOGGLE_TODO = "task/toggle" ;
const CLEAR_TODO = "task/clear" ;





const taskReducerFunction = ( state = initialState , action) =>{

    switch ( action.type ) {
        case ADD_TODO:
            return {
                ...state ,
                tasks : [
                    action.payload , ...state.tasks
                ]
            }
        case DELETE_TODO :
            console.log("DELETE Called " , action);
            
            return {
                ...state ,
                tasks: state.tasks.filter( ( task ) => task.taskId !== action.payload.taskId)
            }
        
        case TOGGLE_TODO :
            return {
                ...state ,
                tasks : state.tasks.map( ( task ) =>{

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
            }

        case CLEAR_TODO:
            return {
                ...state ,
                tasks :[
                    
                ]
                
            }    
        default:
            return state;
    }

}



export const store = createStore( taskReducerFunction ) ;




