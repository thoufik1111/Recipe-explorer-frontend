import { useState } from "react";
import {
  IconButton, Menu, MenuItem, Typography, Box, Divider, Badge
} from "@mui/material";
import { Favorite, FavoriteBorder } from "@mui/icons-material";
import { getFavorites } from "../utils/favorites";

export default function FavoritesMenu({ recipes, onSelectRecipe }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const favorites = getFavorites();
  const favoriteRecipes = recipes.filter(recipe => favorites.includes(recipe.id));

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelectFavorite = (recipe) => {
    onSelectRecipe(recipe);
    handleClose();
  };

  return (
    <>
      <IconButton onClick={handleClick} color="primary">
        <Badge badgeContent={favorites.length} color="error">
          <Favorite />
        </Badge>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          sx: { width: 300, maxHeight: 400 }
        }}
      >
        <Box px={2} py={1}>
          <Typography variant="h6" fontWeight="bold">
            ❤️ Favorite Recipes
          </Typography>
        </Box>
        <Divider />
        
        {favoriteRecipes.length === 0 ? (
          <MenuItem disabled>
            <Box display="flex" alignItems="center" gap={1}>
              <FavoriteBorder fontSize="small" />
              <Typography color="text.secondary">
                No favorites yet
              </Typography>
            </Box>
          </MenuItem>
        ) : (
          favoriteRecipes.map(recipe => (
            <MenuItem 
              key={recipe.id} 
              onClick={() => handleSelectFavorite(recipe)}
              sx={{ py: 1 }}
            >
              <Box>
                <Typography fontWeight="medium">
                  {recipe.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {recipe.cuisine} • {recipe.total_time} mins
                </Typography>
              </Box>
            </MenuItem>
          ))
        )}
      </Menu>
    </>
  );
}