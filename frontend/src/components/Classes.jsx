import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;
    let isMounted = true;

    axios
      .get(`${API_URL}/api/classes`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => isMounted && setClasses(res.data))
      .catch(console.error);

    return () => {
      isMounted = false;
    };
  }, [token]);

  if (!token) return <p>Please login to see classes.</p>;

  return (
    <div>
      <h2>Classes</h2>
      {classes.length === 0 ? (
        <p>No classes found.</p>
      ) : (
        <ul>
          {classes.map(c => (
            <li key={c.id}>
              {c.name} — Teacher: {c.teacherName}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

