import axios from "axios";

const API_URL = "https://localhost:7226/api/Machine";

export const getMachines = async () => {
  try {
    return await axios.get(API_URL);
  } catch (error) {
    console.error("Error fetching machines:", error);
    return { data: [] }; 
  }
};

export const addMachine = async (machine) => {
  try {
    return await axios.post(API_URL, machine);
  } catch (error) {
    console.error("Error adding machine:", error);
  }
};


export const deleteMachine = async (id) => {
  try {
    return await axios.delete(`${API_URL}/${id}`);
  } catch (error) {
    console.error("Error deleting machine:", error);
  }
};

export const updateMachine = async (id, machine) => {
  try {
    return await axios.put(`${API_URL}/${id}`, machine);
  } catch (error) {
    console.error("Error updating machine:", error);
  }
};