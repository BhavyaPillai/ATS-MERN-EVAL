import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">Music Album Manager</span>

      <div>
        <NavLink className="btn btn-outline-light mx-2" to="/">
          Albums
        </NavLink>
        {/* <NavLink className="btn btn-success" to="/add">
          + Add Album
        </NavLink> */}
      </div>
    </nav>
  );
};

export default Navbar;
