import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import Friends from "../profileTabs/Friends";
import ProfileDetails from "../profileTabs/ProfileDetails";
import Leaderboard from "../profileTabs/Leaderboard";
import Boost from "../profileTabs/Boost";
import Social from "../profileTabs/Social";

export default function Profile() {
  return (
    <div className="page profile-page">
      <header className="profile-tabs-nav">
        <NavLink to="details">Profile</NavLink>
        <NavLink to="friends">Friends</NavLink>
        <NavLink to="leaderboard">Leaderboard</NavLink>
        <NavLink to="boost">Boost</NavLink>
        <NavLink to="social">Social</NavLink>
      </header>

      <section className="profile-content">
        <Routes>
          <Route path="/" element={<ProfileDetails />} />
          <Route path="details" element={<ProfileDetails />} />
          <Route path="friends" element={<Friends />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="boost" element={<Boost />} />
          <Route path="social" element={<Social />} />
        </Routes>
      </section>
    </div>
  );
}

