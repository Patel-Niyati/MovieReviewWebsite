import * as React from 'react';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import Typography from '@mui/material/Typography';
import {FormControl, RadioGroup, FormControlLabel, Radio} from '@mui/material';

const ReviewRating = ({selectedRating, setSelectedRating, error}) => {

  //states declarations
  //constants and functions declarations

  return (
    <>
      <FormControl component="fieldset">
        <Typography
          variant="body1"
          sx={{ 
            marginTop: '40px',
            marginBottom: '8px',
            fontWeight: 'bold',
            alignSelf: 'flex-start'
          }}
        >
          Select a Rating
        </Typography>
        <RadioGroup
          id="review-rating"
          value={selectedRating}
          onChange={(e) => setSelectedRating(e.target.value)}
          row
        >
          {[1, 2, 3, 4, 5].map((value) => (
            <FormControlLabel
              key={value}
              value={String (value)}
              control={<Radio />}
              label={value}
            />
          ))}
        </RadioGroup>
          {error && (
            <Typography color="red" align="left">
              {error}
            </Typography>
          )}
      </FormControl>
    </>
  );
};

export default ReviewRating;