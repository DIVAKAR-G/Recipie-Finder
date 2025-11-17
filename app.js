const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");
const resultDiv = document.getElementById("result");
const resultTitle = document.getElementById("result-title");
const detailView = document.getElementById("detail-view");

let favorites = [];

searchBtn.addEventListener("click", fetchMeals);
searchInput.addEventListener("keydown", (e)=>{
    if(e.key === "Enter") fetchMeals();
});

async function fetchMeals(){
    const query = searchInput.value.trim();
    if(query === ""){ alert("Enter a name!"); return; }

    detailView.classList.add("hidden");
    resultTitle.textContent = `Results for "${query}"`;

    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await response.json();

    resultDiv.innerHTML = "";

    if(!data.meals){
        resultDiv.innerHTML = `<p>No recipes found!</p>`;
        return;
    }

    data.meals.forEach(meal =>{
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${meal.strMealThumb}">
            <h3>${meal.strMeal}</h3>
        `;

        card.addEventListener("click", () => showDetails(meal));
        resultDiv.appendChild(card);
    });
}

function showDetails(meal){
    resultDiv.innerHTML = "";
    detailView.classList.remove("hidden");

    const ingredients = [];
    for(let i=1; i<=20; i++){
        const ing = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        if(ing) ingredients.push(`${ing} - ${measure}`);
    }

    detailView.innerHTML = `
        <h2>${meal.strMeal}</h2>
        <img src="${meal.strMealThumb}">
        <button class="favorite-btn" onclick="addFavorite('${meal.idMeal}', '${meal.strMeal}', '${meal.strMealThumb}')">❤ Add to Favorites</button>
        <h3>Ingredients</h3>
        <ul>${ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
        <h3>Instructions</h3>
        <p>${meal.strInstructions}</p>
    `;
}

function addFavorite(id, name, thumb){
    if(favorites.length >= 2){
        alert("You can add only 2 favorites!");
        return;
    }

    favorites.push({id, name, thumb});
    alert(`${name} added to favorites`);
}
