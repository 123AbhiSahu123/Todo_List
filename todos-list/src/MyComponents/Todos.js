import React from 'react'
import {TodoItem} from "./TodoItem";

export const Todos = (props) => {
  return (
    <div className='container'>
      <h1 className='my-3'>Todos List</h1>
      {props.todos.length===0? <h3 className='text-center my-3'>"No Todos to Display"</h3>:
      props.todos.map((todo)=>{
        console.log(todo.sno);
        return(<TodoItem todo={todo} key={todo.sno} onDelete={props.onDelete}/> 
        )
      })}
      <br></br>
    </div>
  )
}
