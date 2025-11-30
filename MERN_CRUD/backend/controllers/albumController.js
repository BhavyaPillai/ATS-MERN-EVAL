const albumModel = require('../models/albumModel');

exports.addAlbum = async (req, res) => {
    const newAlbum = new albumModel(req.body);
    const result = await newAlbum.save();
    res.status(200).json(result);
};

exports.showAlbums = async (req, res) => {
    const albums = await albumModel.find();
    res.status(200).json(albums);
};

exports.showAlbum = async (req, res) => {
    const album = await albumModel.findById(req.params.id);
    if (!album) return res.status(404).json({ message: "Album not found" });
    res.status(200).json(album);
};

exports.updateAlbum = async (req, res) => {
    const album = await albumModel.findByIdAndUpdate(req.params.id, req.body);
    res.status(200).json(album);
};

exports.delAlbum = async (req, res) => {
    const album = await albumModel.findByIdAndDelete(req.params.id);
    if (!album) return res.status(404).json({ message: "Album not found" });
    res.status(200).json({ message: "Album deleted" });
};
