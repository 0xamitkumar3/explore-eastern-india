
import { useEffect, useState } from "react";
import { getAllDestinations } from "../../services/destinationService";
import {
  getDestinationImages,
  uploadDestinationImage,
  deleteDestinationImage,
  getImageUrl,
} from "../../services/imageService";

function AdminGallery() {
  const [destinations, setDestinations] = useState([]);
  const [selectedDestination, setSelectedDestination] = useState("");
  const [images, setImages] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  const [loadingDestinations, setLoadingDestinations] = useState(true);
  const [loadingImages, setLoadingImages] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load destinations
  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        setError("");
        const data = await getAllDestinations();
        setDestinations(data);
      } catch (err) {
        console.error("Failed to load destinations:", err);
        setError("Failed to load destinations.");
      } finally {
        setLoadingDestinations(false);
      }
    };

    fetchDestinations();
  }, []);

  // Load images whenever destination changes
  useEffect(() => {
    if (!selectedDestination) {
      setImages([]);
      return;
    }

    const fetchImages = async () => {
      try {
        setLoadingImages(true);
        setError("");
        setSuccess("");

        const data = await getDestinationImages(selectedDestination);
        setImages(data);
      } catch (err) {
        console.error("Failed to load images:", err);
        setError("Failed to load images for this destination.");
        setImages([]);
      } finally {
        setLoadingImages(false);
      }
    };

    fetchImages();
  }, [selectedDestination]);

  // Upload image
  const handleUpload = async (e) => {
    e.preventDefault();

    if (!selectedDestination) {
      setError("Please select a destination first.");
      return;
    }

    if (!selectedFile) {
      setError("Please choose an image to upload.");
      return;
    }

    try {
      setUploading(true);
      setError("");
      setSuccess("");

      await uploadDestinationImage(selectedDestination, selectedFile);

      setSelectedFile(null);
      e.target.reset();

      const updatedImages = await getDestinationImages(selectedDestination);

      setImages(updatedImages);
      setSuccess("Image uploaded successfully!");
    } catch (err) {
      console.error("Image upload failed:", err);
      setError(
        err.response?.data?.message ||
          "Failed to upload image. Please try again."
      );
    } finally {
      setUploading(false);
    }
  };

  // Delete image
  const handleDelete = async (imageId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this image?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(imageId);
      setError("");
      setSuccess("");

      await deleteDestinationImage(imageId);

      setImages((prev) =>
        prev.filter((image) => image.id !== imageId)
      );

      setSuccess("Image deleted successfully!");
    } catch (err) {
      console.error("Image deletion failed:", err);
      setError(
        err.response?.data?.message ||
          "Failed to delete image. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="w-full min-w-0">
      {/* Heading */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-xl font-bold text-emerald-950 sm:text-2xl">
          Image Gallery
        </h2>

        <p className="mt-2 text-sm text-gray-500 sm:text-base">
          Upload and manage destination photographs.
        </p>
      </div>

      {/* Messages */}
      {success && (
        <div className="mb-5 break-words rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700 sm:p-4">
          {success}
        </div>
      )}

      {error && (
        <div className="mb-5 break-words rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:p-4">
          {error}
        </div>
      )}

      {/* Destination Selection */}
      <div className="mb-6 rounded-xl bg-white p-4 shadow-sm sm:p-6">
        <label className="mb-3 block text-sm font-semibold text-gray-700 sm:text-base">
          Select Destination
        </label>

        <select
          value={selectedDestination}
          onChange={(e) => {
            setSelectedDestination(e.target.value);
            setSelectedFile(null);
            setError("");
            setSuccess("");
          }}
          disabled={loadingDestinations}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 sm:max-w-lg"
        >
          <option value="">
            {loadingDestinations
              ? "Loading destinations..."
              : "Choose a destination"}
          </option>

          {destinations.map((destination) => (
            <option key={destination.id} value={destination.id}>
              {destination.name} - {destination.district}
            </option>
          ))}
        </select>
      </div>

      {/* Upload Section */}
      {selectedDestination && (
        <form
          onSubmit={handleUpload}
          className="mb-6 rounded-xl bg-white p-4 shadow-sm sm:mb-8 sm:p-6"
        >
          <h3 className="mb-5 text-lg font-bold text-emerald-950">
            Upload New Image
          </h3>

          <div className="flex min-w-0 flex-col gap-4 md:flex-row md:items-end">
            <div className="min-w-0 flex-1">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Choose Image
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setSelectedFile(e.target.files?.[0] || null)
                }
                className="w-full min-w-0 rounded-lg border border-gray-300 p-2 text-sm file:mr-2 file:rounded-md file:border-0 file:bg-emerald-100 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-emerald-800 sm:p-3 sm:file:mr-4 sm:file:px-4 sm:file:text-sm"
              />

              {selectedFile && (
                <p className="mt-2 break-all text-xs text-gray-500 sm:text-sm">
                  Selected: {selectedFile.name}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={uploading || !selectedFile}
              className="w-full rounded-lg bg-emerald-800 px-7 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50 md:w-auto"
            >
              {uploading ? "Uploading..." : "Upload Image"}
            </button>
          </div>
        </form>
      )}

      {/* Image Gallery */}
      <div className="min-w-0 rounded-xl bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:mb-6 sm:flex-row sm:items-center">
          <h3 className="text-lg font-bold text-emerald-950">
            Uploaded Images
          </h3>

          <span className="text-sm text-gray-500">
            {images.length} {images.length === 1 ? "Image" : "Images"}
          </span>
        </div>

        {!selectedDestination ? (
          <div className="px-2 py-10 text-center">
            <p className="text-sm text-gray-500">
              Select a destination to view its images.
            </p>
          </div>
        ) : loadingImages ? (
          <div className="px-2 py-10 text-center">
            <p className="text-sm text-gray-500">Loading images...</p>
          </div>
        ) : images.length === 0 ? (
          <div className="px-2 py-10 text-center">
            <p className="text-sm text-gray-500">
              No images uploaded for this destination yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
            {images.map((image) => (
              <div
                key={image.id}
                className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <img
                    src={getImageUrl(image.id)}
                    alt="Destination"
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                    loading="lazy"
                  />
                </div>

                <div className="p-3 sm:p-4">
                  {image.uploadedAt && (
                    <p className="text-xs text-gray-500">
                      Uploaded:{" "}
                      {new Date(image.uploadedAt).toLocaleDateString()}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => handleDelete(image.id)}
                    disabled={deletingId !== null}
                    className="mt-4 w-full rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {deletingId === image.id
                      ? "Deleting..."
                      : "Delete Image"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminGallery;
