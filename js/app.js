// js/app.js

// --- Theme Management ---
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Check local storage for saved theme, default to light
const savedTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    if (!themeToggleBtn) return;
    const icon = themeToggleBtn.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fa-solid fa-sun';
    } else {
        icon.className = 'fa-solid fa-moon';
    }
}

// --- Favorites Management (LocalStorage) ---
function getFavorites() {
    return JSON.parse(localStorage.getItem('recipe_favorites')) || [];
}

function isFavorite(id) {
    const favorites = getFavorites();
    return favorites.some(recipe => recipe.id === id);
}

function toggleFavorite(recipeObj) {
    let favorites = getFavorites();
    const existingIndex = favorites.findIndex(r => r.id === recipeObj.id);

    if (existingIndex >= 0) {
        // Remove if it exists
        favorites.splice(existingIndex, 1);
    } else {
        // Add if it doesn't
        favorites.push(recipeObj);
    }
    
    localStorage.setItem('recipe_favorites', JSON.stringify(favorites));
    return existingIndex < 0; // Returns true if added, false if removed
}

// --- Shared UI Helpers ---
// Generates the HTML for a single recipe card to keep styling consistent across pages
function createRecipeCard(recipe) {
    const isFav = isFavorite(recipe.idMeal);
    const heartClass = isFav ? 'fa-solid' : 'fa-regular';
    
    return `
        <div class="recipe-card" data-id="${recipe.idMeal}">
            <img src="${recipe.strMealThumb}/preview" alt="${recipe.strMeal}" loading="lazy">
            <div class="card-content">
                <h3>${recipe.strMeal}</h3>
                <a href="recipe.html?id=${recipe.idMeal}" class="btn view-btn">View Recipe</a>
            </div>
        </div>
    `;
}