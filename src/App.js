// import logo from './logo.svg';
import './App.css';
import Header from './MyComponents/Header';
import { Footer } from './MyComponents/Footer';
import { Todos } from './MyComponents/Todos';
// import { About } from './MyComponents/About';
import React, { useState, useEffect } from 'react';
import { AddTodo } from './MyComponents/AddTodo';

function App() {
  let initTodo;
  if (localStorage.getItem("todos") === null) {
    initTodo = [];
  }
  else {
    initTodo = JSON.parse(localStorage.getItem("todos"));
  }

  const onDelete = (todo) => {
    console.log("I am ondelete of todo", todo);
    setTodos(todos.filter((e) => {
      return e !== todo;
    }));
    console.log("deleted",todos)
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  const addTodo = (title, desc) => {
    console.log("I am adding this todo", title, desc)
    let sno;
    if (todos.length===0) {
      sno = 1;
    }
    else {
      sno = todos[todos.length - 1].sno + 1;
    }
    const myTodo = {
      sno: sno,
      title: title,
      desc: desc,
    }
    setTodos([...todos, myTodo]);
    console.log(myTodo);
  }

  const [todos, setTodos] = useState(initTodo);     //make object
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos])

  return (
    <>
        <Header title="My Todos List" searchBar={false} />
        <AddTodo addTodo={addTodo} />
        <Todos todos={todos} onDelete={onDelete} />
        {/* <About/> */}
        <Footer />
    </>
  );
}
export default App;




  // {
  //   sno: 1,
  //   title: "Go to the market",
  //   desc: "You need to go market to get this job done1"
  // },
  // {
  //   sno: 2,

  
  //   title: "Go to the mall",
  //   desc: "You need to go market to get this job done2"
  // },
  // {


  //   sno: 3,
  //   title: "Go to the office",
  //   desc: "You need to go market to get this job done3"
  // },

// import logo from './logo.svg';
// import './App.css';

// function App() {
//   let myVariable =345;
//   return (
//     <div className="App">
//       <header className="App-header">
//         <div>{myVariable}</div>
//         <div>{12+38}</div>
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }


