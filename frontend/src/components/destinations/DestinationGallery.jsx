
import { useEffect, useState } from "react";
import api from "../../services/api";

function DestinationGallery({ destinationId }) {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [failedImages, setFailedImages] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  // Fetch destination images
  useEffect(() => {
    const fetchImages = async () => {
      try {
        setLoading(true);
        setError(false);
        setFailedImages([]);
        setSelectedIndex(null);

        const response = await api.get(
          `/destinations/${destinationId}/images`
        );

        setImages(
          Array.isArray(response.data) ? response.data : []
        );
      } catch (err) {
        console.error("Error loading gallery:", err);
        setError(true);
        setImages([]);
      } finally {
        setLoading(false);
      }
    };

    if (destinationId) {
      fetchImages();
    }
  }, [destinationId, retryCount]);

  // Image URL
  const getImageUrl = (image) =>
    `http://localhost:8080/api/destinations/images/${image.id}/file`;

  // Handle image loading failure
  const handleImageError = (imageId) => {
    setFailedImages((previous) =>
      previous.includes(imageId)
        ? previous
        : [...previous, imageId]
    );
  };

  // Navigate images
  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  // Keyboard navigation
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }

      if (event.key === "ArrowLeft" && images.length > 1) {
        setSelectedIndex((current) =>
          current === 0 ? images.length - 1 : current - 1
        );
      }

      if (event.key === "ArrowRight" && images.length > 1) {
        setSelectedIndex((current) =>
          current === images.length - 1 ? 0 : current + 1
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, images.length]);

  // Loading State
  if (loading) {
    return (
      <section className="mt-12">
        <div className="mb-6">
          <p className="text-sm font-bold uppercase tracking-widest text-orange-500">
            Visual Journey
          </p>

          <h2 className="mt-2 text-2xl font-extrabold text-emerald-950 md:text-3xl">
            Destination Gallery
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-64 animate-pulse rounded-2xl bg-gray-200"
            />
          ))}
        </div>

        <p className="mt-5 text-center text-sm text-gray-500">
          Loading destination images...
        </p>
      </section>
    );
  }

  // Error State
  if (error) {
    return (
      <section className="mt-12 rounded-2xl border border-red-100 bg-white px-6 py-12 text-center">
        <div className="text-4xl">⚠️</div>

        <h3 className="mt-4 text-xl font-bold text-gray-800">
          Unable to Load Gallery
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Something went wrong while loading destination images.
        </p>

        <button
          type="button"
          onClick={() => setRetryCount((count) => count + 1)}
          className="mt-6 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
        >
          Try Again
        </button>
      </section>
    );
  }

  // Empty State
  if (images.length === 0) {
    return (
      <section className="mt-12 rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
        <div className="text-5xl">🖼️</div>

        <h3 className="mt-5 text-xl font-bold text-emerald-950">
          No Images Available Yet
        </h3>

        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
          We are working on adding beautiful photographs of this
          destination. Please check back later.
        </p>
      </section>
    );
  }

  return (
    <section className="mt-12">

      {/* Gallery Heading */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-orange-500">
            Visual Journey
          </p>

          <h2 className="mt-2 text-2xl font-extrabold text-emerald-950 md:text-3xl">
            Destination Gallery
          </h2>

          <p className="mt-2 text-gray-500">
            Explore beautiful moments from this destination.
          </p>
        </div>

        <span className="w-fit rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-800">
          {images.length} {images.length === 1 ? "Photo" : "Photos"}
        </span>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <div
            key={image.id}
            className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="relative block h-64 w-full overflow-hidden bg-gradient-to-br from-emerald-100 to-orange-100 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-emerald-600"
              aria-label={`Preview image ${index + 1}`}
            >
              {!failedImages.includes(image.id) ? (
                <img
                  src={getImageUrl(image)}
                  alt="Destination photograph"
                  loading="lazy"
                  onError={() => handleImageError(image.id)}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-emerald-800">
                  <span className="text-5xl">🏞️</span>

                  <span className="mt-3 text-sm font-semibold">
                    Image unavailable
                  </span>
                </div>
              )}

              {/* Hover Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/30">
                <span className="scale-75 rounded-full bg-white/90 px-5 py-3 text-sm font-bold text-emerald-900 opacity-0 shadow-lg transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                  ↗ View Image
                </span>
              </div>
            </button>
          </div>
        ))}
      </div>

      {/* Full Screen Image Preview */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setSelectedIndex(null)}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-3xl text-white transition hover:bg-white/20"
            aria-label="Close image preview"
          >
            ×
          </button>

          {/* Previous Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-3xl text-white transition hover:bg-white/25 sm:left-6"
              aria-label="Previous image"
            >
              ‹
            </button>
          )}

          {/* Selected Image */}
          <div
            className="flex max-h-[85vh] w-full max-w-5xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            {failedImages.includes(images[selectedIndex].id) ? (
              <div className="flex h-72 w-full items-center justify-center rounded-xl bg-gray-900 text-center text-white">
                <div>
                  <span className="text-5xl">🏞️</span>
                  <p className="mt-3">Image unavailable</p>
                </div>
              </div>
            ) : (
              <img
                src={getImageUrl(images[selectedIndex])}
                alt="Destination photograph"
                className="max-h-[75vh] max-w-full rounded-xl object-contain shadow-2xl"
                onError={() =>
                  handleImageError(images[selectedIndex].id)
                }
              />
            )}

            {/* Only Image Counter - No Filename */}
            <p className="mt-5 text-sm font-medium text-white/70">
              {selectedIndex + 1} of {images.length}
            </p>
          </div>

          {/* Next Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-3xl text-white transition hover:bg-white/25 sm:right-6"
              aria-label="Next image"
            >
              ›
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default DestinationGallery;
