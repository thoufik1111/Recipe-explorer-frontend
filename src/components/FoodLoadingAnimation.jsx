import { Box, Typography, keyframes } from "@mui/material";

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const bounce = keyframes`
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-10px); }
  60% { transform: translateY(-5px); }
`;

const pulse = keyframes`
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.1); opacity: 0.7; }
  100% { transform: scale(1); opacity: 1; }
`;

export default function FoodLoadingAnimation({ message = "Cooking up your recipes..." }) {
  return (
    <Box 
      display="flex" 
      flexDirection="column" 
      alignItems="center" 
      justifyContent="center"
      py={4}
      sx={{
        animation: `${pulse} 2s ease-in-out infinite`
      }}
    >
      {/* Main cooking pot */}
      <Box
        sx={{
          fontSize: '48px',
          animation: `${rotate} 3s linear infinite`,
          mb: 2
        }}
      >
        🍳
      </Box>
      
      {/* Bouncing food items */}
      <Box display="flex" gap={1} mb={2}>
        {['🥕', '🧅', '🥔'].map((emoji, index) => (
          <Box
            key={index}
            sx={{
              fontSize: '24px',
              animation: `${bounce} 1.5s ease-in-out infinite`,
              animationDelay: `${index * 0.2}s`
            }}
          >
            {emoji}
          </Box>
        ))}
      </Box>
      
      {/* Loading text */}
      <Typography 
        variant="body1" 
        color="text.secondary"
        sx={{
          animation: `${pulse} 2s ease-in-out infinite`,
          animationDelay: '0.5s'
        }}
      >
        {message}
      </Typography>
    </Box>
  );
}