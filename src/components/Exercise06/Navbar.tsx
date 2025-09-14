import React from "react";
import { Outlet, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <div>
      <nav style={{ display: "flex", gap: "10px", fontSize: "20px" }}>
        <NavLink
          to="/navbar/home"
          style={({ isActive }) => ({
            color: isActive ? "#fff" : "black",
            backgroundColor: isActive ? "red" : "",
            textDecoration: "none",
            padding: "5px 10px",
          })}
        >
          Home
        </NavLink>

        <NavLink
          to="/navbar/product"
          style={({ isActive }) => ({
            color: isActive ? "#fff" : "black",
            backgroundColor: isActive ? "red" : "",
            textDecoration: "none",
            padding: "5px 10px",
          })}
        >
          Product
        </NavLink>

        <NavLink
          to="/navbar/detail"
          style={({ isActive }) => ({
            color: isActive ? "#fff" : "black",
            backgroundColor: isActive ? "red" : "",
            textDecoration: "none",
            padding: "5px 10px",
          })}
        >
          Detail
        </NavLink>
      </nav>

      <hr />

      <Outlet />
    </div>
  );
}
