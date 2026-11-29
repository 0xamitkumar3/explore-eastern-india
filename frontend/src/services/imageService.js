
import api from "./api";

// Get images of a particular destination
export const getDestinationImages = async (destinationId) => {
  const response = await api.get(
    `/destinations/${destinationId}/images`
  );
  return response.data;
};

// Upload an image
export const uploadDestinationImage = async (
  destinationId,
  file
) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post(
    `/destinations/${destinationId}/images`,
    formData
  );

  return response.data;
};

// Delete an image
export const deleteDestinationImage = async (imageId) => {
  const response = await api.delete(
    `/destinations/images/${imageId}`
  );
  return response.data;
};

// Get image file URL
export const getImageUrl = (imageId) => {
  return `http://localhost:8080/api/destinations/images/${imageId}/file`;
};
