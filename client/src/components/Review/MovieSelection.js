import * as React from 'react';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import Typography from '@mui/material/Typography';
import { FormControl, Select, MenuItem } from '@mui/material';

const MovieSelection = ({movies, selectedMovie, setSelectedMovie, error}) => {

  //states declarations
  //constants and functions declarations

  return (
    <>
      <FormControl fullWidth>
        <Typography
          variant="body1"
          sx={{ 
            marginTop: '40px',
            marginBottom: '8px',
            fontWeight: 'bold',
            alignSelf: 'flex-start'
          }}
        >
          Select a Movie
        </Typography>
        <Select
          id = "movie-select"
          value={selectedMovie}
          onChange={ (e) => setSelectedMovie(e.target.value)}
        >
          {movies.map((movie) => (
              <MenuItem key={movie.id} value={movie.id}>
                {movie.name} ({movie.year}) [{movie.quality}]
              </MenuItem>
          ))}
        </Select>
        {error && (
          <Typography color="red" align="left">
            {error}
          </Typography>
        )}
      </FormControl>
    </>
  );
}

export default MovieSelection;