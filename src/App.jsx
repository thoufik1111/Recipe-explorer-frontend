import {
  Container,
  Typography,
  Box,
  IconButton
} from "@mui/material";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

import RecipeTable from "./components/RecipeTable";
import RecipeDrawer from "./components/RecipeDrawer";
import FavoritesMenu from "./components/FavoritesMenu";
import RecipeComparison from "./components/RecipeComparison";
import CuisineAnalytics from "./components/CuisineAnalytics";
import FloatingFoodBackground from "./components/FloatingFoodBackground";
import PremiumBackground from "./components/PremiumBackground";
import { useState } from "react";

export default function App({ mode, setMode }) {

  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [allRecipes, setAllRecipes] = useState([]);
  const [currentFilters, setCurrentFilters] = useState({ cuisine: "" });

  const toggleTheme = () => {
    setMode(mode === "light" ? "dark" : "light");
  };

  return (
    <Box sx={{ 
      minHeight: "100vh", 
      pt: 4,
      transition: 'all 0.3s ease-in-out',
      position: 'relative'
    }}>

      <PremiumBackground mode={mode} />
      <FloatingFoodBackground />

      <Container maxWidth="lg">

        {/* HEADER */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
          sx={{
            background: mode === 'light' 
              ? 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)'
              : 'linear-gradient(135deg, rgba(45,55,72,0.9) 0%, rgba(45,55,72,0.7) 100%)',
            backdropFilter: 'blur(10px)',
            borderRadius: 4,
            p: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
          }}
        >

          <Box display="flex" alignItems="center" gap={1}>
            <Typography 
              variant="h4" 
              fontWeight="bold"
              sx={{
                background: mode === 'light'
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  : 'linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              🍲 Recipe Explorer
            </Typography>
            <FavoritesMenu 
              recipes={allRecipes} 
              onSelectRecipe={setSelectedRecipe}
            />
            <RecipeComparison recipes={allRecipes} />
          </Box>

          <Box display="flex" alignItems="center" gap={1}>
            <IconButton 
              onClick={toggleTheme}
              sx={{
                background: mode === 'light'
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  : 'linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)',
                color: 'white',
                '&:hover': {
                  transform: 'scale(1.1)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              {mode === "light"
                ? <DarkModeIcon />
                : <LightModeIcon />}
            </IconButton>
          </Box>

        </Box>

        <Typography 
          color="text.secondary" 
          mb={3}
          sx={{
            fontSize: '1.1rem',
            fontWeight: 500,
            textAlign: 'center'
          }}
        >
          Discover & explore delicious recipes from around the world
        </Typography>

        {/* TABLE */}
        <RecipeTable 
          onSelect={(recipe) => setSelectedRecipe(recipe)}
          onRecipesLoad={(recipes) => setAllRecipes(recipes)}
          onFiltersChange={(filters) => setCurrentFilters(filters)}
        />

        {/* CUISINE ANALYTICS */}
        <CuisineAnalytics 
          recipes={allRecipes}
          selectedCuisine={currentFilters.cuisine}
        />

        {/* DRAWER */}
        <RecipeDrawer
          recipe={selectedRecipe}
          open={Boolean(selectedRecipe)}
          onClose={() => setSelectedRecipe(null)}
        />

      </Container>

    </Box>
  );
}
