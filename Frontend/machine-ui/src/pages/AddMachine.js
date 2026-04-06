import React, { useState } from "react";
import { addMachine } from "../services/api";

function AddMachine() {
  const [name, setName] = useState("");
  const [rent, setRent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addMachine({
      name: name,
      rentPerDay: parseInt(rent),
      isAvailable: true
    }).then(() => {
      alert("Machine Added!");
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Machine</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Machine Name"
          onChange={(e) => setName(e.target.value)}
        /><br /><br />

        <input
          type="number"
          placeholder="Rent per day"
          onChange={(e) => setRent(e.target.value)}
        /><br /><br />

        <button>Add</button>
      </form>
    </div>
  );
}

export default AddMachine;