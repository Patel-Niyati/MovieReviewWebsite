import * as React from 'react';
import {TextField, Button, Typography, Grid, Box} from '@mui/material';


const Search = () => {
  const [title, setTitle] = React.useState('');
  const [actor, setActor] = React.useState('');
  const [director, setDirector] = React.useState('');
  const [results, setResults] = React.useState([]);

  const handleSearch = () => {
    console.log('Sending search:', {title, actor, director});
    fetch('/api/search', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({title, actor, director})
    })
      .then(res => {
        console.log('Raw response:', res);
        return res.json();
      })
      .then(data => {
        console.log('Search results:', data);
        setResults(data);
      })
      .catch(err => console.error('Error searching movies:', err));
  };

  return (
    <Grid container spacing={2} direction="column" alignItems="left" sx={{ padding: '40px' }}>
      <Typography variant="h3" gutterBottom>
        Search for Movies
      </Typography>

      <Grid item></Grid>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              id="search-title"
              label="Movie Title"
              variant="outlined"
              fullWidth
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <TextField
            id="search-actor"
            label="Actor Name"
            variant="outlined"
            fullWidth
            value={actor}
            onChange={(e) => setActor(e.target.value)}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <TextField
            id="search-director"
            label="Director Name"
            variant="outlined"
            fullWidth
            value={director}
            onChange={(e) => setDirector(e.target.value)}
          />
        </Grid>

        <Grid item xs={12}>
          <Button
            id="search-button"
            variant="contained"
            onClick={handleSearch}
          >
            Find Movies
          </Button>
        </Grid>
      </Grid>

      {results.length > 0 && (
        <Box sx={{marginTop: '40px'}}>
          <Typography variant="h5" gutterBottom>
            Search results:
          </Typography>
          {results.map((movie, index) => (
            <Box key={index} sx={{marginBottom: '30px'}}>
              <Typography>
                <strong>Movie Title:</strong> {movie.title}
              </Typography>
              <Typography>
                <strong>Movie Director:</strong> {movie.directors}
              </Typography>
              <Typography>
                <strong>Average Rating:</strong> {movie.avg_rating}
              </Typography>
              <Typography>
                <strong>Reviews:</strong>
              </Typography>
              <ul style={{marginTop: '0.5 rem'}}>
                {movie.reviews.length > 0 ? (
                  movie.reviews.map((rev, i) => (
                    <li key={i}>
                      <Typography>"{rev}"</Typography>
                    </li>
                  ))
                ) : (
                  <li>
                    <Typography>N/A</Typography>
                  </li>
                )}
              </ul>
            </Box>
          ))}
        </Box>
      )}
    </Grid>
  );
};

export default Search;
