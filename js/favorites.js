// js/favorites.js
const favoritesGrid = document.getElementById('favorites-grid');
const clearBtn = document.getElementById('clear-favorites');
const noFavoritesMessage = document.getElementById('no-favorites-message');

document.addEventListener('DOMContentLoaded', renderFavorites);

function renderFavorites() {
    const favorites = getFavorites();
    
    if (favorites.length === 0) {
        favoritesGrid.innerHTML = '';
        noFavoritesMessage.classList.remove('hidden');
        clearBtn.style.display = 'none';
        return;
    }

    noFavoritesMessage.classList.add('hidden');
    clearBtn.style.display = 'block';
    favoritesGrid.innerHTML = '';

    // We use the simplified object we saved in localStorage
    favorites.forEach(recipe => {
        // Map the saved data to match the API structure expected by createRecipeCard()
        const mappedRecipe = {
            idMeal: recipe.id,
            strMeal: recipe.strMeal,
            strMealThumb: recipe.strMealThumb
        };
        
        // Append card and add a specific "Remove" button for the favorites page
        favoritesGrid.innerHTML += `
            <div class="favorite-item">
                ${createRecipeCard(mappedRecipe)}
                <button class="remove-fav-btn" data-id="${recipe.id}">
                    <i class="fa-solid fa-trash"></i> Remove
                </button>
            </div>
        `;
    });

    attachRemoveListeners();
}

function attachRemoveListeners() {
    const removeBtns = document.querySelectorAll('.remove-fav-btn');
    removeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idToRemove = e.currentTarget.dataset.id;
            // Hack to use existing toggle function: pass an object with just the ID
            toggleFavorite({ id: idToRemove }); 
            renderFavorites(); // Re-render the grid
        });
    });
}

clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all favorite recipes?')) {
        localStorage.removeItem('recipe_favorites');
        renderFavorites();
    }
});