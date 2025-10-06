import React from "react";
import Students from "./Students";
import Teachers from "./Teachers";
import Classes from "./Classes";

export default function Dashboard() {
  return (
    <div>
      <h1>School Dashboard</h1>
      <Students />
      <Teachers />
      <Classes />
    </div>
  );
}

