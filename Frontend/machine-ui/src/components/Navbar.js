import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaPlus, FaTrash, FaEdit, FaInfoCircle } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  return (
    <div className="navbar">
      <h5 className="logo"> Rent Your Machine </h5>

      <div className="nav-links">
        <Link to="/"><FaHome /> Home</Link>
        <Link to="/add"><FaPlus /> Add</Link>
        <Link to="/delete"><FaTrash /> Delete</Link>
        <Link to="/update"><FaEdit /> Update</Link>
        <Link to="/about"><FaInfoCircle /> About</Link>
      </div>
    </div>
  );
}

export default Navbar;