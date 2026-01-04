const express = require('express');
const { connectTOMongoDB } = require('./connect');
const urlRoute = require('./routes/url');
const URL = require('./models/url'); // ✅ IMPORT MODEL

const app = express();

app.use(express.json());
app.use('/url', urlRoute);

// MongoDB connection
connectTOMongoDB("mongodb://127.0.0.1:27017/urlShortenerDB")
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => {
    console.error('MongoDB connection failed', error);
    process.exit(1);
  });

// Redirect route
app.get('/:shortId', async (req, res) => {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    { shortId },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    },
    { new: true }
  );

//   if (!entry) {
//     return res.status(404).send("Short URL not found");
//   }

  res.redirect(entry.redirectURL); 
});

app.listen(3000, () => {
  console.log('Server is running on port 3000 http://localhost:3000');
});
