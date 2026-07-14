const express = require('express');
const app = express();
const cors = require('cors')
const mongoose = require('mongoose');

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/bookdata')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log(err));
app.use(cors())
// Import routes
const router = require('./routes/bookroutes'); 

app.use(express.json());

// Use routes
app.use('/books', router);  // Registering the route with prefix '/books'

app.get("/", (req, res) => {
  res.send('Welcome to product backend').status(200);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running at port: ${PORT}`);
});