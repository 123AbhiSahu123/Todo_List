		React Notes


# For React:- npx create-react-router@latest
# For Next Js :- npx create-next-app@latest
# For React Native :- npx create-expo-app@latest


PS E:\Programing\ReactJs\Practice> node -v
v24.14.0
PS E:\Programing\ReactJs\Practice> npm install -g create-vite
PS E:\Programing\ReactJs\Practice> npm create vite@latest my-react-app -- --template react

* react foundation ready only thse commands.

				
				Fetching api

# Http method:- 
Client ----> Server Http request.
Client <---- Server Http response.
Post, Get, Put, Delete //four http method:- 

# Curd Operation with Axios:-
Post --> Create  -- C  	--> http post method we call us
Get  --> Read   -- R
Put  --> Update -- U   --> Put and Patch (http method) we tell us:-
Delete --> Delete -- D

PS E:\Programing\ReactJs\Practice>npm install axios    //-- run this command

# for any api we use :- https://jsonplaceholder.typicode.com/  //goes routes in after add '/posts'
  api json format:-  https://jsonplaceholder.typicode.com/posts


poject/src/App.jsx   //index.jsx main file and app.jsx routefile 
import { useEffect } from "react";
import { getPost } from "./api/PostApi";

function App() {
  // console.log(getPost());
  const getPostData=async()=>{
    const res = await getPost();
    console.log(res.data);
  }

  useEffect(()=>{
    getPostData(); 
  },[]);

  return(
    <div className="app">
      <h1>Hello React Curd Operation</h1>
    </div>
  )
}
export default App;



project/src/api/PostApi.jsx
import axios from "axios";
const api = axios.create({
    baseURL:"https://jsonplaceholder.typicode.com"   //json placeholder website 
});

//get method
export const getPost =() => {
 return api.get("/posts");
};

//delete method
export const deletePost = (id) => {
    return api.delete(`/posts/${id}`);
};

//post method
export const postData = (post) => {
    return api.post("/posts", post);
};



// #  Date.now() function se har baar unique ID milegi


_______________________________________________________________________________________________________________

Learn React What Matters:-
* What :-  js library to mantain the frontend efficiently.
* Why :- efficient and lightweight.
* how :- create components and makes data if you need it, link the data and change data whenever you want.
* when:- when use component and make reuseable.  

# Create React App:-
npm create vite@latest
http://localhost:5173/

# Downloaad Extensions:-
ES7 React/Redux/GraphQL/React-Native snippets
shortcut:-
rafc -- react arrow  funtional component.
rfc -- react functional component.

setCount(count+1) or setCount(count-1)
setCount(prev=>prev+1) or setCount(prev=>prev-1)

______________________________________________________________________

&nbsp; for space between two button.

short syntax:-
const handleEdit = (id)=>{
    alert(id);
  }

# Events:- 

onClick={()=>handleEdit(item.id)}

onClick={() => handleClear()

onChange={(e)=>setFirstName(e.target.value)}


# Delete CURD operation perform:-
 const handleDelete = (id) => {
    // alert(id);
    if (id > 0) {
      if (window.confirm("Are You Sure!")) {
        const dt = data.filter(item => item.id !== id);
        setData(dt);
      }
    }
  }



project/src/Employee_Data.js
export const EmployeeData = [
    {
        id:1,
        firstName : "Mark",
        lastName : "Wood",
        age : 20
    },
    {
        id:2,
        firstName : "Abhishek",
        lastName : "Sharma",
        age : 21
    },
    {
        id:3,
        firstName : "Rohit",
        lastName : "Sharma",
        age : 34
    },
]





Curd Operation
project/src/App.jsx 

import React, { useEffect, useState } from "react";
import './App.css';
import { EmployeeData } from "./Employee_Data";

function App() {
  const [data, setData] = useState([]);
  const [id, setId] = useState(0);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState(0);
  const [isUpdate, setIsUpdate] = useState(false);


  useEffect(() => {
    setData(EmployeeData)    //we use axios in placed of EmployeeData
  }, []);

  const handleDelete = (id) => {
    // alert(id);
    if (id > 0) {
      if (window.confirm("Are You Sure!")) {
        const dt = data.filter(item => item.id !== id);
        setData(dt);
      }
    }
  }

  const handleClear = (id) => {
    setId("");
    setFirstName("");
    setLastName("");
    setAge("");
    setIsUpdate("")
  }

  const handleEdit = (id) => {
    const dt = data.filter(item => item.id === id);
    if (dt !== undefined) {
      setId(id);
      setFirstName(dt[0].firstName);
      setLastName(dt[0].lastName);
      setAge(dt[0].age);
      setIsUpdate(true);
    }
  }

  const handleUpdate = () => {
    const index = data.map((item) => {
      return item.id
    }).indexOf(id);

    // format dt[index].arrayproperty = state
    const dt = [...data];
    dt[index].firstName = firstName;
    dt[index].lastName = lastName;
    dt[index].age = age;
    setData(dt);
    handleClear();
  }


  const handleSave = (e) => {
    let error = '';
    if (firstName === '')
      error += 'First Name is required, & ';

    if (lastName === '')
      error += 'Last name is required, & ';

    if (age <= 0)
      error += 'Age is required,';

    if (error == '') {

      e.preventDefault();
      const dt = [...data];
      const newObject = {
        id: EmployeeData.length + 1,
        firstName: firstName,
        lastName: lastName,
        age: age
      }
      dt.push(newObject);
      setData(dt);
    }

    else {
      alert(error);
    }
  }


  // // without required field
  // const handleSave = (e) => {
  //  e.preventDefault();
  //  const dt = [...data];
  //  const newObject = {
  //   id: EmployeeData.length + 1,
  //   firstName: firstName,
  //   lastName: lastName,
  //   age:age
  //  }
  //  dt.push(newObject);
  //  setData(dt);
  // }





  return (
    <div className="app mt-3">
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div>
          <label>First Name:
            <input type="text" value={firstName} placeholder="First Name" onChange={(e) => setFirstName(e.target.value)} />
          </label>
        </div>
        <div>
          <label>Last Name:
            <input type="text" value={lastName} placeholder="Last Name" onChange={(e) => setLastName(e.target.value)} />
          </label>
        </div>
        <div>
          <label>Age:
            <input type="text" value={age} placeholder="Age" onChange={(e) => setAge(e.target.value)} />
          </label>
        </div>
        <div>
          {
            !isUpdate ? <button className="btn btn-primary text-black" onClick={(e) => handleSave(e)}>Save</button>
              : <button className="btn btn-success text-black" onClick={() => handleUpdate()}>Update</button>
          }
          &nbsp;<button className="btn btn-danger text-black" onClick={() => handleClear()}>Clear</button>
        </div>
      </div>

      <table className="table table-hover mt-3">
        <thead>
          <tr>
            <td>Sr. No.</td>
            <td>Id</td>
            <td>First Name</td>
            <td>Last Name</td>
            <td>Age</td>
            <td>Action</td>
          </tr>
        </thead>
        <tbody>
          {
            data.map((item, index) => {
              return (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.id}</td>
                  <td>{item.firstName}</td>
                  <td>{item.lastName}</td>
                  <td>{item.age}</td>
                  <td>
                    <button className="btn btn-primary text-black" onClick={() => handleEdit(item.id)}>Edit</button>&nbsp;
                    <button className="btn btn-danger text-black" onClick={() => handleDelete(item.id)}>Delete</button>
                  </td>
                </tr>
              )
            })
          }
        </tbody>
      </table>
    </div>
  )
}
export default App;

