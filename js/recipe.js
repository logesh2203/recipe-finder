// js/recipe.js
const API_BASE = 'https://www.themealdb.com/api/json/v1/1';
const detailsContainer = document.getElementById('recipe-details-container');
const favoriteBtn = document.getElementById('favorite-btn');

// Get recipe ID from URL
const urlParams = new URLSearchParams(window.location.search);
const recipeId = urlParams.get('id');

let currentRecipe = null;

document.addEventListener('DOMContentLoaded', () => {
    if (recipeId) {
        fetchRecipeDetails(recipeId);
    } else {
        detailsContainer.innerHTML = '<div class="error-msg">Recipe not found.</div>';
    }
});

async function fetchRecipeDetails(id) {
    try {
        const res = await fetch(`${API_BASE}/lookup.php?i=${id}`);
        const data = await res.json();
        
        if (data.meals) {
            currentRecipe = data.meals[0];
            renderRecipeDetails(currentRecipe);
            updateFavoriteButton();
        } else {
            detailsContainer.innerHTML = '<div class="error-msg">Recipe not found.</div>';
        }
    } catch (error) {
        detailsContainer.innerHTML = '<div class="error-msg">Failed to load details.</div>';
    }
}

function renderRecipeDetails(meal) {
    // TheMealDB returns ingredients as flat numbered keys (strIngredient1, strIngredient2...)
    // We need to parse them out into a clean array
    let ingredientsHTML = '';
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        
        if (ingredient && ingredient.trim() !== '') {
            ingredientsHTML += `<li><span>${ingredient}</span> <span class="measure">${measure}</span></li>`;
        }
    }

    // Replace line breaks in instructions with HTML paragraphs
    const formattedInstructions = meal.strInstructions
        .split('\n')
        .filter(step => step.trim() !== '')
        .map(step => `<p>${step}</p>`)
        .join('');

    detailsContainer.innerHTML = `
        <div class="recipe-hero">
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <div class="recipe-title-wrapper">
                <h2>${meal.strMeal}</h2>
                <div class="tags">
                    ${meal.strCategory ? `<span class="tag">${meal.strCategory}</span>` : ''}
                    ${meal.strArea ? `<span class="tag">${meal.strArea}</span>` : ''}
                </div>
            </div>
        </div>
        
        <div class="recipe-content">
            <div class="ingredients-section">
                <h3>Ingredients</h3>
                <ul class="ingredients-list">
                    ${ingredientsHTML}
                </ul>
            </div>
            
            <div class="instructions-section">
                <h3>Instructions</h3>
                <div class="instructions-text">
                    ${formattedInstructions}
                </div>
                ${meal.strYoutube ? `
                    <a href="${meal.strYoutube}" target="_blank" class="btn primary-btn youtube-btn">
                        <i class="fa-brands fa-youtube"></i> Watch Video Tutorial
                    </a>
                ` : ''}
            </div>
        </div>
    `;
}

// Handle Favorite Toggling on the detail page
favoriteBtn.addEventListener('click', () => {
    if (!currentRecipe) return;

    // Create a simplified object to store in local storage to save space
    const recipeToSave = {
        id: currentRecipe.idMeal,
        strMeal: currentRecipe.strMeal,
        strMealThumb: currentRecipe.strMealThumb
    };

    const isNowFavorite = toggleFavorite(recipeToSave);
    updateFavoriteButton();
});

function updateFavoriteButton() {
    if (!currentRecipe) return;
    const isFav = isFavorite(currentRecipe.idMeal);
    const icon = favoriteBtn.querySelector('i');
    
    if (isFav) {
        icon.className = 'fa-solid fa-heart';
        icon.style.color = 'var(--primary-color)';
    } else {
        icon.className = 'fa-regular fa-heart';
        icon.style.color = 'var(--text-color)';
    }
}