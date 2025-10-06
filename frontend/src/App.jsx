import React, { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Sidebar from "./components/Sidebar";

export default function App() {
  const [page, setPage] = useState("login");
  const [token, setToken] = useState(localStorage.getItem("token"));

  const handleLogin = (tok) => {
    setToken(tok);
    setPage("dashboard");
  };

  const handleSelect = (p) => {
    if (p === "logout") {
      localStorage.clear();
      setToken(null);
      setPage("login");
    } else {
      setPage(p);
    }
  };

  if (!token) return <Login onLogin={handleLogin} />;

  return (
    <div style={{ display: "flex" }}>
      <Sidebar onSelect={handleSelect} />
      <div style={{ marginLeft: "20px" }}>
        {page === "dashboard" && <Dashboard />}
        {page === "students" && <Students />}
        {page === "teachers" && <Teachers />}
        {page === "classes" && <Classes />}
      </div>
    </div>
  );
}

