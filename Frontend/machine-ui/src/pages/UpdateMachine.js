import { useEffect, useState } from "react";
import { getMachines, updateMachine } from "../services/api";

function UpdateMachine() {
  const [machines, setMachines] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState(null);

  useEffect(() => {
    loadMachines();
  }, []);

  const loadMachines = async () => {
    try {
      const res = await getMachines();

      // 🔥 IMPORTANT FIX
      const data = res.data?.$values || res.data || [];

      setMachines(data);
    } catch (error) {
      console.error(error);
      setMachines([]);
    }
  };

  const handleSelect = (machine) => {
    setSelectedMachine(machine);
  };

  const handleUpdate = async () => {
    if (!selectedMachine) return;

    await updateMachine(selectedMachine.id, selectedMachine);
    alert("Updated successfully");
    loadMachines();
  };

  return (
    <div>
      <h2>Update Machine</h2>

      {machines.length === 0 ? (
        <p>No machines found</p>
      ) : (
        machines.map((m) => (
          <div key={m.id}>
            <h3>{m.name}</h3>
            <button onClick={() => handleSelect(m)}>
              Edit
            </button>
          </div>
        ))
      )}

      {selectedMachine && (
        <div>
          <h3>Edit Machine</h3>

          <input
            value={selectedMachine.name}
            onChange={(e) =>
              setSelectedMachine({
                ...selectedMachine,
                name: e.target.value,
              })
            }
          />

          <input
            value={selectedMachine.price}
            onChange={(e) =>
              setSelectedMachine({
                ...selectedMachine,
                price: e.target.value,
              })
            }
          />

          <button onClick={handleUpdate}>
            Update
          </button>
        </div>
      )}
    </div>
  );
}

export default UpdateMachine;