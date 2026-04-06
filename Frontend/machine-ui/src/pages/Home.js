import { useEffect, useState } from "react";
import { getMachines } from "../services/api";
import "./Home.css";
import img from "../assets/jcb.jpg"
function Home() {
  const [machines, setMachines] = useState([]); // ✅ always array

  useEffect(() => {
    loadMachines();
  }, []);

  const loadMachines = async () => {
    try {
      const res = await getMachines();
      setMachines(res.data || []); // ✅ fallback
    } catch (error) {
      console.error("Error fetching machines:", error);
      setMachines([]); // ✅ safe
    }
  };

  return (
    <div>
      <h2> Rent Machine</h2>

      <input
        type="text"
        placeholder="Search machines..."
        className="search"
      />

      <div className="machine-grid">
        {machines.length > 0 ? (
          machines.map((m) => (
            <div className="card" key={m.id}>
              <img
                src={img}
                alt="machine"
              />

              <div className="card-body">
                <h3>{m.name}</h3>
                <p className="price">₹{m.price}/day</p>

                <span
                  className={`badge ${
                    m.available ? "available" : "rented"
                  }`}
                >
                  {m.available ? "Available" : "Rented"}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p>No machines found</p>
        )}
      </div>
    </div>
  );
}

export default Home;