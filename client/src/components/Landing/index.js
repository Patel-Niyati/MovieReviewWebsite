import * as React from 'react';
import {Typography, Box, Button, Grid} from '@mui/material';
import {useNavigate} from 'react-router-dom';


const Landing = () => {
  const navigate = useNavigate();

  return (
    <Box sc = {{padding: 4}}>
      <Grid
        container
        spacing={4}
        alignItems="center"
        justifyContent="center"
        sx={{minHeight: '100vh'}}
      >
        <Grid item xs={12} md={6} sx={{textAlign: 'center'}}>
          <img
            src="https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
            alt="Movie scene"
            style={{ width: '100%', borderRadius: 12, maxwidth: '500px' }}
          />
        </Grid>

        <Grid item xs={12} md={6} sx={{textAlign: 'left', maxWidth: '500px'}}>
          <Typography variant = "h2" gutterBottom>
            Welcome to MovieMate
          </Typography>

          <Typography variant = "h6" gutterBottom>
            Discover new movies, share your thoughts and read reviews from others!
          </Typography>

          <Typography variant = "body1" sx = {{marginTop:2}}>
            Use the navigation bar to explore:
            <br />
            <strong>Search</strong> for movies by title, actor or director
            <br />
            <strong>Write a Review</strong> for movies you have seen
            <br />
            <strong>Explore MyPage</strong> to watch sample trailers, discover recommendations, and share your thoughts.
          </Typography>

          <Box sx = {{marginTop: 4}}>
            <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={() => navigate('/Search')}
            >
              Get Started
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Landing;
