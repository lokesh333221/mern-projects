import { useState } from "react";
import Home from "./pages/Home";
import Favourites from "./pages/favourites"
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RecipeDetails from "./pages/RecipeDetails";
const App = () => {

  const [Favourities, setFavourities] = useState([]);

  const favouriteHandler = (item) => {
 
    const alreadyFavourite=Favourities.some((i)=>i.id===item.id);

    if(alreadyFavourite){
      setFavourities(Favourities.filter((i)=>i.id!==item.id));
    }
    else{
      setFavourities([...Favourities,item])
    }
};

const router=createBrowserRouter([{
  path:"/",
  element:(<Home favouriteHandler={favouriteHandler} 
   Favourities={Favourities}
  />)
},

{
path:"/favourites",
element:(<Favourites Favourities={Favourities}
   favouriteHandler={favouriteHandler}/>)
},
{
  path:"/recipe/:id",
  element:<RecipeDetails  favouriteHandler={favouriteHandler}
  Favourities={Favourities}/>
}

])
  return (
   <RouterProvider router={router}/>
  )
}

export default App