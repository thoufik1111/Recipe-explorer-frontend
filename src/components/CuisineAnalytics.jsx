import { useMemo } from "react";
import {
  Paper, Typography, Box, Grid
} from "@mui/material";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function CuisineAnalytics({ recipes, selectedCuisine }) {
  
  const analytics = useMemo(() => {
    if (!recipes.length) return null;

    const getNutrientValue = (nutrients, key) => {
      if (!nutrients || !nutrients[key]) return 0;
      return parseFloat(String(nutrients[key]).replace(/[^0-9.]/g, '')) || 0;
    };

    const getTimeValue = (timeStr) => {
      if (!timeStr) return 0;
      return parseInt(String(timeStr).replace(/[^0-9]/g, '')) || 0;
    };

    const totals = recipes.reduce((acc, recipe) => {
      acc.prepTime += getTimeValue(recipe.prep_time);
      acc.cookTime += getTimeValue(recipe.cook_time);
      acc.totalTime += getTimeValue(recipe.total_time);
      acc.calories += getNutrientValue(recipe.nutrients, 'calories');
      acc.protein += getNutrientValue(recipe.nutrients, 'protein');
      acc.fat += getNutrientValue(recipe.nutrients, 'fat');
      acc.sugar += getNutrientValue(recipe.nutrients, 'sugar');
      return acc;
    }, {
      prepTime: 0, cookTime: 0, totalTime: 0,
      calories: 0, protein: 0, fat: 0, sugar: 0
    });

    const count = recipes.length;
    return {
      avgPrepTime: Math.round(totals.prepTime / count),
      avgCookTime: Math.round(totals.cookTime / count),
      avgTotalTime: Math.round(totals.totalTime / count),
      avgCalories: Math.round(totals.calories / count),
      avgProtein: Math.round(totals.protein / count),
      avgFat: Math.round(totals.fat / count),
      avgSugar: Math.round(totals.sugar / count),
      recipeCount: count
    };
  }, [recipes]);

  if (!analytics || !selectedCuisine) return null;

  const timeData = [
    { name: 'Prep Time', value: analytics.avgPrepTime, unit: 'min' },
    { name: 'Cook Time', value: analytics.avgCookTime, unit: 'min' },
    { name: 'Total Time', value: analytics.avgTotalTime, unit: 'min' }
  ];

  const nutritionData = [
    { name: 'Calories', value: analytics.avgCalories, unit: 'kcal' },
    { name: 'Protein', value: analytics.avgProtein, unit: 'g' },
    { name: 'Fat', value: analytics.avgFat, unit: 'g' },
    { name: 'Sugar', value: analytics.avgSugar, unit: 'g' }
  ];

  return (
    <Paper sx={{ p: 3, mt: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        📈 {selectedCuisine} Analytics
      </Typography>
      
      <Typography variant="body2" color="text.secondary" mb={3}>
        Based on {analytics.recipeCount} recipes
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle1" fontWeight="medium" mb={2}>
            ⏱️ Average Cooking Times
          </Typography>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={timeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value, name) => [`${value} min`, name]} />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="subtitle1" fontWeight="medium" mb={2}>
            🥗 Average Nutrition Values
          </Typography>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={nutritionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value, name, props) => [`${value} ${props.payload.unit}`, name]} />
              <Bar dataKey="value" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </Grid>
      </Grid>

      {/* Quick Stats */}
      <Box mt={3}>
        <Grid container spacing={2}>
          {[
            { label: 'Avg Prep', value: `${analytics.avgPrepTime} min`, icon: '⏲️' },
            { label: 'Avg Cook', value: `${analytics.avgCookTime} min`, icon: '🔥' },
            { label: 'Avg Calories', value: `${analytics.avgCalories} kcal`, icon: '⚡' },
            { label: 'Recipes', value: analytics.recipeCount, icon: '📝' }
          ].map((stat, index) => (
            <Grid item xs={6} sm={3} key={index}>
              <Box textAlign="center" p={1} sx={{ backgroundColor: 'action.hover', borderRadius: 2 }}>
                <Typography variant="h6">{stat.icon}</Typography>
                <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                <Typography variant="h6" fontWeight="bold">{stat.value}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Paper>
  );
}