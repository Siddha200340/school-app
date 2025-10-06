import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;
    let isMounted = true;

    axios
      .get(`${API_URL}/api/teachers`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => isMounted && setTeachers(res.data))
      .catch(console.error);

    return () => {
      isMounted = false;
    };
  }, [token]);

  if (!token) return <p>Please login to see teachers.</p>;

  return (
    <div>
      <h2>Teachers</h2>
      {teachers.length === 0 ? (
        <p>No teachers found.</p>
      ) : (
        <ul>
          {teachers.map(t => (
            <li key={t.id}>
              {t.name} — Subject: {t.subject}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

