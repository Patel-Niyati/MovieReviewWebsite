import React, {useEffect, useState} from 'react';
import {Typography, Box, TextField, Button, Card, CardContent, Grid} from '@mui/material';



const MyPage = () => {
  const [trailers, setTrailers] = useState([]);
  const [username, setUsername] = useState('');
  const [newComments, setNewComments] = useState({});

  useEffect(() => {
    fetch('/api/trailers')
      .then(res => res.json())
      .then(data => {
        const grouped = {};
        data.forEach(row => {
          if (!grouped[row.id]) {
            grouped[row.id] = {
              id: row.id,
              title: row.name,
              url: row.trailerURL,
              comments: []
            };
          }
          if (row.comment) {
            grouped[row.id].comments.push({
              user: row.username, 
              text: row.comment,
              time: row.timestamp
            });
          }
        });
        setTrailers(Object.values(grouped));
      });
  }, []);

  const handleCommentChange = (movieID, value) => {
    setNewComments({ ...newComments, [movieID]: value});
  };

  const submitComment = (movieID) => {
    const comment = newComments[movieID];
    if (!username || !comment) return;
    fetch('/api/trailers/comments', {
      method: 'POST',
      headers: {'Content-Type' : 'application/json'},
      body: JSON.stringify({movieID, username, comment})
    }).then(() => window.location.reload());
  };


  return (
    <Grid container spacing={2} direction="column" justifyContent="center" alignItems="left" sx={{padding:'40px'}}>
      <Grid item xs={12} sm={10} md={8}>
        <Typography variant="h3" gutterBottom>
          MyPage: Movie Trailers
        </Typography>
      </Grid>

      {/* Content */}
      <Grid item>
        <Typography variant="subtitle1" mb={2}>
          Share your thoughts on these featured movie trailers: Oppenheimer, Manhattan, Memento, Taxi Driver, and Sin City.
        </Typography>

        <TextField
          label="Your Name"
          variant="outlined"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          sx={{ mb: 3 }}
        />
      </Grid>
      
      <Grid item>
        {trailers.map(movie => (
          <Card key={movie.id} sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h6">{movie.title}</Typography>
              <Box mt={2} mb={2}>
                <iframe
                  width="100%"
                  height="315"
                  src={movie.url}
                  title={`Trailer for ${movie.title}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </Box>

              <Typography variant="subtitle2">Comments:</Typography>
              {movie.comments.length === 0 ? (
                <Typography>No comments yet.</Typography>
              ) : (
                movie.comments.map((c, i) => (
                  <Box key={i} sx={{ mb: 1, pl: 1 }}>
                    <strong>{c.user}</strong>: {c.text} <em style={{ fontSize: '0.8em' }}>({c.time})</em>
                  </Box>
                ))
              )}

              <TextField
                fullWidth
                multiline
                rows={2}
                label="Add a comment"
                value={newComments[movie.id] || ''}
                onChange={(e) => handleCommentChange(movie.id, e.target.value)}
                sx={{ mt: 2 }}
              />
              <Button
                onClick={() => submitComment(movie.id)}
                variant="contained"
                sx={{ mt: 1 }}
              >
                Submit
              </Button>
            </CardContent>
          </Card>
        ))}
      </Grid>
    </Grid>
  );
};

export default MyPage;