import { useEffect, useState } from "react";
import { getMachines, deleteMachine } from "../services/api";

function DeleteMachine() {
  const [machines, setMachines] = useState([]);

  useEffect(() => {
    loadMachines();
  }, []);

  const loadMachines = async () => {
    try {
      const res = await getMachines();

      // 🔥 FIX HERE
      const data = res.data?.$values || res.data || [];

      setMachines(data);
    } catch (error) {
      console.error(error);
      setMachines([]);
    }
  };

  const handleDelete = async (id) => {
    await deleteMachine(id);
    loadMachines();
  };

  return (
    <div>
      <h2>Delete Machine</h2>

      {machines.length === 0 ? (
        <p>No machines found</p>
      ) : (
        machines.map((m) => (
          <div key={m.id}>
            <h3>{m.name}</h3>
            <button onClick={() => handleDelete(m.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default DeleteMachine;