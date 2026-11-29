
import { useEffect, useState } from "react";
import {
  getAllDestinations,
} from "../../services/destinationService";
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

      await uploadDestinationImage(
        selectedDestination,
        selectedFile
      );

      setSelectedFile(null);

      // Reset file input
      e.target.reset();

      const updatedImages = await getDestinationImages(
        selectedDestination
      );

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
    <div>
      {/* Heading */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-emerald-950">
          Image Gallery
        </h2>

        <p className="mt-2 text-gray-500">
          Upload and manage destination photographs.
        </p>
      </div>

      {/* Messages */}
      {success && (
        <div className="mb-5 rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">
          {success}
        </div>
      )}

      {error && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {/* Destination Selection */}
      <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
        <label className="mb-3 block font-semibold text-gray-700">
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
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600 md:max-w-lg"
        >
          <option value="">
            {loadingDestinations
              ? "Loading destinations..."
              : "Choose a destination"}
          </option>

          {destinations.map((destination) => (
            <option
              key={destination.id}
              value={destination.id}
            >
              {destination.name} - {destination.district}
            </option>
          ))}
        </select>
      </div>

      {/* Upload Section */}
      {selectedDestination && (
        <form
          onSubmit={handleUpload}
          className="mb-8 rounded-xl bg-white p-6 shadow-sm"
        >
          <h3 className="mb-5 text-lg font-bold text-emerald-950">
            Upload New Image
          </h3>

          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <div className="flex-1">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Choose Image
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setSelectedFile(e.target.files?.[0] || null)
                }
                className="w-full rounded-lg border border-gray-300 p-3 file:mr-4 file:rounded-md file:border-0 file:bg-emerald-100 file:px-4 file:py-2 file:font-semibold file:text-emerald-800"
              />

              {selectedFile && (
                <p className="mt-2 text-sm text-gray-500">
                  Selected: {selectedFile.name}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={uploading || !selectedFile}
              className="rounded-lg bg-emerald-800 px-7 py-3 font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {uploading ? "Uploading..." : "Upload Image"}
            </button>
          </div>
        </form>
      )}

      {/* Image Gallery */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <h3 className="text-lg font-bold text-emerald-950">
            Uploaded Images
          </h3>

          <span className="text-sm text-gray-500">
            {images.length} {images.length === 1 ? "Image" : "Images"}
          </span>
        </div>

        {!selectedDestination ? (
          <p className="py-10 text-center text-gray-500">
            Select a destination to view its images.
          </p>
        ) : loadingImages ? (
          <p className="py-10 text-center text-gray-500">
            Loading images...
          </p>
        ) : images.length === 0 ? (
          <p className="py-10 text-center text-gray-500">
            No images uploaded for this destination yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((image) => (
              <div
                key={image.id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white"
              >
                <img
                  src={getImageUrl(image.id)}
                  alt={image.imageName || "Destination"}
                  className="h-52 w-full bg-gray-100 object-cover"
                  loading="lazy"
                />

                <div className="p-4">
                  <p
                    className="truncate font-semibold text-gray-800"
                    title={image.imageName}
                  >
                    {image.imageName || "Destination Image"}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Image ID: {image.id}
                  </p>

                  {image.uploadedAt && (
                    <p className="mt-1 text-xs text-gray-500">
                      Uploaded:{" "}
                      {new Date(image.uploadedAt).toLocaleDateString()}
                    </p>
                  )}

                  <button
                    onClick={() => handleDelete(image.id)}
                    disabled={deletingId !== null}
                    className="mt-4 w-full rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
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
