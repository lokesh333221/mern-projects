import { useParams, Link } from "react-router-dom";
import recipes from "../data/recipe";

const RecipeDetails = ({ favouriteHandler, Favourities }) => {

  // Get id from URL
  const { id } = useParams();

  // Find the recipe using that id
  const recipe = recipes.find(
    (item) => item.id === Number(id)
  );

  if (!recipe) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-2xl font-bold">
        Recipe not found 😕
      </h1>
    </div>
  );
}

  // Check whether this recipe is already a favourite
  const isFavourite = Favourities.some(
    (fav) => fav.id === recipe.id
  );

  return (
    <div className="min-h-screen bg-stone-50 p-6">

      {/* Back button */}
      <Link
        to="/"
        className="inline-block mb-6 px-4 py-2 bg-white border rounded-full hover:bg-orange-500 hover:text-white transition"
      >
        ← Back to Recipes
      </Link>

      {/* Main card */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* Image */}
        <img
          src={recipe.images}
          alt={recipe.name}
          className="w-full h-96 object-cover"
        />

        {/* Recipe information */}
        <div className="p-8">

          {/* Name */}
          <h1 className="text-3xl font-bold text-stone-900">
            {recipe.name}
          </h1>

          {/* Category */}
          <p className="text-orange-500 font-medium mt-2">
            {recipe.category}
          </p>

          {/* Favourite button */}
          <button
            onClick={() => favouriteHandler(recipe)}
            className="mt-4 px-4 py-2 bg-white border rounded-full hover:bg-orange-500 hover:text-white transition"
          >
            {isFavourite
              ? "❤️ Remove from Favorites"
              : "♡ Add to Favorites"}
          </button>
          <Link
  to="/favourites"
  className="ml-3 px-4 py-2 border rounded-full hover:bg-stone-100 transition"
>
  View Favorites
</Link>

          {/* Rating and time */}
          <div className="flex gap-8 mt-5 text-stone-700">
            <p>⭐ {recipe.Ratings}</p>
            <p>⏱️ {recipe.time} min</p>
          </div>

          {/* Description */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-3">
              Description
            </h2>

            <p className="text-stone-600 leading-7">
              {recipe.description}
            </p>
          </div>

          {/* Ingredients */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-3">
              Ingredients
            </h2>

            <ul className="list-disc ml-6 text-stone-600 space-y-2">
              {recipe.ingredients?.map((ingredient, index) => (
                <li key={index}>
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-3">
              Instructions
            </h2>

            <ol className="list-decimal ml-6 text-stone-600 space-y-3">
              {recipe.instructions?.map((step, index) => (
                <li key={index}>
                  {step}
                </li>
              ))}
            </ol>
          </div>

        </div>
      </div>

    </div>
  );
};

export default RecipeDetails;