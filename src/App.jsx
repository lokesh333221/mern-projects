
import { useState } from "react" 
 
 
const App = () => { 
 
  const [data,setdata]=useState(""); 
  const [todo,settodo]=useState([]); 
  const [index,setindex]=useState(null); 
  const inputStore=(e)=>setdata(e.target.value); 
 
  const addHandler=()=>{ 
 if(data.trim()===""){ 
  return ; 
 } 
 
 if(index!==null){ 
  const newTodo=[...todo]; 
  newTodo[index].text=data; 
  settodo(newTodo); 
  setindex(null); 
  setdata("") 
 } 
 else{ 
 settodo([...todo,{text:data,completed:false}]) 
  setdata("") 
 } 
 
  
  } 
 
  const DeleteHandler=(index)=>{ 
    settodo(todo.filter((_,value)=>value!==index)); 
  } 
 
  const updateHandler=(index)=>{ 
    setindex(index); 
    setdata(todo[index].text); 
     
  } 
 
  const statusHandler = (index) => { 
  const newTodo = [...todo]; 
 
  newTodo[index].completed = !newTodo[index].completed; 
 
  settodo(newTodo); 
} 
 
const clearHandler = () => {
  settodo([]);
}
 
  return ( 
    <div className="bg-slate-900 w-full min-h-screen pt-10"> 
 
<h1 className="text-white text-center text-2xl ">Todo App</h1>
 
<div className="ml-8 mt-10 flex gap-12"> 
  <input  
   
  value={data} 
  onChange={inputStore} 
   
  placeholder="Enter your Todo" 
   className="bg-slate-600 border h-8  border-slate-400 text-white w-60"></input> 
 
   <button  
    
   onClick={addHandler} 
    
   className="bg-blue-600 w-16 h-10 rounded-2xl ">{ 
    index===null? "Add":"Update" 
   }</button> 

   <button
  onClick={clearHandler}
  className="bg-red-600 text-white w-20 h-10 rounded-lg"
>
  Clear All
</button>
</div> 
{ 
  todo.map((value,index)=>( 
    <ul 
     className=" flex" 
    key={index}> 
      <p className="bg-slate-800 border border-slate-700 text-white w-96 p-3 rounded-lg mt-4 ml-8">{value.text}</p> 
       
        <button 
      onClick={() => statusHandler(index)} 
      className="bg-green-600 text-white mt-6 ml-6 px-3 rounded-lg" 
    > 
      {value.completed ? "completed" : "pending"} 
    </button> 
      <button onClick={()=>updateHandler(index)} 
      className="bg-yellow-600 border border-yellow-300 text-white mt-6 ml-6  text-lg w-16 h-10 rounded-lg" 
        >Update</button> 
 
      <button onClick={()=>DeleteHandler(index)} 
      className="bg-red-800 border border-red-400 text-white mt-6 ml-6 text-lg w-16 h-10 rounded-lg" 
      >Delete</button>   
    </ul> 
  )) 
} 
    </div> 
  ) 
} 
 
export default App;