// js/index.js
const API_BASE = 'https://www.themealdb.com/api/json/v1/1';
const recipeGrid = document.getElementById('recipe-grid');
const resultsTitle = document.getElementById('results-title');
const categoryBtns = document.querySelectorAll('.category-btn');
const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');
const searchType = document.getElementById('search-type');

// Initialize Homepage
document.addEventListener('DOMContentLoaded', () => {
    fetchRecipesByCategory('Indian', 'Discover Indian Recipes');
});

// Category Navigation
categoryBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Update active class
        categoryBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        const category = e.target.dataset.category;
        handleCategorySelection(category);
    });
});

function handleCategorySelection(category) {
    // Mapping custom categories to TheMealDB endpoints
    switch(category) {
        case 'Indian':
            fetchRecipesByCategory('Indian', 'Discover Indian Recipes');
            break;
        case 'Tamil Nadu':
            // API lacks this specific region, so we search for common South Indian keywords
            fetchRecipesBySearch('Dal', 'Tamil Nadu & South Indian Inspired');
            break;
        case 'Snacks':
            // Mapping Snacks to 'Starter' category
            fetchRecipesByFilter('c=Starter', 'Delicious Snacks & Starters');
            break;
        case 'World':
            fetchRecipesByCategory('Italian', 'Explore World Foods');
            break;
    }
}

// Search Functionality
searchBtn.addEventListener('click', executeSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') executeSearch();
});

function executeSearch() {
    const query = searchInput.value.trim();
    if (!query) return;

    // Reset active category buttons when doing a custom search
    categoryBtns.forEach(b => b.classList.remove('active'));

    const type = searchType.value;
    if (type === 'name') {
        fetchRecipesBySearch(query, `Search results for "${query}"`);
    } else {
        fetchRecipesByFilter(`i=${query}`, `Recipes with "${query}"`);
    }
}

// --- API Fetchers ---
async function fetchRecipesByCategory(area, title) {
    fetchRecipesByFilter(`a=${area}`, title);
}

async function fetchRecipesByFilter(filterString, title) {
    showLoading();
    try {
        const res = await fetch(`${API_BASE}/filter.php?${filterString}`);
        const data = await res.json();
        renderRecipes(data.meals, title);
    } catch (error) {
        showError('Failed to fetch recipes. Please try again later.');
    }
}

async function fetchRecipesBySearch(query, title) {
    showLoading();
    try {
        const res = await fetch(`${API_BASE}/search.php?s=${query}`);
        const data = await res.json();
        renderRecipes(data.meals, title);
    } catch (error) {
        showError('Failed to fetch recipes.');
    }
}

// --- Rendering ---
function renderRecipes(meals, title) {
    resultsTitle.textContent = title;
    recipeGrid.innerHTML = '';

    if (!meals) {
        recipeGrid.innerHTML = `<div class="empty-state">No recipes found. Try a different search!</div>`;
        return;
    }

    meals.forEach(meal => {
        recipeGrid.innerHTML += createRecipeCard(meal);
    });
}

function showLoading() {
    recipeGrid.innerHTML = '<div class="loading-spinner">Loading recipes...</div>';
}

function showError(msg) {
    recipeGrid.innerHTML = `<div class="error-msg">${msg}</div>`;
}