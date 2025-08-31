import React from 'react'
import "./Footer.css"

export const Footer = () => {
  let footerStyle={
    position: "relative",
    top: "30vh",
    width: "100%",
    border:"3px solid blue",
  }
  return (
    <footer className='bg-dark text-light'style={footerStyle}>
     <p className='text-center py-3'>
      Copyright & copy: MyTodoList.com
     </p>
    </footer>
  )
}
