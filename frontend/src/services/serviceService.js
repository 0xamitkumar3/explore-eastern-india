
import api from "./api";

// Get all tourism services
export const getAllServices = async () => {
  const response = await api.get("/tourism-services");
  return response.data;
};

// Get tourism service by ID
export const getServiceById = async (id) => {
  const response = await api.get(`/tourism-services/${id}`);
  return response.data;
};

// Get services by category
export const getServicesByCategory = async (category) => {
  const response = await api.get(
    `/tourism-services/category/${category}`
  );
  return response.data;
};

// Get services by district
export const getServicesByDistrict = async (district) => {
  const response = await api.get(
    `/tourism-services/district/${district}`
  );
  return response.data;
};

// Create a new tourism service
export const createService = async (service) => {
  const response = await api.post("/tourism-services", service);
  return response.data;
};

// Update an existing tourism service
export const updateService = async (id, service) => {
  const response = await api.put(`/tourism-services/${id}`, service);
  return response.data;
};

// Delete a tourism service
export const deleteService = async (id) => {
  const response = await api.delete(`/tourism-services/${id}`);
  return response.data;
};
