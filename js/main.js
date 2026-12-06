var products = [
  {
    category: "Mediterranean",
    difficulty: "Easy",
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    image: "./image/photo-1546069901-ba9599a7e63c.avif",
    rating: 4.8,
    reviews: 445,
    prepTime: 20,
    cookTime: 35,
    servings: 2,
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing",
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing.",
    ],
    Nutrition: [
      { name: "Calories", value: "480 kcal" },
      { name: "Protein", value: "18g" },
      { name: "Carbohydrates", value: "58g" },
      { name: "Fat", value: "20g" },
      { name: "Fiber", value: "10g" },
      { name: "Sodium", value: "540mg" },
    ],
    ChefsTips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein",
    ],
  },
  {
    category: "Asian",
    difficulty: "Easy",
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    image: "./image/photo-1603133872878-684f208fb84b.avif",
    rating: 4.5,
    reviews: 324,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles.",
    ],
    Nutrition: [
      { name: "Calories", value: "320 kcal" },
      { name: "Protein", value: "34g" },
      { name: "Carbohydrates", value: "18g" },
      { name: "Fat", value: "12g" },
      { name: "Fiber", value: "5g" },
      { name: "Sodium", value: "840mg" },
    ],
    ChefsTips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch",
    ],
  },
  {
    category: "Italian",
    difficulty: "Intermediate",
    name: "Spaghetti Carbonara",
    description: "Creamy Roman pasta with eggs, pecorino, and crispy pancetta",
    image: "./image/photo-1612874742237-6526221588e3.avif",
    rating: 4.8,
    reviews: 234,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "400g spaghetti",
      "150g pancetta, diced",
      "3 large eggs",
      "50g Pecorino Romano, grated",
      "50g Parmesan, grated",
      "Freshly ground black pepper",
      "Salt for pasta water",
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
    ],
    Nutrition: [
      { name: "Calories", value: "540 kcal" },
      { name: "Protein", value: "28g" },
      { name: "Carbohydrates", value: "62g" },
      { name: "Fat", value: "18g" },
      { name: "Fiber", value: "3g" },
      { name: "Sodium", value: "680mg" },
    ],
    ChefsTips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      "Reserve extra pasta water - it's the secret to perfect creaminess",
      "Freshly grated cheese makes all the difference in flavor",
      "Never add cream - authentic carbonara is made with eggs only",
    ],
  },
  {
    category: "Asian",
    difficulty: "Easy",
    name: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    image: "./image/photo-1585032226651-759b368d7246.avif",
    rating: 4.6,
    reviews: 289,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread.",
    ],
    Nutrition: [
      { name: "Calories", value: "380 kcal" },
      { name: "Protein", value: "14g" },
      { name: "Carbohydrates", value: "48g" },
      { name: "Fat", value: "16g" },
      { name: "Fiber", value: "12g" },
      { name: "Sodium", value: "480mg" },
    ],
    ChefsTips: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired",
    ],
  },
  {
    category: "Italian",
    difficulty: "Intermediate",
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    image: "./image/photo-1574071318508-1cdbab80d002.avif",
    rating: 4.9,
    reviews: 512,
    prepTime: 90,
    cookTime: 12,
    servings: 2,
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping",
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
    ],
    Nutrition: [
      { name: "Calories", value: "580 kcal" },
      { name: "Protein", value: "24g" },
      { name: "Carbohydrates", value: "68g" },
      { name: "Fat", value: "22g" },
      { name: "Fiber", value: "4g" },
      { name: "Sodium", value: "920mg" },
    ],
    ChefsTips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture",
    ],
  },
  {
    category: "Indian",
    difficulty: "Intermediate",
    name: "Chicken Tikka Masala",
    description: "Tender marinated chicken in a creamy spiced tomato sauce",
    image: "./image/photo-1565557623262-b51c2513a641.avif",
    rating: 4.7,
    reviews: 389,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
    ],
    Nutrition: [
      { name: "Calories", value: "540 kcal" },
      { name: "Protein", value: "38g" },
      { name: "Carbohydrates", value: "24g" },
      { name: "Fat", value: "22g" },
      { name: "Fiber", value: "4g" },
      { name: "Sodium", value: "760mg" },
    ],
    ChefsTips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice",
    ],
  },
  {
    category: "Mexican",
    difficulty: "Easy",
    name: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    image: "./image/photo-1565299585323-38d6b0865b47.avif",
    rating: 4.6,
    reviews: 278,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "Fresh cilantro",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa",
    ],
    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
    ],
    Nutrition: [
      { name: "Calories", value: "420 kcal" },
      { name: "Protein", value: "26g" },
      { name: "Carbohydrates", value: "32g" },
      { name: "Fat", value: "20g" },
      { name: "Fiber", value: "4g" },
      { name: "Sodium", value: "780mg" },
    ],
    ChefsTips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option",
    ],
  },
  {
    difficulty: "Intermediate",
    category: "Asian",
    name: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    image: "./image/photo-1559314809-0d155014e29e.avif",
    rating: 4.8,
    reviews: 445,
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro",
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro.",
    ],
    Nutrition: [
      { name: "Calories", value: "540 kcal" },
      { name: "Protein", value: "32g" },
      { name: "Carbohydrates", value: "62g" },
      { name: "Fat", value: "16g" },
      { name: "Fiber", value: "4g" },
      { name: "Sodium", value: "1120mg" },
    ],
    ChefsTips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook",
    ],
  },
];
var services = 0;
var employees = "ingredients";
var count = [
  { id: "ingredients", label: "Ingredients", icon: "fa-list-check" },
  { id: "instructions", label: "Instructions", icon: "fa-book-open" },
  { id: "nutrition", label: "Nutrition", icon: "fa-chart-pie" },
  { id: "tips", label: "Chef's Tips", icon: "fa-lightbulb" },
];
var myArray = [
  { icon: "fa-fire", bg: "#ffedd5", color: "#f97316" },
  { icon: "fa-dumbbell", bg: "#dbeafe", color: "#2563eb" },
  { icon: "fa-wheat-awn", bg: "#fef3c7", color: "#d97706" },
  { icon: "fa-droplet", bg: "#fee2e2", color: "#dc2626" },
  { icon: "fa-seedling", bg: "#dcfce7", color: "#16a34a" },
  { icon: "fa-cube", bg: "#fce7f3", color: "#db2777" },
];
function getData() {
  var content = "";
  for (let i = 0; i < count.length; i++) {
    var itemsClass = "";
    if (count[i].id === employees) {
      itemsClass = "active";
    }
    content += `
      <button class="tab-button ${itemsClass}" onclick="displayProducts('${count[i].id}')">
        <i class="fa-solid ${count[i].icon}"></i> ${count[i].label}
      </button>`;
  }
  return content;
}
function myFunction(myObject) {
  var content = "";
  if (employees === "ingredients") {
    content += '<div class="content-box items-box">';
    for (let i = 0; i < myObject.ingredients.length; i++) {
      content += `
        <div class="item-row">
          <span class="number-circle">${i + 1}</span>
          <span>${myObject.ingredients[i]}</span>
        </div>`;
    }
    content += "</div>";
  } else if (employees === "instructions") {
    content += '<div class="content-box list-box">';
    for (let i = 0; i < myObject.instructions.length; i++) {
      content += `
        <div class="step-row">
          <span class="step-number">${i + 1}</span>
          <span>${myObject.instructions[i]}</span>
        </div>`;
    }
    content += "</div>";
  } else if (employees === "nutrition") {
    content += '<div class="data-grid">';
    for (let i = 0; i < myObject.Nutrition.length; i++) {
      let element = myArray[i];
      content += `
        <div class="data-card">
          <div class="data-left">
            <span class="data-icon" style="background:${element.bg}; color:${element.color}">
              <i class="fa-solid ${element.icon}"></i>
            </span>
            <span>${myObject.Nutrition[i].name}</span>
          </div>
          <strong>${myObject.Nutrition[i].value}</strong>
        </div>`;
    }
    content += "</div>";
  } else if (employees === "tips") {
    content += '<div class="alert-list">';
    for (let i = 0; i < myObject.ChefsTips.length; i++) {
      content += `
        <div class="alert-box">
          <i class="fa-solid fa-circle-check"></i>
          <span>${myObject.ChefsTips[i]}</span>
        </div>`;
    }
    content += "</div>";
  }
  return content;
}
function showData() {
  var myObject = products[services];
  var card = `
    <div class="post-card">
      <div class="image-box" style="background-image: url('${myObject.image}')">
        <div class="rating-box">
          <i class="fa-solid fa-star"></i>
          <strong>${myObject.rating}</strong>
          <small>(${myObject.reviews} reviews)</small>
        </div>
        <div class="stats-card">
          <div class="stat">
            <i class="fa-solid fa-clock" style="color:#f97316"></i>
            <span>Prep Time</span>
            <strong>${myObject.prepTime} min</strong>
          </div>
          <div class="stat">
            <i class="fa-solid fa-fire-burner" style="color:#ef4444"></i>
            <span>Cook Time</span>
            <strong>${myObject.cookTime} min</strong>
          </div>
          <div class="stat">
            <i class="fa-solid fa-user-group" style="color:#3b82f6"></i>
            <span>Servings</span>
            <strong>${myObject.servings} people</strong>
          </div>
        </div>
      </div>
      <div class="info-box">
        <div class="badge-list">
          <span class="level-box">${myObject.difficulty}</span>
          <span class="category-box">${myObject.category}</span>
        </div>
        <div class="title-row">
          <div>
            <h2 class="post-title">${myObject.name}</h2>
            <p class="post-text">${myObject.description}</p>
          </div>
          <div class="icon-btns">
            <button class="icon-btn"><i class="fa-solid fa-bookmark"></i></button>
            <button class="icon-btn"><i class="fa-solid fa-share-nodes"></i></button>
          </div>
        </div>
        <div class="tabs-list">${getData()}</div>
        <div class="tab-box">${myFunction(myObject)}</div>
        <div class="post-footer">
          <button class="btn-primary" onclick="changeProduct()">
            <i class="fa-solid fa-rotate"></i> Try Another Recipe
          </button>
        </div>
      </div>
    </div>`;
  var container = document.getElementById("displayInData");
  container.innerHTML = card;
}
function displayProducts(selectedItem) {
  employees = selectedItem;
  showData();
}
function changeProduct() {
  services++;
  if (services >= products.length) {
    services = 0;
  }
  showData();
}
showData();
