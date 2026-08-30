const recipes = [
  {
    id: 1,
    name: "Chicken Dum Birayani",
    category: "Indian",
    Ratings: 4.8,
    time: 60,
    images:
      "https://images.unsplash.com/photo-1708782345014-db93ddd5608f?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    description:
      "A flavorful Indian chicken biryani made with aromatic basmati rice, tender chicken, and traditional spices.",

    ingredients: [
      "Chicken",
      "Basmati rice",
      "Onion",
      "Tomato",
      "Ginger garlic paste",
      "Yogurt",
      "Biryani masala",
      "Green chilies",
      "Mint leaves",
      "Coriander leaves",
      "Salt",
      "Oil",
    ],

    instructions: [
      "Marinate the chicken with yogurt, spices, ginger garlic paste, and salt.",
      "Cook the basmati rice until it is about 70% cooked.",
      "Fry the onions until golden brown.",
      "Cook the marinated chicken with tomatoes and spices.",
      "Layer the cooked rice over the chicken.",
      "Add mint, coriander, and fried onions on top.",
      "Cover and cook on low heat for about 15 minutes.",
      "Mix gently and serve hot.",
    ],
  },

  {
    id: 2,
    name: "Chicken Curry",
    category: "Indian",
    Ratings: 4.6,
    time: 30,
    images:
      "https://media.istockphoto.com/id/1254799367/photo/chicken-curry_masala.jpg?s=612x612&w=is&k=20&c=9oYyL2xIrzd0-ZNtCFc7Phe7maup-4WutpUidBWjirU=",

    description:
      "A rich and spicy chicken curry cooked with onions, tomatoes, and aromatic Indian spices.",

    ingredients: [
      "Chicken",
      "Onion",
      "Tomato",
      "Ginger garlic paste",
      "Turmeric",
      "Red chili powder",
      "Garam masala",
      "Coriander powder",
      "Salt",
      "Oil",
    ],

    instructions: [
      "Heat oil in a pan and fry the onions.",
      "Add ginger garlic paste and cook for a few minutes.",
      "Add tomatoes and cook until soft.",
      "Add the spices and mix well.",
      "Add chicken and cook until it changes color.",
      "Add water and cover the pan.",
      "Cook until the chicken becomes tender.",
      "Serve hot with rice or roti.",
    ],
  },

  {
    id: 3,
    name: "Chicken Joint Curry",
    category: "Indian",
    Ratings: 4.5,
    time: 40,
    images:
      "https://media.istockphoto.com/id/2234963664/photo/kolhapuri-chicken-curry.jpg?s=1024x1024&w=is&k=20&c=aoSC8D1qFpzCONMEovJ4kax-dz0300f7hQLxMZWU4JU=",

    description:
      "A spicy and delicious chicken curry prepared with a rich blend of traditional spices.",

    ingredients: [
      "Chicken pieces",
      "Onion",
      "Tomato",
      "Ginger garlic paste",
      "Red chili powder",
      "Turmeric",
      "Garam masala",
      "Coriander powder",
      "Salt",
      "Oil",
    ],

    instructions: [
      "Clean and prepare the chicken pieces.",
      "Heat oil and fry the onions until golden.",
      "Add ginger garlic paste.",
      "Add tomatoes and cook until soft.",
      "Add all the spices and mix.",
      "Add chicken pieces and cook well.",
      "Add water and simmer until the chicken is tender.",
      "Serve hot.",
    ],
  },

  {
    id: 4,
    name: "Burger",
    category: "Usa",
    Ratings: 4.7,
    time: 40,
    images:
      "https://plus.unsplash.com/premium_photo-1683619761468-b06992704398?q=80&w=965&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    description:
      "A juicy homemade burger with a crispy bun, fresh vegetables, cheese, and a flavorful patty.",

    ingredients: [
      "Burger bun",
      "Beef or chicken patty",
      "Cheese",
      "Lettuce",
      "Tomato",
      "Onion",
      "Mayonnaise",
      "Ketchup",
      "Salt",
      "Black pepper",
    ],

    instructions: [
      "Season the burger patty with salt and pepper.",
      "Cook the patty on a hot pan or grill.",
      "Toast the burger buns.",
      "Place lettuce and tomato on the bottom bun.",
      "Add the cooked patty and cheese.",
      "Add onion, mayonnaise, and ketchup.",
      "Cover with the top bun and serve.",
    ],
  },

  {
    id: 5,
    name: "Pizza",
    category: "Usa",
    Ratings: 4.4,
    time: 45,
    images:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=781&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    description:
      "A delicious cheesy pizza topped with tomato sauce, mozzarella, and fresh toppings.",

    ingredients: [
      "Pizza dough",
      "Tomato sauce",
      "Mozzarella cheese",
      "Onion",
      "Bell pepper",
      "Olives",
      "Oregano",
      "Chili flakes",
    ],

    instructions: [
      "Prepare and roll out the pizza dough.",
      "Spread tomato sauce over the dough.",
      "Add mozzarella cheese and toppings.",
      "Sprinkle oregano and chili flakes.",
      "Bake in a preheated oven until the crust is golden.",
      "Slice and serve hot.",
    ],
  },

  {
    id: 6,
    name: "Eggs Benedict Burger",
    category: "Italian",
    Ratings: 4.8,
    time: 120,
    images:
      "https://images.unsplash.com/photo-1565299507177-b0ac66763828?q=80&w=722&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    description:
      "A creative burger combining a crispy bun, juicy patty, egg, and creamy sauce.",

    ingredients: [
      "Burger bun",
      "Beef or chicken patty",
      "Egg",
      "Cheese",
      "Lettuce",
      "Tomato",
      "Mayonnaise",
      "Salt",
      "Black pepper",
    ],

    instructions: [
      "Cook the burger patty until fully cooked.",
      "Toast the burger bun.",
      "Prepare a fried or poached egg.",
      "Place lettuce and tomato on the bun.",
      "Add the burger patty and cheese.",
      "Place the egg on top.",
      "Add sauce and cover with the top bun.",
      "Serve immediately.",
    ],
  },

  {
    id: 7,
    name: "Strawberry Cone",
    category: "Italian",
    Ratings: 4.7,
    time: 55,
    images:
      "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    description:
      "A sweet and creamy strawberry ice cream served in a crispy cone.",

    ingredients: [
      "Strawberries",
      "Milk",
      "Cream",
      "Sugar",
      "Vanilla extract",
      "Ice cream cone",
    ],

    instructions: [
      "Wash and cut the strawberries.",
      "Blend strawberries with sugar.",
      "Mix the strawberry mixture with cream and milk.",
      "Freeze the mixture until firm.",
      "Scoop the ice cream into a cone.",
      "Add fresh strawberries on top and serve.",
    ],
  },

  {
    id: 8,
    name: "Ramen",
    category: "Japan",
    Ratings: 4.5,
    time: 45,
    images:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    description:
      "A warm Japanese ramen bowl with noodles, vegetables, broth, and delicious toppings.",

    ingredients: [
      "Ramen noodles",
      "Chicken or vegetable broth",
      "Soy sauce",
      "Egg",
      "Green onion",
      "Mushrooms",
      "Garlic",
      "Ginger",
      "Sesame oil",
    ],

    instructions: [
      "Prepare the broth with garlic, ginger, and soy sauce.",
      "Cook the ramen noodles separately.",
      "Prepare the egg and vegetables.",
      "Add noodles to a bowl.",
      "Pour the hot broth over the noodles.",
      "Add egg, mushrooms, and green onions.",
      "Drizzle with sesame oil and serve.",
    ],
  },

  {
    id: 9,
    name: "Birthday Cake",
    category: "Japan",
    Ratings: 4.9,
    time: 46,
    images:
      "https://plus.unsplash.com/premium_photo-1680172800885-61c5f1fc188e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    description:
      "A soft and creamy celebration cake decorated with sweet frosting and fresh toppings.",

    ingredients: [
      "Flour",
      "Sugar",
      "Eggs",
      "Milk",
      "Butter",
      "Vanilla extract",
      "Baking powder",
      "Whipped cream",
      "Strawberries",
    ],

    instructions: [
      "Mix flour, baking powder, and sugar.",
      "Add eggs, milk, butter, and vanilla.",
      "Mix until the batter becomes smooth.",
      "Pour the batter into a cake pan.",
      "Bake until the cake is fully cooked.",
      "Allow the cake to cool.",
      "Cover with whipped cream.",
      "Decorate with strawberries and serve.",
    ],
  },

  {
    id: 10,
    name: "Bread Omelette",
    category: "French",
    Ratings: 4.6,
    time: 20,
    images:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    description:
      "A quick and tasty breakfast made with eggs, bread, vegetables, and simple seasonings.",

    ingredients: [
      "Bread",
      "Eggs",
      "Onion",
      "Tomato",
      "Green chili",
      "Coriander",
      "Salt",
      "Black pepper",
      "Oil",
    ],

    instructions: [
      "Beat the eggs in a bowl.",
      "Add chopped onion, tomato, chili, salt, and pepper.",
      "Heat oil in a pan.",
      "Pour the egg mixture into the pan.",
      "Place bread slices over the egg.",
      "Cook both sides until golden.",
      "Serve hot.",
    ],
  },

  {
    id: 11,
    name: "Mutton Kebab",
    category: "French",
    Ratings: 4.7,
    time: 40,
    images:
      "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    description:
      "Juicy and flavorful mutton kebabs prepared with herbs and aromatic spices.",

    ingredients: [
      "Mutton",
      "Onion",
      "Ginger garlic paste",
      "Yogurt",
      "Red chili powder",
      "Garam masala",
      "Coriander",
      "Lemon juice",
      "Salt",
      "Oil",
    ],

    instructions: [
      "Mix mutton with yogurt and spices.",
      "Add ginger garlic paste and lemon juice.",
      "Marinate the meat.",
      "Place the marinated meat onto skewers.",
      "Grill or cook until completely done.",
      "Turn the kebabs occasionally for even cooking.",
      "Serve hot with onions and lemon.",
    ],
  },

  {
    id: 12,
    name: "Sushi",
    category: "Japan",
    Ratings: 4.9,
    time: 54,
    images:
      "https://media.istockphoto.com/id/1053855542/photo/chopstick-with-nigiri-sushi-piece.webp?a=1&b=1&s=612x612&w=0&k=20&c=VIyA-ASoL44Ax-gTKB92447c7jgEdvt0jOPeV-S4UsQ=",

    description:
      "A traditional Japanese-style sushi dish made with seasoned rice and fresh toppings.",

    ingredients: [
      "Sushi rice",
      "Nori seaweed",
      "Fish or vegetables",
      "Rice vinegar",
      "Sugar",
      "Salt",
      "Soy sauce",
      "Wasabi",
    ],

    instructions: [
      "Cook the sushi rice.",
      "Season the rice with rice vinegar, sugar, and salt.",
      "Place a sheet of nori on a sushi mat.",
      "Spread the rice evenly over the nori.",
      "Add fish or vegetables in the center.",
      "Roll the sushi tightly.",
      "Cut the roll into pieces.",
      "Serve with soy sauce and wasabi.",
    ],
  },
];

export default recipes;