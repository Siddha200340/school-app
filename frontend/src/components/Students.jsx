import React, { useEffect, useState } from "react";
import axios from "axios";

// Use environment variable for API URL (better for production)
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function Students() {
  const [students, setStudents] = useState([]);
  
  // Get token from localStorage
  const token = localStorage.getItem("token");

  useEffect(() => {
    // Only fetch if token exists
    if (!token) return;

    let isMounted = true; // prevent setting state on unmounted component
    axios
      .get(`${API_URL}/api/students`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        if (isMounted) setStudents(res.data);
      })
      .catch(err => console.error(err));

    return () => {
      isMounted = false;
    };
  }, [token]);

  if (!token) {
    return <p>Please login to see students.</p>;
  }

  return (
    <div>
      <h2>Students</h2>
      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <ul>
          {students.map(s => (
            <li key={s.id}>
              {s.name} — Roll: {s.roll}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

