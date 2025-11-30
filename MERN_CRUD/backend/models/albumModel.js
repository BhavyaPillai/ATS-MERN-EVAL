const mongoose = require('mongoose');

const albumSchema = new mongoose.Schema({
    albumName: String,
    artist: String,
    releaseYear: Number,
    genre: String,
    coverImage: String   
},
{
    timestamps: true
});

const albumModel = mongoose.model('albums', albumSchema);

module.exports = albumModel;
