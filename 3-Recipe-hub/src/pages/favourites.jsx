const Favorites = ({ Favourities,favouriteHandler}) => {

  return (
    <div className="p-5 ">

      <h1 className="text-center font-bold text-2xl">My Favorites</h1>
      {Favourities.length===0?(<h1 className="text-2xl mt-40-95 font-bold text-center">No favorite recipes yet ❤️</h1>):
      (  <div className="grid grid-cols-3 gap-3 mt-20">
      {Favourities.map((item) => (
       
        <article key={item.id} className="bg-white shadow-lg">
          <div className="relative">

          <img className="w-full h-48 object-cover hover:scale-105 transition" src={item.images} />
          <button 
          onClick={()=>favouriteHandler(item)}
          className=" bg-white absolute right-2 top-2 rounded-full w-8 h-8
          hover:scale-105 transition duration-200 active:scale-95
          ">❤️</button>
</div>
          <h2 className="ml-5">{item.name}</h2>

          <p className="ml-5 mt-3">{item.category}</p>
<div className="flex justify-between p-5">
          <p>⭐ {item.Ratings}</p>

          <p>⏱️ {item.time}</p>
          </div>

        </article>
       
      ))}

    </div>)}
    
    </div>
  );
   
};

export default Favorites;