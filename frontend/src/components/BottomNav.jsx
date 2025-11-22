import React from "react";
import { NavLink } from "react-router-dom";

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/home" className="nav-item">Home</NavLink>
      <NavLink to="/mine" className="nav-item">Mine</NavLink>
      <NavLink to="/earn" className="nav-item">Earn</NavLink>
      <NavLink to="/profile" className="nav-item">Profile</NavLink>
      <NavLink to="/airdrop" className="nav-item">Airdrop</NavLink>
    </nav>
  );
}

