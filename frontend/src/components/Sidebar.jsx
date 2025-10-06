import React from "react";

export default function Sidebar({ onSelect }) {
  return (
    <nav>
      <ul>
        <li onClick={() => onSelect("dashboard")}>Dashboard</li>
        <li onClick={() => onSelect("students")}>Students</li>
        <li onClick={() => onSelect("teachers")}>Teachers</li>
        <li onClick={() => onSelect("classes")}>Classes</li>
        <li onClick={() => onSelect("logout")}>Logout</li>
      </ul>
    </nav>
  );
}

