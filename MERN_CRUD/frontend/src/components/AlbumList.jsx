import { useState, useEffect } from "react";
import axios from "axios";
import AddAlbum from "./AddAlbum";
import { useNavigate } from "react-router-dom";

export default function AlbumList() {
  const [albums, setAlbums] = useState([]);
  const [filteredAlbums, setFilteredAlbums] = useState([]);
  const [genreFilter, setGenreFilter] = useState("");
  const navigate = useNavigate();

  // Fetch albums from backend
  const fetchAlbums = async () => {
    try {
      const res = await axios.get("http://localhost:4000/album/");
      setAlbums(res.data);
      setFilteredAlbums(res.data);
    } catch (err) {
      console.error("Error fetching albums:", err);
    }
  };

  useEffect(() => {
    fetchAlbums();
  }, []);

  // Delete album
  const deleteAlbum = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this album?"
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:4000/album/${id}`);
      fetchAlbums(); // Refresh list after deletion
    } catch (err) {
      console.error("Error deleting album:", err);
    }
  };

  // Handle genre filter change
  const handleFilterChange = (e) => {
    const selectedGenre = e.target.value;
    setGenreFilter(selectedGenre);

    if (!selectedGenre) {
      setFilteredAlbums(albums);
    } else {
      const filtered = albums.filter((album) =>
        album.genre.toLowerCase().includes(selectedGenre.toLowerCase())
      );
      setFilteredAlbums(filtered);
    }
  };

  // Get unique genres for dropdown
  const genres = [...new Set(albums.map((album) => album.genre))];

  return (
    <div className="container mt-4">
      <h2 className="mb-4">🎵 Music Albums</h2>

      {/* Add Album Form */}
      <AddAlbum onAlbumAdded={fetchAlbums} />

      {/* Genre Filter */}
      <div className="mt-4 mb-3">
        <select
          className="form-select w-25"
          value={genreFilter}
          onChange={handleFilterChange}
        >
          <option value="">All Genres</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      {/* Album Cards */}
      <div className="row mt-3">
        {filteredAlbums.length === 0 ? (
          <p className="text-muted">No albums found.</p>
        ) : (
          filteredAlbums.map((album) => (
            <div className="col-md-3 mb-4" key={album._id}>
              <div className="card shadow-sm h-100">
                <img
                  src={album.coverImage}
                  alt={album.albumName}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{album.albumName}</h5>
                  <p className="m-0">{album.artist}</p>
                  <p className="text-muted mb-2">({album.releaseYear})</p>
                  <p className="text-muted">Genre: {album.genre}</p>

                  <div className="mt-auto d-flex justify-content-between">
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => navigate(`/edit/${album._id}`)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteAlbum(album._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}







// import { useState, useEffect } from "react";
// import axios from "axios";
// import AddAlbum from "./AddAlbum";
// import { useNavigate } from "react-router-dom";

// export default function AlbumList() {
//   const [albums, setAlbums] = useState([]);
//   const [filteredAlbums, setFilteredAlbums] = useState([]);
//   const [genreFilter, setGenreFilter] = useState("");
//   const navigate = useNavigate();

//   // Fetch albums from backend
//   const fetchAlbums = async () => {
//     try {
//       const res = await axios.get("http://localhost:4000/album/");
//       setAlbums(res.data);
//       setFilteredAlbums(res.data);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     fetchAlbums();
//   }, []);

//   // Delete album
//   const deleteAlbum = async (id) => {
//     if (window.confirm("Are you sure you want to delete this album?")) {
//       await axios.delete(`http://localhost:4000/album/${id}`);
//       fetchAlbums(); // Refresh list
//     }
//   };

//   // Handle genre filter change
//   const handleFilterChange = (e) => {
//     const genre = e.target.value;
//     setGenreFilter(genre);

//     if (genre === "") {
//       setFilteredAlbums(albums);
//     } else {
//       const filtered = albums.filter((a) =>
//         a.genre.toLowerCase().includes(genre.toLowerCase())
//       );
//       setFilteredAlbums(filtered);
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <h2>🎵 Music Albums</h2>

//       {/* Add Album Form */}
//       <AddAlbum onAlbumAdded={fetchAlbums} />

//       {/* Genre Filter */}
//       <div className="mt-3">
//         <select
//           className="form-select w-25"
//           value={genreFilter}
//           onChange={handleFilterChange}
//         >
//           <option value="">All Genres</option>
//           {/* Dynamically get unique genres */}
//           {[...new Set(albums.map((a) => a.genre))].map((g) => (
//             <option key={g} value={g}>
//               {g}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Album Cards */}
//       <div className="row mt-4">
//         {filteredAlbums.map((album) => (
//           <div className="col-md-3 mb-3" key={album._id}>
//             <div className="card shadow">
//               <img
//                 src={album.coverImage}
//                 className="card-img-top"
//                 alt=""
//                 style={{ height: "200px", objectFit: "cover" }}
//               />
//               <div className="card-body">
//                 <h5>{album.albumName}</h5>
//                 <p className="m-0">{album.artist}</p>
//                 <p className="text-muted">({album.releaseYear})</p>
//                 <p className="text-muted">Genre: {album.genre}</p>

//                 <div className="mt-2 d-flex justify-content-between">
//                   <button
//                     className="btn btn-warning btn-sm"
//                     onClick={() => navigate(`/edit/${album._id}`)}
//                   >
//                     Edit
//                   </button>
//                   <button
//                     className="btn btn-danger btn-sm"
//                     onClick={() => deleteAlbum(album._id)}
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
