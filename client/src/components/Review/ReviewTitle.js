import * as React from 'react';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import Typography from '@mui/material/Typography';
import { TextField} from '@mui/material';

const ReviewTitle = ({enteredTitle, setEnteredTitle, error}) => {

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
        Enter a Review Title
      </Typography>
      <TextField
        id="review-title"
        fullWidth
        value={enteredTitle}
        onChange={(e) => setEnteredTitle(e.target.value)}
      />
      {error && 
      <Typography color="red" align="left"> 
        {error} 
      </Typography>}
    </>
  );
}

export default ReviewTitle;