import { useState } from "react";
import axios from "axios";

export default function AddAlbum({ onAlbumAdded }) {
  const [album, setAlbum] = useState({
    albumName: "",
    artist: "",
    releaseYear: "",
    genre: "",
    coverImage: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setAlbum({ ...album, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!album.albumName || !album.artist || !album.releaseYear || !album.genre) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      setLoading(true);
      await axios.post("http://localhost:4000/album/add", album);
      onAlbumAdded(); 
      setAlbum({ albumName: "", artist: "", releaseYear: "", genre: "", coverImage: "" });
    } catch (err) {
      console.error("Failed to add album:", err);
      alert("Failed to add album. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-3 mt-3 shadow">
      <h4>Add New Album</h4>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mt-2"
          placeholder="Album Name"
          name="albumName"
          value={album.albumName}
          onChange={handleChange}
        />
        <input
          className="form-control mt-2"
          placeholder="Artist"
          name="artist"
          value={album.artist}
          onChange={handleChange}
        />
        <input
          className="form-control mt-2"
          placeholder="Release Year"
          name="releaseYear"
          value={album.releaseYear}
          onChange={handleChange}
        />
        <input
          className="form-control mt-2"
          placeholder="Genre"
          name="genre"
          value={album.genre}
          onChange={handleChange}
        />
        <input
          className="form-control mt-2"
          placeholder="Cover Image URL (optional)"
          name="coverImage"
          value={album.coverImage}
          onChange={handleChange}
        />
        <button className="btn btn-success mt-3" disabled={loading}>
          {loading ? "Adding..." : "Add Album"}
        </button>
      </form>
    </div>
  );
}
