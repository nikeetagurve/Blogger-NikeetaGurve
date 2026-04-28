const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { connectDB } = require('./helpers/mongoose');

const userRoutes = require('./routers/users');
const postRoutes = require('./routers/post');
const categoryRoutes = require('./routers/category');
const commentRoutes = require('./routers/comments');
const authorRoutes = require('./routers/Auther');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({ origin: 'http://localhost:3001', credentials: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

// Routes
app.use('/users', userRoutes);
app.use('/post', postRoutes);
app.use('/category', categoryRoutes);
app.use('/comment', commentRoutes);
app.use('/author', authorRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Blogger API is running!' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
