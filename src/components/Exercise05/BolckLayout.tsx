import React from "react";
import { Link, Outlet } from "react-router-dom";
import './excercise05.css'
export default function BolckLayout() {
  return (
    <div className="layout">
      <div className="left-container">
        <header>My Block</header>
        <nav>
          <ul className="menu">
            <li>
              <Link className="post" to="/layout/post">Posts</Link>
            </li>
          </ul>
        </nav>
        <footer className="sidebar-footer">© 2025 My Blog</footer>
      </div>
      <div className="right-container">
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
