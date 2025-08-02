import React, { createContext, useState, useMemo, useContext } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import PropTypes from 'prop-types';

// Create Theme Context
const ThemeContext = createContext();

// Custom Hook to Use Theme Context
export const useThemeContext = () => useContext(ThemeContext);

// Theme Provider Component
export function ThemeProviderWrapper({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  // Memoize Theme to Prevent Re-renders
  const theme = useMemo(
    () =>
      createTheme({
        MuiTypography: {
          styleOverrides: {
            root: {
              fontFamily: 'Public Sans, sans-serif',
            },
          },
        },
        palette: {
          mode: darkMode ? 'dark' : 'light',
          primary: {
            main: '#333333',
            // light: '#FFFFFF',
            // contrastText,
            // dark: '#000000',
            // main: '#000000',
            // light: '#000000',
            // dark: '#FFFFFF',
          },
          secondary: {
            main: 'rgb(116 116 116)',
            light: 'black',
            dark: '#000000',
          },
          danger: {
            light: '#ff7961',
            main: '#f44336',
            dark: '#ba000d',
            contrastText: '#000',
          },
          oppositePrimary: {
            main: '#333333',
            light: '#FFFFFF',
            dark: '#000000',
          },
          blue: {
            main: '#98b2bb',
            contrastText: '#FFF',
          },
          tertiary: {
            main: '#000',
          },
          action: {
            // disabledBackground: 'rgb(220 220 220)',
            // disabled: 'white',
          },
        },
        components: {
          MuiPaper: {
            defaultProps: {
              sx: {
                marginBottom: '10px',
                borderRadius: '10px',
              },
            },
          },
          MuiTextField: {
            defaultProps: {
              sx: {
                background: 'white',
                color: 'black',
              },
            },
          },
          MuiChip: {
            defaultProps: {
              sx: {
                // color: 'white',
                // border: 'solid thin white',
              },
            },
          },
        },
        typography: {
          subtitle2: {
            fontSize: '14px',
            fontWeight: '300',
            color: '#818181',
            padding: '5px 0',
          },
          body2: {
            fontSize: '15px',
            padding: '5px 0',
          },
        },
      }),

    [darkMode]
  );

  // Memoize Context Value to Prevent Re-renders
  const contextValue = useMemo(
    () => ({
      darkMode,
      toggleTheme: () => setDarkMode((prevMode) => !prevMode),
    }),
    [darkMode]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>
        <CssBaseline /> {/* Normalizes background & text colors */}
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

ThemeProviderWrapper.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  children: PropTypes.any,
};

ThemeProviderWrapper.defaultProps = {
  children: null,
};
