		React Notes


# For React:- npx create-react-router@latest
# For Next Js :- npx create-next-app@latest
# For React Native :- npx create-expo-app@latest


PS E:\Programing\ReactJs\Practice> node -v
v24.14.0
PS E:\Programing\ReactJs\Practice> npm install -g create-vite
PS E:\Programing\ReactJs\Practice> npm create vite@latest my-react-app -- --template react

* react foundation ready only thse commands.

				
# Fetching api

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


____________________________________________________________________________________________

<!-- Learn React What Matters:-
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

____________________________________________________________________________________________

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
] -->






  <!-- // // without required field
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
  // } -->


Files se bhi pehchan sakte ho:

CRA (react-scripts)    	
*) public/index.html	
*) src/index.js	
*) REACT_APP_...	
*) 3000	


Vite:-
*) config.js
*) project root mein
*) src/main.jsx
*) VITE_...
*) 5173
____________________________________________________________________________________________

<!-- AI implement in Project -->

Project: AI-Powered Todo List

Frontend: Vite + React

Current storage: localStorage

AI integration: CopilotKit + Gemini API

Current manual features: Add Todo + Delete Todo

New AI features: Prompt-based Add Todo + Delete Todo

Future: Multiple pages add karne par bhi AI integration ka structure reusable rahega.

Ek important technical decision: AI ko bhi wahi existing Todo state aur localStorage update karna chahiye jo manual buttons use karte hain. Isse manual aur AI ke tasks alag-alag nahi honge.


#) Todo_List/
React frontend

src/

├── components/

│   ├── TodoForm.js

│   ├── TodoList.js

│   └── AIChatbox.js

├── pages/

│   └── TodoPage.js

├── services/

│   └── todoService.js

├── App.js

└── index.js






cd ..
mkdir copilot-server
cd copilot-server
npm init -y
npm install @copilotkit/runtime

implement frontend part
cd E:\Programing\ReactJs\Todo_AI\Todo_List
npm install @copilotkit/react-core



*) "start": "react-scripts start" ka matlab hai ki project Create React App (CRA) par chal raha hai.

*) "dev": "vite" ka matlab hai ki Vite par chal raha hai.


//use technology:-
Part	         Technology
Frontend	     React.js + Vite
Language	     JavaScript only
Backend	       Node.js + Express
AI integration CopilotKit
AI Model	     Gemini API
Storage	       localStorage
VersionControl Git + GitHub