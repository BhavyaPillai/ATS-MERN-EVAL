const express = require("express");
const {
  addAlbum,
  showAlbums,
  showAlbum,
  updateAlbum,
  delAlbum,  
} = require("../controllers/albumController");

const router = express.Router();

router.post("/add", addAlbum);

router.get("/", showAlbums);

router.get("/:id", showAlbum);
router.put("/:id", updateAlbum);

router.delete("/:id", delAlbum);

module.exports = router;
