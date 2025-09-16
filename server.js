import mysql from 'mysql';
import config from './config.js';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import bodyParser from 'body-parser';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 5000;
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

app.use(express.static(path.join(__dirname, "client/build")));

const database = mysql.createConnection({
    host: config.host,
    user: config.user,
    password: config.password,
    database: config.database
});

database.connect((err) => {
    if(err) {
        console.error('Error connecting to DB:', err);
        return;
    }
    console.log('Connectd to MySQL DB');
});

app.get('/api/movies', (req, res) => {
    const query = 'SELECT id, name, year, quality FROM movies';
    database.query(query, (err, results) => {
        if(err) {
            console.error('Error retrieving movies:', err);
            return res.status(500).json({ error: 'Database error'});
        }
        res.json(results);
    });
});

app.post('/api/reviews', (req, res) => {
    const {movieID, userID, reviewTitle, reviewContent, reviewScore } = req.body;
    const query = `
        INSERT INTO Review (reviewTitle, reviewContent, reviewScore, userID, movieID)
        VALUES (?, ?, ?, ?, ?)
    `;

    database.query(query, [reviewTitle, reviewContent, reviewScore, userID, movieID], (err, result) => {
        if (err) {
            console.error('Error inserting review:', err);
            return res.status(500).json({ error: 'Insert failed' });
        }
        res.json({ message: 'Review submitted successfully' });
    });
});

app.post('/api/search', (req, res) => {
    const { title, actor, director } = req.body;
    console.log('Search body:', req.body);

    let baseSQL = `
        SELECT
            M.id AS movieID,
            M.name AS title,
            GROUP_CONCAT(DISTINCT CONCAT(D.first_name, ' ', D.last_name) SEPARATOR ', ') AS directors,
            ROUND(AVG(R.reviewScore), 1) AS avg_rating,
            GROUP_CONCAT(DISTINCT R.reviewContent SEPARATOR '|||') AS reviews
        FROM movies M
        LEFT JOIN movies_directors MD ON M.id = MD.movie_id
        LEFT JOIN directors D ON MD.director_id = D.id
        LEFT JOIN Review R ON M.id = R.movieID
        LEFT JOIN roles RL ON M.id = RL.movie_id
        LEFT JOIN actors A ON RL.actor_id = A.id
        WHERE 1=1
    `;

    const conditions = [];
    const values = [];

    if (title) {
        conditions.push('M.name = ?');
        values.push(title.trim());
    }

    if (actor) {
        conditions.push('TRIM(CONCAT(A.first_name, " ", A.last_name)) = ?');
        values.push(actor.trim());
    }

    if (director) {
        conditions.push('TRIM(CONCAT(D.first_name, " ", D.last_name)) = ?');
        values.push(director.trim());
    }

    if (conditions.length > 0) {
        baseSQL += ' AND ' + conditions.join(' AND ');
    }

    baseSQL += ' GROUP BY M.id';

    database.query(baseSQL, values, (err, results) => {
        if (err) {
            console.error('Search failed with SQL error:', err);
            return res.status(500).json({ error: 'Search failed' });
        }

        const formatted = results.map(row => ({
            title: row.title,
            directors: row.directors || 'N/A',
            avg_rating: row.avg_rating || 'N/A',
            reviews: row.reviews ? row.reviews.split('|||') : []
        }));

        res.json(formatted);
    });
});

app.get('/api/trailers', (req, res) => {
    const sql = `
        SELECT M.id, M.name, T.trailerURL, C.username, C.comment, C.timestamp
        FROM movies M
        JOIN Trailers T ON M.id = T.movieID
        LEFT JOIN TrailerComments C ON M.id = C.movieID
        ORDER BY M.id, C.timestamp DESC
    `;

    database.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching trailer data:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(results);
    });
});

app.post('/api/trailers/comments', (req, res) => {
    const { movieID, username, comment } = req.body;

    const sql = `
        INSERT INTO TrailerComments (movieID, username, comment)
        VALUES (?, ?, ?)
    `;

    database.query(sql, [movieID, username, comment], (err) => {
        if (err) {
            console.error('Error inserting comment:', err);
            return res.status(500).json({ error: 'Failed to post comment' });
        }
        res.json({ success: true });
    });
});


app.listen(port, () => console.log(`Listening on port ${port}`)); //for the dev version
