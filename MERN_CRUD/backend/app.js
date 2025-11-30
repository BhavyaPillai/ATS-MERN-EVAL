const express = require('express');
const connectMongo = require('./db/db_config');
const albumRoutes = require('./routes/albumRoutes');   // <-- THIS WAS MISSING
const session = require('express-session');
const cors = require('cors');

const app = express();


connectMongo();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: "myAlbumSecret",
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));

// ROUTES
app.use('/album', albumRoutes);  

app.listen(4000, () => {
  console.log("Music Album Manager Server Running on PORT 4000");
});
