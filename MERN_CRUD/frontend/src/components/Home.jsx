import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Home() {
  const [albums, setAlbums] = useState([]);

  useEffect(() => {
    fetchAlbums();
  }, []);

  const fetchAlbums = () => {
    axios.get("http://localhost:5000/albums")
      .then(res => setAlbums(res.data))
      .catch(err => console.error(err));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/albums/${id}`)
      .then(() => setAlbums(albums.filter(album => album._id !== id)))
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h2>All Albums</h2>
      {albums.map(album => (
        <div key={album._id} className="card mb-2 p-2">
          <h5>{album.albumName}</h5>
          <p>{album.artist} - {album.releaseYear} - {album.genre}</p>
          <Link to={`/edit/${album._id}`} className="btn btn-sm btn-primary me-2">Edit</Link>
          <button onClick={() => handleDelete(album._id)} className="btn btn-sm btn-danger">Delete</button>
        </div>
      ))}
    </div>
  );
}
