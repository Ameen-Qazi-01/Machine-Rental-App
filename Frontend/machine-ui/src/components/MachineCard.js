import React from "react";

function MachineCard({ machine }) {
  return (
    <div className="card">
      <div style={{ position: "relative" }}>
        <img
          src={`https://picsum.photos/300/200?random=${machine.id}`}
          alt="machine"
        />

        <span className={machine.isAvailable ? "available" : "rented"}>
          {machine.isAvailable ? "Available" : "Rented"}
        </span>
      </div>

      <h3>{machine.name}</h3>
      <p className="price">₹{machine.rentPerDay}/day</p>
    </div>
  );
}

export default MachineCard;