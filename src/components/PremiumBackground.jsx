import { Box, keyframes } from "@mui/material";

const gradientAnimation = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

export default function PremiumBackground({ mode }) {
  const lightGradient = `
    linear-gradient(
      -45deg,
      #ffecd2 0%,
      #fcb69f 25%,
      #ffeaa7 50%,
      #fab1a0 75%,
      #ffecd2 100%
    )
  `;

  const darkGradient = `
    linear-gradient(
      -45deg,
      #2c3e50 0%,
      #34495e 25%,
      #2c3e50 50%,
      #1a252f 75%,
      #2c3e50 100%
    )
  `;

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: mode === 'light' ? lightGradient : darkGradient,
        backgroundSize: '400% 400%',
        animation: `${gradientAnimation} 15s ease infinite`,
        zIndex: -2,
        transition: 'all 0.5s ease-in-out'
      }}
    />
  );
}