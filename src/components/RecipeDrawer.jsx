import {
  Drawer, Typography, Box, Divider,
  Accordion, AccordionSummary, AccordionDetails,
  LinearProgress, keyframes, Button
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { useState, useEffect } from "react";

const celebrationFloat = keyframes`
  0% { 
    transform: translateY(100px) rotate(0deg) scale(0);
    opacity: 0;
  }
  10% {
    opacity: 1;
    transform: translateY(80px) rotate(36deg) scale(0.5);
  }
  50% {
    transform: translateY(-20px) rotate(180deg) scale(1);
    opacity: 1;
  }
  100% {
    transform: translateY(-100px) rotate(360deg) scale(0.3);
    opacity: 0;
  }
`;

const slideIn = keyframes`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

export default function RecipeDrawer({ recipe, open, onClose }) {
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationEmojis, setCelebrationEmojis] = useState([]);

  useEffect(() => {
    if (open && recipe) {
      const rating = recipe.rating || 0;
      let emojis = [];
      
      if (rating >= 5) {
        emojis = ['🎉', '🎊', '🥳', '✨', '🎈', '🏆'];
      } else if (rating >= 4) {
        emojis = ['⭐', '🌟', '✨', '💫', '🌠', '⚡'];
      } else if (rating >= 3) {
        emojis = ['👏', '👍', '🙌', '👌', '💪', '🤝'];
      } else if (rating >= 2) {
        emojis = ['😐', '😑', '🤔', '😶', '🙂', '😊'];
      } else {
        emojis = ['😢', '😭', '💔', '😞', '😔', '🥺'];
      }
      
      setCelebrationEmojis(emojis);
      setShowCelebration(true);
      
      const timer = setTimeout(() => {
        setShowCelebration(false);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [open, recipe]);

  if (!recipe) return null;

  // Nutrients already object from backend
  const nutrients = recipe.nutrients || {};

  // Helper function to get nutrient value as number
  const getNutrientValue = (value) => {
    if (typeof value === 'string') {
      return parseFloat(value.replace(/[^0-9.]/g, '')) || 0;
    }
    return value || 0;
  };

  // Define max values for progress bars (adjust based on your data)
  const maxValues = {
    calories: 800,
    protein: 50,
    fat: 30,
    sugar: 50,
    carbohydrates: 100
  };

  // Render nutrition progress bar
  const renderNutritionBar = (label, value, maxValue, unit = 'g') => {
    const numValue = getNutrientValue(value);
    const percentage = Math.min((numValue / maxValue) * 100, 100);
    
    return (
      <Box mb={2} key={label}>
        <Box display="flex" justifyContent="space-between" mb={0.5}>
          <Typography variant="body2" fontWeight="medium">
            {label}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {numValue}{unit}
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={percentage}
          sx={{
            height: 8,
            borderRadius: 4,
            backgroundColor: 'rgba(0,0,0,0.1)',
            '& .MuiLinearProgress-bar': {
              borderRadius: 4,
              backgroundColor: percentage > 80 ? '#f44336' : 
                             percentage > 60 ? '#ff9800' : '#4caf50'
            }
          }}
        />
      </Box>
    );
  };

  return (
    <>
      <Drawer 
        anchor="right" 
        open={open} 
        onClose={onClose}
        sx={{
          '& .MuiDrawer-paper': {
            animation: open ? `${slideIn} 0.5s ease-out` : 'none'
          }
        }}
      >
        <Box sx={{ width: 400, p: 3, position: 'relative', overflow: 'hidden' }}>

        {/* Celebration Animation Overlay */}
        {showCelebration && (
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              pointerEvents: 'none',
              zIndex: 1000,
              overflow: 'hidden'
            }}
          >
            {celebrationEmojis.map((emoji, index) => (
              <Box
                key={index}
                sx={{
                  position: 'absolute',
                  fontSize: '2rem',
                  left: `${Math.random() * 80 + 10}%`,
                  animation: `${celebrationFloat} 3s ease-out`,
                  animationDelay: `${index * 0.2}s`
                }}
              >
                {emoji}
              </Box>
            ))}
          </Box>
        )}

        {/* Title */}
        <Typography variant="h5" fontWeight="bold">
          {recipe.title}
        </Typography>

        <Typography color="text.secondary">
          {recipe.cuisine}
        </Typography>

        <Divider sx={{ my: 2 }} />

        {/* Description */}
        <Typography mb={2}>
          {recipe.description}
        </Typography>

        {/* Time Accordion */}
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>
              ⏱ Total Time: {recipe.total_time} mins
            </Typography>
          </AccordionSummary>

          <AccordionDetails>
            <Typography>Prep Time: {recipe.prep_time} mins</Typography>
            <Typography>Cook Time: {recipe.cook_time} mins</Typography>
          </AccordionDetails>
        </Accordion>

        {/* Nutrition Progress Bars */}
        <Divider sx={{ my: 2 }} />

        <Typography variant="h6" mb={2}>
          📊 Nutrition Facts
        </Typography>

        <Box>
          {nutrients.calories && renderNutritionBar('Calories', nutrients.calories, maxValues.calories, ' kcal')}
          {nutrients.protein && renderNutritionBar('Protein', nutrients.protein, maxValues.protein)}
          {nutrients.fat && renderNutritionBar('Fat', nutrients.fat, maxValues.fat)}
          {nutrients.sugar && renderNutritionBar('Sugar', nutrients.sugar, maxValues.sugar)}
          {nutrients.carbohydrates && renderNutritionBar('Carbohydrates', nutrients.carbohydrates, maxValues.carbohydrates)}
          
          {/* Show other nutrients as simple text if they don't fit the main categories */}
          {Object.entries(nutrients)
            .filter(([key]) => !['calories', 'protein', 'fat', 'sugar', 'carbohydrates'].includes(key.toLowerCase()))
            .map(([key, value]) => (
              <Box key={key} display="flex" justifyContent="space-between" py={0.5}>
                <Typography variant="body2" sx={{ textTransform: "capitalize" }}>
                  {key}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {value}
                </Typography>
              </Box>
            ))
          }
        </Box>

        {/* Servings */}
        <Divider sx={{ my: 2 }} />

        <Typography>
          🍽 Serves: {recipe.serves}
        </Typography>

        {/* View Recipe Button */}
        {recipe.url && (
          <>
            <Divider sx={{ my: 2 }} />
            <Button
              variant="contained"
              fullWidth
              endIcon={<OpenInNewIcon />}
              onClick={() => window.open(recipe.url, '_blank')}
              sx={{
                background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
                color: 'white',
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 'bold',
                textTransform: 'none',
                boxShadow: '0 3px 5px 2px rgba(102, 126, 234, .3)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #764ba2 30%, #667eea 90%)',
                  boxShadow: '0 4px 8px 3px rgba(102, 126, 234, .4)'
                }
              }}
            >
              View Full Recipe
            </Button>
          </>
        )}

        </Box>
      </Drawer>
    </>
  );
}
