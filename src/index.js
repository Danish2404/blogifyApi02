const express = require('express');
const app = express();

// Import routes
const postsRoutes = require('./routes/posts.routes');


// Use routes
app.use('/api/v1/posts', postsRoutes);


app.listen(3000, () => {
  console.log('Server running on port 3000');
});
