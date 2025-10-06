import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Attendance({ token }) {
  const [attendance, setAttendance] = useState([]);
  const [date, setDate] = useState("");
  const [classId, setClassId] = useState("");
  const [records, setRecords] = useState(""); // comma-separated student IDs
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    fetchAttendance();
    fetchClasses();
  }, []);

  async function fetchAttendance() {
    try {
      const res = await axios.get("http://localhost:4000/api/attendance", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAttendance(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function fetchClasses() {
    try {
      const res = await axios.get("http://localhost:4000/api/classes", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClasses(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleAdd() {
    if (!date || !classId || !records) return;
    const studentRecords = records
      .split(",")
      .map((id) => ({ studentId: parseInt(id), present: true }));
    try {
      const res = await axios.post(
        "http://localhost:4000/api/attendance",
        { date, classId: parseInt(classId), records: studentRecords },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAttendance([...attendance, res.data]);
      setDate("");
      setClassId("");
      setRecords("");
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>
      <h2>Attendance</h2>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <select value={classId} onChange={(e) => setClassId(e.target.value)}>
        <option value="">Select Class</option>
        {classes.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Student IDs (comma-separated)"
        value={records}
        onChange={(e) => setRecords(e.target.value)}
      />
      <button onClick={handleAdd}>Add Attendance</button>
      <ul>
        {attendance.map((a) => (
          <li key={a.id}>
            {a.date} — Class {a.classId} — {a.records?.length || 0} students
          </li>
        ))}
      </ul>
    </div>
  );
}

