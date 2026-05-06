const API_KEY = "44822bf34c134326b26b38e7093ffcf2";
const BASE_URL = "https://api.spoonacular.com/recipes";

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const message = document.getElementById("message");
const recipesContainer = document.getElementById("recipes");
const detailsPanel = document.getElementById("details");
const detailsContent = document.getElementById("details-content");
const closeDetailsButton = document.getElementById("close-details");

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const query = searchInput.value.trim();

  if (!query) {
    showMessage("Please enter a recipe name to search.", true);
    return;
  }

  searchRecipes(query);
});

closeDetailsButton.addEventListener("click", function () {
  detailsPanel.classList.add("hidden");
  detailsContent.innerHTML = "";
});

async function searchRecipes(query) {
  if (API_KEY === "YOUR_API_KEY") {
    showMessage("Add your Spoonacular API key in script.js before searching.", true);
    return;
  }

  showMessage("Loading recipes...");
  recipesContainer.innerHTML = "";
  detailsPanel.classList.add("hidden");

  try {
    const url = `${BASE_URL}/complexSearch?query=${encodeURIComponent(query)}&number=6&apiKey=${API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Recipe search failed. Please check your API key.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      showMessage("No recipes found. Try a different search.", true);
      return;
    }

    showMessage("");
    displayRecipes(data.results);
  } catch (error) {
    showMessage(error.message, true);
  }
}

function displayRecipes(recipes) {
  recipesContainer.innerHTML = "";

  recipes.forEach(function (recipe) {
    const card = document.createElement("article");
    card.className = "recipe-card";

    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}">
      <div class="recipe-card-content">
        <h2>${recipe.title}</h2>
        <button type="button">View Details</button>
      </div>
    `;

    const detailsButton = card.querySelector("button");
    detailsButton.addEventListener("click", function () {
      getRecipeDetails(recipe.id);
    });

    recipesContainer.appendChild(card);
  });
}

async function getRecipeDetails(recipeId) {
  showMessage("Loading recipe details...");
  detailsPanel.classList.add("hidden");
  detailsContent.innerHTML = "";

  try {
    const url = `${BASE_URL}/${recipeId}/information?includeNutrition=false&apiKey=${API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Could not load recipe details.");
    }

    const recipe = await response.json();
    showMessage("");
    displayRecipeDetails(recipe);
  } catch (error) {
    showMessage(error.message, true);
  }
}

function displayRecipeDetails(recipe) {
  const ingredients = recipe.extendedIngredients || [];
  const instructions = recipe.instructions || "Instructions are not available for this recipe.";

  detailsContent.innerHTML = `
    <h2>${recipe.title}</h2>
    <h3>Ingredients</h3>
    <ul>
      ${ingredients.map(function (item) {
        return `<li>${item.original}</li>`;
      }).join("")}
    </ul>
    <h3>Instructions</h3>
    <div>${instructions}</div>
  `;

  detailsPanel.classList.remove("hidden");
  detailsPanel.scrollIntoView({ behavior: "smooth" });
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.className = isError ? "message error" : "message";
}
