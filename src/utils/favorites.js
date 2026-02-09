// Utility functions for managing favorite recipes in localStorage

export const getFavorites = () => {
  try {
    const favorites = localStorage.getItem('recipe-favorites');
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error reading favorites:', error);
    return [];
  }
};

export const addToFavorites = (recipeId) => {
  try {
    const favorites = getFavorites();
    if (!favorites.includes(recipeId)) {
      favorites.push(recipeId);
      localStorage.setItem('recipe-favorites', JSON.stringify(favorites));
    }
    return favorites;
  } catch (error) {
    console.error('Error adding to favorites:', error);
    return getFavorites();
  }
};

export const removeFromFavorites = (recipeId) => {
  try {
    const favorites = getFavorites();
    const updated = favorites.filter(id => id !== recipeId);
    localStorage.setItem('recipe-favorites', JSON.stringify(updated));
    return updated;
  } catch (error) {
    console.error('Error removing from favorites:', error);
    return getFavorites();
  }
};

export const isFavorite = (recipeId) => {
  return getFavorites().includes(recipeId);
};