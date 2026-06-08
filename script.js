async function getDishes() {
    const dishRef = document.getElementById("dish");
    const dishName = dishRef.value;
    console.log(dishName);

    const recipeAPIRef = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${dishName}`
    );

    const recipeJSON = await recipeAPIRef.json();

    const meals = recipeJSON.meals;
    console.log(recipeJSON);

    const mealRef = document.getElementById("meal");

    mealRef.innerHTML = "";

    meals.map((meal) => {
        mealRef.innerHTML += `
            <div>
                <img src="${meal.strMealThumb}" width="200" alt="${meal.strMeal}">
                <h2>${meal.strMeal}</h2>
            </div>
        `;
    });
}