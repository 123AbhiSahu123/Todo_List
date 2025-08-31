import React from 'react'

export const TodoItem = ({todo,onDelete}) => {
  return (
    <>
    <div>
        <h3>{todo.sno}</h3>
        <h5>{todo.title}</h5>
        <p>{todo.desc}</p>
        <button className='btn btn-danger btn-sm' onClick={()=>{onDelete(todo)}}>Delete</button>
    </div>
    <hr/>
    </>
  )
}
