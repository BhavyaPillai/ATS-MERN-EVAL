import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AlbumList from "./components/AlbumList";
import AddAlbum from "./components/AddAlbum";
import EditAlbum from "./components/EditAlbum";
import 'bootstrap/dist/css/bootstrap.min.css'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<AlbumList />} />
          <Route path="/add" element={<AddAlbum />} />
          <Route path="/edit/:id" element={<EditAlbum />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
