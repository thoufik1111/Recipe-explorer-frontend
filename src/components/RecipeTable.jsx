import { useState, useEffect } from "react";
import API from "../services/api";
import FilterDrawer from "./FilterDrawer";
import FoodLoadingAnimation from "./FoodLoadingAnimation";
import SmartSearchInput from "./SmartSearchInput";
import { getFavorites, addToFavorites, removeFromFavorites, isFavorite } from "../utils/favorites";

import {
  Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Typography, Box, TextField,
  TablePagination, Rating, CircularProgress, Button, IconButton
} from "@mui/material";
import { Favorite, FavoriteBorder, FilterList } from "@mui/icons-material";

export default function RecipeTable({ onSelect, onRecipesLoad, onFiltersChange }) {

  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    rating: [0, 5],
    cuisine: "",
    totalTime: [0, 180],
    calories: [0, 1000]
  });

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    onFiltersChange && onFiltersChange(newFilters);
  };

  // ================= LOAD PAGINATED RECIPES =================
  const loadRecipes = async () => {
    setLoading(true);
    try {
      let url = `/recipes?page=${page + 1}&limit=${rowsPerPage}`;
      
      const res = await API.get(url);
      setRecipes(res.data.data);
      setTotal(res.data.total);
      onRecipesLoad && onRecipesLoad(res.data.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // ================= SEARCH RECIPES =================
  const searchRecipes = async () => {
    setLoading(true);
    try {
      let url = `/recipes/search?page=${page + 1}&limit=${rowsPerPage}`;
      
      // Add search term if exists
      if (search.trim()) {
        url += `&title=${encodeURIComponent(search)}`;
      }
      
      // Add filter parameters using correct API format
      if (filters.rating[0] > 0) {
        url += `&rating=>=${filters.rating[0]}`;
      }
      if (filters.rating[1] < 5) {
        url += `&rating=<=${filters.rating[1]}`;
      }
      if (filters.cuisine) {
        url += `&cuisine=${encodeURIComponent(filters.cuisine)}`;
      }
      if (filters.totalTime[0] > 0) {
        url += `&total_time=>=${filters.totalTime[0]}`;
      }
      if (filters.totalTime[1] < 180) {
        url += `&total_time=<=${filters.totalTime[1]}`;
      }
      if (filters.calories[0] > 0) {
        url += `&calories=>=${filters.calories[0]}`;
      }
      if (filters.calories[1] < 1000) {
        url += `&calories=<=${filters.calories[1]}`;
      }

      const res = await API.get(url);
      setRecipes(res.data.data);
      setTotal(res.data.total);
      onRecipesLoad && onRecipesLoad(res.data.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // Load favorites on mount
  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  // Load recipes when page, rowsPerPage, or filters change
  useEffect(() => {
    searchRecipes();
  }, [page, rowsPerPage, filters]);

  // Helper functions
  const toggleFavorite = (recipeId) => {
    if (isFavorite(recipeId)) {
      const updated = removeFromFavorites(recipeId);
      setFavorites(updated);
    } else {
      const updated = addToFavorites(recipeId);
      setFavorites(updated);
    }
  };

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return "#FFD700"; // Gold
    if (rating >= 3.5) return "#FF8C00"; // Orange
    return "#9E9E9E"; // Grey
  };

  const highlightSearchTerm = (text, searchTerm) => {
    if (!searchTerm.trim()) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, index) => 
      regex.test(part) ? 
        <span key={index} style={{ fontWeight: 'bold', backgroundColor: '#ffeb3b', padding: '0 2px' }}>
          {part}
        </span> : part
    );
  };

  return (
    <Paper sx={{ 
      p: 2, 
      borderRadius: 3,
      background: (theme) => theme.palette.mode === 'light' 
        ? 'rgba(255, 255, 255, 0.95)'
        : 'rgba(30, 41, 59, 0.95)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      border: (theme) => theme.palette.mode === 'light'
        ? '1px solid rgba(255, 255, 255, 0.18)'
        : '1px solid rgba(255, 255, 255, 0.1)'
    }}>

      {/* SEARCH BAR & FILTERS */}
      <Box mb={2} display="flex" gap={2}>
        <SmartSearchInput
          fullWidth
          label="Search by title (Press Enter)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onSearch={() => {
            setPage(0);
            searchRecipes();
          }}
        />
        <Button
          variant="outlined"
          startIcon={<FilterList />}
          onClick={() => setFilterOpen(true)}
          sx={{ minWidth: 120 }}
        >
          Filters
        </Button>
      </Box>

      {/* TABLE */}
      <TableContainer sx={{ maxHeight: 600 }}>
        <Table stickyHeader>

          <TableHead>
            <TableRow>
              <TableCell sx={{ 
                fontWeight: 'bold', 
                backgroundColor: (theme) => theme.palette.mode === 'light' 
                  ? 'rgba(255, 255, 255, 0.95)' 
                  : 'rgba(30, 41, 59, 0.95)',
                color: (theme) => theme.palette.mode === 'light' ? '#1a202c' : '#f7fafc',
                fontSize: '0.95rem'
              }}>Title</TableCell>
              <TableCell sx={{ 
                fontWeight: 'bold', 
                backgroundColor: (theme) => theme.palette.mode === 'light' 
                  ? 'rgba(255, 255, 255, 0.95)' 
                  : 'rgba(30, 41, 59, 0.95)',
                color: (theme) => theme.palette.mode === 'light' ? '#1a202c' : '#f7fafc',
                fontSize: '0.95rem'
              }}>Cuisine</TableCell>
              <TableCell align="center" sx={{ 
                fontWeight: 'bold', 
                backgroundColor: (theme) => theme.palette.mode === 'light' 
                  ? 'rgba(255, 255, 255, 0.95)' 
                  : 'rgba(30, 41, 59, 0.95)',
                color: (theme) => theme.palette.mode === 'light' ? '#1a202c' : '#f7fafc',
                fontSize: '0.95rem'
              }}>Rating</TableCell>
              <TableCell sx={{ 
                fontWeight: 'bold', 
                backgroundColor: (theme) => theme.palette.mode === 'light' 
                  ? 'rgba(255, 255, 255, 0.95)' 
                  : 'rgba(30, 41, 59, 0.95)',
                color: (theme) => theme.palette.mode === 'light' ? '#1a202c' : '#f7fafc',
                fontSize: '0.95rem'
              }}>Total Time</TableCell>
              <TableCell sx={{ 
                fontWeight: 'bold', 
                backgroundColor: (theme) => theme.palette.mode === 'light' 
                  ? 'rgba(255, 255, 255, 0.95)' 
                  : 'rgba(30, 41, 59, 0.95)',
                color: (theme) => theme.palette.mode === 'light' ? '#1a202c' : '#f7fafc',
                fontSize: '0.95rem'
              }}>Serves</TableCell>
              <TableCell align="center" sx={{ 
                fontWeight: 'bold', 
                backgroundColor: (theme) => theme.palette.mode === 'light' 
                  ? 'rgba(255, 255, 255, 0.95)' 
                  : 'rgba(30, 41, 59, 0.95)',
                color: (theme) => theme.palette.mode === 'light' ? '#1a202c' : '#f7fafc',
                fontSize: '0.95rem'
              }}>Favorite</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>

            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <FoodLoadingAnimation />
                </TableCell>
              </TableRow>
            ) : recipes.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <Typography>No recipes found</Typography>
                </TableCell>
              </TableRow>
            ) : (
              recipes.map(recipe => (
                <TableRow
                  key={recipe.id}
                  hover
                  sx={{ 
                    cursor: "pointer",
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                      backgroundColor: (theme) => theme.palette.mode === 'light'
                        ? 'rgba(102, 126, 234, 0.08)'
                        : 'rgba(78, 205, 196, 0.15)'
                    },
                    backgroundColor: (theme) => isFavorite(recipe.id) 
                      ? (theme.palette.mode === 'light' ? 'rgba(255, 193, 7, 0.1)' : 'rgba(255, 193, 7, 0.2)')
                      : 'inherit'
                  }}
                  onClick={() => onSelect(recipe)}
                >
                  <TableCell>
                    {highlightSearchTerm(recipe.title, search)}
                  </TableCell>
                  <TableCell>{recipe.cuisine}</TableCell>

                  <TableCell align="center">
                    <Rating
                      value={recipe.rating || 0}
                      precision={0.1}
                      readOnly
                      sx={{
                        '& .MuiRating-iconFilled': {
                          color: getRatingColor(recipe.rating || 0)
                        }
                      }}
                    />
                  </TableCell>

                  <TableCell>{recipe.total_time}</TableCell>
                  <TableCell>{recipe.serves}</TableCell>
                  
                  <TableCell align="center">
                    <IconButton
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(recipe.id);
                      }}
                      color={isFavorite(recipe.id) ? "error" : "default"}
                      size="small"
                    >
                      {isFavorite(recipe.id) ? <Favorite /> : <FavoriteBorder />}
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}

          </TableBody>

        </Table>
      </TableContainer>

      {/* PAGINATION */}
      <TablePagination
        component="div"
        count={total}
        page={page}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[5, 10, 15, 20, 30, 50]}
        onPageChange={(e, newPage) => setPage(newPage)}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value));
          setPage(0);
        }}
      />

      {/* FILTER DRAWER */}
      <FilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        onFiltersChange={handleFiltersChange}
      />

    </Paper>
  );
}
