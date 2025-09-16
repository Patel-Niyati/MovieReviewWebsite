import * as React from 'react';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import Typography from '@mui/material/Typography';
import { TextField } from '@mui/material';

const ReviewBody = ({enteredReview, setEnteredReview, error}) => {

  //states declarations
  //constants and functions declarations

  return (
    <>
      <Typography
        variant="body1"
        sx={{ 
          marginTop: '40px',
          marginBottom: '8px',
          fontWeight: 'bold',
          alignSelf: 'flex-start'
        }}
      >
        Enter your Review
      </Typography>
      <TextField
      id="review-body"
      fullWidth
      multiline
      inputProps={{maxLength: 200}}
      value={enteredReview}
      onChange={(e) => setEnteredReview(e.target.value)}
      />
      {error && (
      <Typography color="red" align="left">
        {error}
      </Typography>)}
    </>
  );
};

export default ReviewBody;