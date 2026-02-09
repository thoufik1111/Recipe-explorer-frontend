import { useState } from "react";
import {
  IconButton, Menu, MenuItem, Typography, Box, Divider, Badge,
  Button, Chip, Paper
} from "@mui/material";
import { Compare, Close } from "@mui/icons-material";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function RecipeComparison({ recipes }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRecipes, setSelectedRecipes] = useState([]);
  const [showComparison, setShowComparison] = useState(false);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const toggleRecipeSelection = (recipe) => {
    if (selectedRecipes.find(r => r.id === recipe.id)) {
      setSelectedRecipes(selectedRecipes.filter(r => r.id !== recipe.id));
    } else if (selectedRecipes.length < 3) {
      setSelectedRecipes([...selectedRecipes, recipe]);
    }
  };

  const getNutrientValue = (nutrients, key) => {
    if (!nutrients || !nutrients[key]) return 0;
    const value = nutrients[key];
    return parseFloat(String(value).replace(/[^0-9.]/g, '')) || 0;
  };

  const getComparisonData = () => {
    // Get all unique nutrient keys from selected recipes
    const allNutrients = new Set();
    selectedRecipes.forEach(recipe => {
      if (recipe.nutrients) {
        Object.keys(recipe.nutrients).forEach(key => allNutrients.add(key));
      }
    });

    return Array.from(allNutrients).map(nutrient => {
      const data = { nutrient: nutrient.charAt(0).toUpperCase() + nutrient.slice(1) };
      selectedRecipes.forEach((recipe, index) => {
        data[`Recipe ${index + 1}`] = getNutrientValue(recipe.nutrients, nutrient);
      });
      return data;
    }).filter(item => 
      // Filter out nutrients where all values are 0
      selectedRecipes.some((_, index) => item[`Recipe ${index + 1}`] > 0)
    );
  };

  const clearSelection = () => {
    setSelectedRecipes([]);
    setShowComparison(false);
  };

  if (showComparison && selectedRecipes.length >= 2) {
    return (
      <Paper sx={{ p: 3, mt: 2 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" fontWeight="bold">
            📊 Recipe Comparison
          </Typography>
          <Button onClick={clearSelection} startIcon={<Close />}>
            Close
          </Button>
        </Box>

        <Box mb={2}>
          {selectedRecipes.map((recipe, index) => (
            <Chip
              key={recipe.id}
              label={`${index + 1}. ${recipe.title}`}
              color="primary"
              variant="outlined"
              sx={{ mr: 1, mb: 1 }}
            />
          ))}
        </Box>

        <ResponsiveContainer width="100%" height={500}>
          <BarChart data={getComparisonData()} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="nutrient" 
              angle={-45}
              textAnchor="end"
              height={80}
              interval={0}
            />
            <YAxis />
            <Tooltip />
            <Legend />
            {selectedRecipes.map((_, index) => (
              <Bar
                key={index}
                dataKey={`Recipe ${index + 1}`}
                fill={['#8884d8', '#82ca9d', '#ffc658'][index]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </Paper>
    );
  }

  return (
    <>
      <IconButton onClick={handleClick} color="primary">
        <Badge badgeContent={selectedRecipes.length} color="error">
          <Compare />
        </Badge>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{ sx: { width: 350, maxHeight: 400 } }}
      >
        <Box px={2} py={1}>
          <Typography variant="h6" fontWeight="bold">
            📊 Compare Recipes
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Select 2-3 recipes to compare
          </Typography>
        </Box>
        <Divider />

        {selectedRecipes.length > 0 && (
          <Box px={2} py={1}>
            <Typography variant="subtitle2" gutterBottom>Selected:</Typography>
            {selectedRecipes.map((recipe, index) => (
              <Chip
                key={recipe.id}
                label={`${index + 1}. ${recipe.title}`}
                size="small"
                onDelete={() => toggleRecipeSelection(recipe)}
                sx={{ mr: 0.5, mb: 0.5 }}
              />
            ))}
            {selectedRecipes.length >= 2 && (
              <Button
                fullWidth
                variant="contained"
                size="small"
                onClick={() => {
                  setShowComparison(true);
                  handleClose();
                }}
                sx={{ mt: 1 }}
              >
                Compare Now
              </Button>
            )}
          </Box>
        )}

        <Divider />

        {recipes.slice(0, 10).map(recipe => (
          <MenuItem
            key={recipe.id}
            onClick={() => toggleRecipeSelection(recipe)}
            disabled={selectedRecipes.length >= 3 && !selectedRecipes.find(r => r.id === recipe.id)}
            sx={{
              backgroundColor: selectedRecipes.find(r => r.id === recipe.id) ? 'action.selected' : 'inherit'
            }}
          >
            <Box>
              <Typography fontWeight="medium">
                {recipe.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {recipe.cuisine}
              </Typography>
            </Box>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}