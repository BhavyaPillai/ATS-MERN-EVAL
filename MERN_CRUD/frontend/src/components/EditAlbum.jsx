import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditAlbum() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [album, setAlbum] = useState({
    albumName: "",
    artist: "",
    releaseYear: "",
    genre: "",
    coverImage: "",
  });
  const [loading, setLoading] = useState(false);

  // Fetch album details
  useEffect(() => {
    const fetchAlbum = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/album/${id}`);
        setAlbum(res.data);
      } catch (err) {
        console.error("Failed to fetch album:", err);
        alert("Album not found or server error.");
        navigate("/"); // Redirect if not found
      }
    };
    fetchAlbum();
  }, [id, navigate]);

  const handleChange = (e) => {
    setAlbum({ ...album, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple validation
    if (!album.albumName || !album.artist || !album.releaseYear || !album.genre) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      setLoading(true);
      await axios.put(`http://localhost:4000/album/${id}`, album);
      alert("Album updated successfully!");
      navigate("/"); // Redirect back to AlbumList
    } catch (err) {
      console.error("Failed to update album:", err);
      alert("Failed to update album. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card p-3 shadow">
        <h4>Edit Album</h4>

        {/* Display text about what is being edited */}
        <p>
          You are editing: <strong>{album.albumName}</strong> by{" "}
          <strong>{album.artist}</strong>
        </p>

        {/* Show current cover image or placeholder */}
        {album.coverImage ? (
          <img
            src={album.coverImage}
            alt="cover"
            className="mb-3"
            style={{ width: "100%", height: "200px", objectFit: "cover" }}
          />
        ) : (
          <div
            className="mb-3 bg-secondary text-white d-flex align-items-center justify-content-center"
            style={{ height: "200px" }}
          >
            No Image
          </div>
        )}

        {/* Edit Form */}
        <form onSubmit={handleSubmit}>
          <input
            className="form-control mt-2"
            name="albumName"
            value={album.albumName}
            onChange={handleChange}
            placeholder="Album Name"
          />
          <input
            className="form-control mt-2"
            name="artist"
            value={album.artist}
            onChange={handleChange}
            placeholder="Artist"
          />
          <input
            className="form-control mt-2"
            name="releaseYear"
            value={album.releaseYear}
            onChange={handleChange}
            placeholder="Release Year"
          />
          <input
            className="form-control mt-2"
            name="genre"
            value={album.genre}
            onChange={handleChange}
            placeholder="Genre"
          />
          <input
            className="form-control mt-2"
            name="coverImage"
            value={album.coverImage}
            onChange={handleChange}
            placeholder="Cover Image URL (optional)"
          />
          <button className="btn btn-primary mt-3" disabled={loading}>
            {loading ? "Updating..." : "Update Album"}
          </button>
        </form>
      </div>
    </div>
  );
}
