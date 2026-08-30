import { Link } from "react-router-dom";
import { useState } from "react"
import recipes from "../data/recipe"


const Home = ({favouriteHandler,Favourities}) => {
  const [inputdata,setinputdata]=useState("");
  const [buttondata,setbuttondata]=useState("all");
  
  const filteredRecipes=recipes.filter((item)=>(
   ( item.name.toLowerCase().includes(inputdata.toLowerCase())||
    item.category.toLowerCase().includes(inputdata.toLowerCase()))
    &&
    (buttondata==="all"||
       item.category.toLowerCase().includes(buttondata.toLowerCase()))
  ))

 
  return (
    <div className=" w-full min-h-screen pt-5">
      <header className="text-center text-2xl  ">RecipeHub

        
          <nav className="flex justify-between m-5 mt-10 ">
             <Link
    to="/"
    className="px-4 py-2 rounded-full border border-orange-400 text-orange-500 hover:bg-orange-500 hover:text-white transition duration-200"
  >
    🏠 Home
  </Link>

            <Link
            to="/favourites"
            className="px-4 py-2 rounded-full border border-orange-400
             text-orange-500 hover:bg-orange-500 hover:text-white transition duration-200"
>
  ❤️ Favorites({Favourities.length})
</Link>
              <Link
    to="/about"
    className="px-4 py-2 rounded-full border border-orange-400 text-orange-500 hover:bg-orange-500 hover:text-white transition duration-200"
  >
    ℹ️ About
  </Link>
          </nav>
       
      </header>
      
      <main>
       
        <section className="text-center mt-8 text-lg">
          <h1 className="mb-5">Find someting delicious today</h1>
          <p > Discover recipes you'll love   </p>
        </section>

      <section className="mt-6">
        <form className="text-center ">
          <input 
          value={inputdata}
          onChange={(e)=>setinputdata(e.target.value)}
          className="border rounded-xl w-110 focus:outline-none focus:ring-2 focus:ring-orange-500 px-40 py-2" placeholder="Search Recipes"></input>
        <button
  onClick={() => setinputdata("")}
  className="ml-3 px-4 py-2 border rounded-full hover:bg-orange-500 hover:text-white transition"
>
  Clear
</button>
        </form>
      </section>

      <section className="m-7">
        <h2 className="flex justify-between m-5">
          <button onClick={()=>setbuttondata("all")} className="px-4 py-2 border rounded-full transition duration-200 hover:bg-orange-500 hover:text-white active:scale-95">All</button>
          <button onClick={()=>setbuttondata("Indian")} className="px-4 py-2 border rounded-full transition duration-200 hover:bg-orange-500 hover:text-white active:scale-95">Indian</button>
          <button onClick={()=>setbuttondata("Italian")} className="px-4 py-2 border rounded-full transition duration-200 hover:bg-orange-500 hover:text-white active:scale-95">Italian</button>
          <button onClick={()=>setbuttondata("Japan")} className="px-4 py-2 border rounded-full transition duration-200 hover:bg-orange-500 hover:text-white active:scale-95">Japan</button>
          <button onClick={()=>setbuttondata("Usa")}className="px-4 py-2 border rounded-full transition duration-200 hover:bg-orange-500 hover:text-white active:scale-95">Usa</button>
          <button onClick={()=>setbuttondata("French")}className="px-4 py-2 border rounded-full transition duration-200 hover:bg-orange-500 hover:text-white active:scale-95 ">French</button>
        </h2>
      </section>

      <section className="p-6">
        <h2 className="text-center text-xl">Popular recipes</h2>
        <div className="grid grid-cols-3 gap-6 ">
          {filteredRecipes.map((item)=>{
            const isFavourite = Favourities.some(
    (fav) => fav.id === item.id);
      return(
           <article key={item.id} className="bg-white shadow-lg overflow-hidden rounded-lg">
            <div className="relative">
              <Link to={`recipe/${item.id}`}>
            <img className="w-full h-48 object-cover hover:scale-105 transition " src={item.images}>
            </img>
            </Link>
             <button 
             onClick={()=>favouriteHandler(item)} className="absolute top-2 right-2 bg-white rounded-full w-8 h-8 shadow-sm transition duration-200 
             hover:scale-110 active:scale-95">
                  {isFavourite ? "❤️" : "♡"}

             </button>
             </div>
            <div className="p-4">
            <h3 className="font-semibold text-lg text-stone-900">{item.name}</h3>
            <p className="text-sm text-stone-600 mt-2">{item.category}</p>
           <div className="flex gap-4 mt-6">

  <div className="px-5 py-3 bg-orange-50 rounded-xl">
    <p className="text-sm text-stone-500">Rating</p>
    <p className="font-semibold">
      ⭐ {item.Ratings}
    </p>
  </div>

  <div className="px-5 py-3 bg-orange-50 rounded-xl">
    <p className="text-sm text-stone-500">Cooking Time</p>
    <p className="font-semibold">
      ⏱️ {item.time} min
    </p>
  </div>

</div>

            
            
            </div>
            
            
            
            </article>
            ); 
          
})}
        </div>
      </section>
      </main>
    </div>
  )
}

export default Home