import { useState } from "react"

const App = () => {

  const [data,setdata]=useState("");
  const [amount,setamount]=useState("");
  const [expense,setexpense]=useState([]);


const AddHandler=()=>{
  if(data.trim()===""||amount.trim()===""){
return;
  }


  const newExpense={
    id:Date.now(),
    title:data,
    amount:Number(amount),
  }
  setexpense([...expense,newExpense])
  setdata("");
  setamount("");
}

const total=expense.reduce((sum,newvalue)=>{
return sum+newvalue.amount
},0)

const deleteHandler=(id)=>{
setexpense(expense.filter((item)=>item.id!==id))
}
  return (
    <div className="bg-slate-900  min-h-screen p-5 flex justify-center ">

<div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-6">
 <h1 className="text-center font-bold text-2xl">Expense Trakcer</h1>
<div className="p-6 text-black  ">
 
<input 
value={data}
onChange={(e)=>setdata(e.target.value)}
type="text"
className="border mb-4 w-full p-2" placeholder="enter your item">
  </input><br></br>
<input  className="border w-full p-2" 
value={amount}
type="number"
onChange={(e)=>setamount(e.target.value)}
placeholder="Amount"></input>
<button 

onClick={AddHandler}
className="border bg-blue-600 mt-4 w-full 
text-lg p-1 rounded-lg shadow text-white">Add Expenses</button>
</div>

<div className="mt-6 bg-blue-100 ml-6">
  <p className="w-full  p-7 font-bold text-lg">Total Expense
    
    <p className="text-2xl text-blue-600">₹{total}</p>
  </p>
 
</div>

<section>

  <h1 className="mt-4 text-xl">Expenses</h1>

  {expense.length===0 ? (<p className="text-center text-xl text-red-500 font-bold mt-8 ">no expenses are added yet</p>):(<div className=" p-4">

    <div>
      {expense.map((item,)=>(
       <ul  className="bg-blue-100 mb-4 p-4 flex items-center justify-between"
        key={item.id}>
          <div className="font-semibold text-lg">
             <h1>{item.title}</h1>
        <p>{item.amount}</p>
          </div>
       
        <button 
        onClick={()=>deleteHandler(item.id)}
        className="bg-red-600 p-2  rounded-lg">Delete</button>
       </ul>
       
      ))}
    </div>
  </div>)}
  
</section>
</div>
  
</div>



    
  )
}

export default App