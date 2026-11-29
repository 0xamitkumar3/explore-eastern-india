import api from "./api";

// Get all destinations
export const getAllDestinations = async () => {
  const response = await api.get("/destinations");
  return response.data;
};

// Get destination by ID
export const getDestinationById = async (id) => {
  const response = await api.get(`/destinations/${id}`);
  return response.data;
};

// Create a new destination
export const createDestination = async (destination) => {
  const response = await api.post("/destinations", destination);
  return response.data;
};

// Update an existing destination
export const updateDestination = async (id, destination) => {
  const response = await api.put(`/destinations/${id}`, destination);
  return response.data;
};

// Delete an existing destination
export const deleteDestination = async (id) => {
  const response = await api.delete(`/destinations/${id}`);
  return response.data;
};