
import { NavLink } from "react-router-dom";
import {
  House,
  Search,
  Smile,
  Clock3,
  Film,
  Tv,
  Clapperboard,
  Bookmark,
  History,
  UserRound
} from "lucide-react";

import "./Sidebar.css";

const menuItems = [
  { name: "Home", path: "/home", icon: House },
  { name: "Search", path: "/search", icon: Search },
  { name: "Mood Based", path: "/mood", icon: Smile },
  { name: "Available Time", path: "/time-based", icon: Clock3 },
  { name: "Movies", path: "/movies", icon: Film },
  { name: "TV Shows", path: "/series", icon: Tv },
  { name: "Anime", path: "/anime", icon: Clapperboard },
  { name: "Watchlist", path: "/watchlist", icon: Bookmark },
  { name: "History", path: "/history", icon: History },
  { name: "Profile", path: "/profile", icon: UserRound }
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <img
          src="https://i.pinimg.com/736x/e5/b2/8e/e5b28e20696e840c1da23d099ad29035.jpg"
          alt="CINIFLIX"
          className="sidebar-logo"
        />
        <span>CINI<span>FLIX</span></span>
      </div>

      <p className="sidebar-section-title">MENU</p>

      <nav className="sidebar-navigation">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Icon className="sidebar-icon" size={20} strokeWidth={1.8} />
              <span className="sidebar-label">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <span className="sidebar-footer-dot"></span>
        <span>YOUR CINIFLIX SPACE</span>
      </div>
    </aside>
  );
}

export default Sidebar;
