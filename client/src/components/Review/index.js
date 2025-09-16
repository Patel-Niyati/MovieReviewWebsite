import * as React from 'react';
import ReviewTitle from './ReviewTitle';
import ReviewBody from './ReviewBody';
import ReviewRating from './ReviewRating';
import MovieSelection from './MovieSelection';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import Typography from '@mui/material/Typography';
import { Grid, Button } from '@mui/material';

const Review = () => {

  //states declarations
  const [movies, setMovies] = React.useState([]);
  const [selectedMovie, setSelectedMovie] = React.useState('');
  const [userID] = React.useState(1);
  const [enteredTitle, setEnteredTitle] = React.useState('');
  const [enteredReview, setEnteredReview] = React.useState('');
  const [selectedRating, setSelectedRating] = React.useState('');
  const [errors, setErrors] = React.useState({});
  const [submittedData, setSubmittedData] = React.useState('');


  React.useEffect(() => {
    fetch('/api/movies')
    .then(res => res.json())
    .then(data => setMovies(data))
    .catch(err => console.error('Error fetching movies:', err));
  }, []);

  //constants and functions declarations
  const handleSubmit = () => {
    let validationErrors = {};

    if (!selectedMovie) validationErrors.movie = 'Select your movie';
    if (!enteredTitle.trim()) validationErrors.title = 'Enter your review title';
    if (!enteredReview.trim()) validationErrors.review = 'Enter your review';
    if (!selectedRating) validationErrors.rating = 'Select the rating';

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      const movieObj = movies.find(m => m.id === parseInt(selectedMovie));

      setSubmittedData({
        movie: selectedMovie,
        movieName: movieObj ? movieObj.name : '',
        title: enteredTitle,
        review: enteredReview,
        rating: selectedRating
      });

      fetch('/api/reviews', {
        method: 'POST',
        headers: {'Content-Type': 'application/json' },
        body: JSON.stringify({
          movieID: selectedMovie,
          userID: userID,
          reviewTitle: enteredTitle,
          reviewContent: enteredReview,
          reviewScore: selectedRating
        })
      })
        .then(res => res.json())
        .then(data => {
          console.log('Review submitted:', data);
        })
        .catch(err => {
          console.error('Error submitting review:', err);
        });
    } else{
      setSubmittedData(null);
    }
  };

  return (
    <>
    <Grid container spacing={2} direction="column" alignItems="left" sx={{ padding: '40px' }}>
      <Typography variant="h3">
        Review a movie
      </Typography>

      <MovieSelection
        movies={movies}
        selectedMovie={selectedMovie}
        setSelectedMovie={(value) => {
          setSelectedMovie(value);
          if (value) setErrors(prev => ({ ...prev, movie: '' }));
        }}
        error={errors.movie}
      />

      <ReviewTitle
        enteredTitle={enteredTitle}
        setEnteredTitle={(value) => {
          setEnteredTitle(value);
          if (value.trim()) setErrors(prev => ({ ...prev, title: '' }));
        }}
        error={errors.title}
      />

      <ReviewBody
        enteredReview={enteredReview}
        setEnteredReview={(value) => {
          setEnteredReview(value);
          if (value.trim()) setErrors(prev => ({ ...prev, review: '' }));
        }}
        error={errors.review}
      />

      <ReviewRating
        selectedRating={selectedRating}
        setSelectedRating={(value) => {
          setSelectedRating(value);
          if (value) setErrors(prev => ({ ...prev, rating: '' }));
        }}
        error={errors.rating}
      />

      <Button
        id="submit-button"
        variant="contained"
        onClick={handleSubmit}
        style={{ marginTop: '40px'}}
      >
        Submit
      </Button>

      {submittedData && (
        <Grid item>
          <Typography
            id="confirmation-message"
            style={{ marginBottom: '30px'}}
          >
            Your review has been received<br />
            Movie: {submittedData.movieName}<br />
            Review Title: {submittedData.title}<br />
            Review Body: {submittedData.review}<br />
            Rating: {submittedData.rating}
          </Typography>
        </Grid>
      )}
    </Grid>


    </>
  );
}

export default Review;