import {
  Drawer, Box, Typography, Button, Slider, FormControl,
  InputLabel, Select, MenuItem, Divider, IconButton
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function FilterDrawer({ open, onClose, filters, onFiltersChange }) {
  
  const cuisines = [
    "Southern Recipes", "Southern Desserts", "Cajun and Creole Recipes", 
    "Soul Food Recipes", "Tex-Mex Recipes", "Jewish Recipes", 
    "New England Recipes", "Red Velvet Cake", "Peach Desserts", 
    "Breakfast and Brunch", "Southern Breakfast and Brunch", "Kosher Recipes"
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFiltersChange({
      rating: [0, 5],
      cuisine: "",
      totalTime: [0, 180],
      calories: [0, 1000]
    });
  };

  return (
    <Drawer anchor="left" open={open} onClose={onClose}>
      <Box sx={{ width: 320, p: 3 }}>
        
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h6" fontWeight="bold">
            🔍 Filters
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Rating Filter */}
        <Box mb={3}>
          <Typography gutterBottom fontWeight="medium">
            Rating Range
          </Typography>
          <Slider
            value={filters.rating}
            onChange={(e, value) => handleFilterChange('rating', value)}
            valueLabelDisplay="auto"
            min={0}
            max={5}
            step={0.1}
            marks={[
              { value: 0, label: '0' },
              { value: 2.5, label: '2.5' },
              { value: 5, label: '5' }
            ]}
          />
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Cuisine Filter */}
        <Box mb={3}>
          <FormControl fullWidth>
            <InputLabel>Cuisine</InputLabel>
            <Select
              value={filters.cuisine}
              label="Cuisine"
              onChange={(e) => handleFilterChange('cuisine', e.target.value)}
            >
              <MenuItem value="">All Cuisines</MenuItem>
              {cuisines.map(cuisine => (
                <MenuItem key={cuisine} value={cuisine}>
                  {cuisine}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Total Time Filter */}
        <Box mb={3}>
          <Typography gutterBottom fontWeight="medium">
            Total Time (minutes)
          </Typography>
          <Slider
            value={filters.totalTime}
            onChange={(e, value) => handleFilterChange('totalTime', value)}
            valueLabelDisplay="auto"
            min={0}
            max={180}
            step={5}
            marks={[
              { value: 0, label: '0' },
              { value: 60, label: '1h' },
              { value: 120, label: '2h' },
              { value: 180, label: '3h' }
            ]}
          />
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Calories Filter */}
        <Box mb={4}>
          <Typography gutterBottom fontWeight="medium">
            Calories Range
          </Typography>
          <Slider
            value={filters.calories}
            onChange={(e, value) => handleFilterChange('calories', value)}
            valueLabelDisplay="auto"
            min={0}
            max={1000}
            step={25}
            marks={[
              { value: 0, label: '0' },
              { value: 500, label: '500' },
              { value: 1000, label: '1000+' }
            ]}
          />
        </Box>

        {/* Clear Filters Button */}
        <Button 
          variant="outlined" 
          fullWidth 
          onClick={clearFilters}
          sx={{ mt: 2 }}
        >
          Clear All Filters
        </Button>

      </Box>
    </Drawer>
  );
}