import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider, createTheme, CssBaseline, Box } from "@mui/material";

export default function Main() {

  const [mode, setMode] = React.useState("light");

  const theme = createTheme({
    palette: {
      mode: mode,
      primary: { 
        main: mode === 'light' ? '#ff6b6b' : '#4ecdc4',
        light: mode === 'light' ? '#ff8787' : '#6eddd5',
        dark: mode === 'light' ? '#ee5a52' : '#3daca3'
      },
      secondary: {
        main: mode === 'light' ? '#4ecdc4' : '#ff6b6b',
      },
      background: {
        default: mode === 'light' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(15, 23, 42, 0.7)',
        paper: mode === 'light' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(30, 41, 59, 0.95)'
      },
      text: {
        primary: mode === 'light' ? '#1a202c' : '#f7fafc',
        secondary: mode === 'light' ? '#4a5568' : '#cbd5e0'
      }
    },
    shape: { borderRadius: 16 },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h4: {
        fontWeight: 700,
        letterSpacing: '-0.5px'
      },
      h6: {
        fontWeight: 600
      }
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            transition: 'background-color 0.3s ease-in-out, color 0.3s ease-in-out'
          }
        }
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backdropFilter: 'blur(10px)',
            boxShadow: mode === 'light' 
              ? '0 8px 32px rgba(0, 0, 0, 0.1)'
              : '0 8px 32px rgba(0, 0, 0, 0.3)'
          }
        }
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 12,
            padding: '10px 24px'
          }
        }
      }
    }
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      <Box sx={{ 
        transition: 'all 0.3s ease-in-out',
        minHeight: '100vh',
        position: 'relative'
      }}>
        <App mode={mode} setMode={setMode} />
      </Box>

    </ThemeProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Main />);
