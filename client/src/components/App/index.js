import * as React from 'react';
import {BrowserRouter as Router, Routes, Route, useNavigate} from 'react-router-dom';
import {AppBar, Toolbar, Button, ThemeProvider, CssBaseline, createTheme} from '@mui/material';
import Landing from '../Landing';
import Search from '../Search';
import Review from '../Review';
import MyPage from '../MyPage';

const NavigationBar = () => {
  const navigate = useNavigate();

  return (
    <AppBar position = "static">
      <Toolbar>
        
        <Button id="nav-landing" 
        color="inherit" 
        onClick={() => navigate("/")}>
          Landing
        </Button>

        <Button id="nav-search" 
        color="inherit" 
        onClick={() => navigate("/Search")}>
          Search
        </Button>

        <Button id="nav-review" 
        color="inherit" 
        onClick={() => navigate("/Review")}>
          Review
        </Button>

        <Button id="nav-myPage" 
        color="inherit" 
        onClick={() => navigate("/MyPage")}>
          MyPage
        </Button>

      </Toolbar>
    </AppBar>
  );
};

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#e50914',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#b81d24',
    },
    background: {
      default: '#6c6b6bff',
      paper: '#1e1e1e',
    },
    text: {
      primary: '#ffffff',
      secondary: '#b3b3b3',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontSize: 16,
    h2: { fontSize: '2.5rem', fontWeight: 700 },
    h3: { fontSize: '2rem', fontWeight: 600 },
    h4: { fontSize: '1.75rem', fontWeight: 500 },
    h6: { fontSize: '1.25rem' },
    body1: { fontSize: '1rem' },
    subtitle1: { fontSize: '1rem' },
    subtitle2: { fontSize: '0.9rem' },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: '#1e1e1e',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          padding: '8px 16px',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#000000',
        },
      },
    },
  },
});



const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <NavigationBar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/Search" element={<Search />} />
          <Route path="/Review" element={<Review />} />
          <Route path="/MyPage" element={<MyPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};


export default App;
