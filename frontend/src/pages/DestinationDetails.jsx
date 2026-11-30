
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getDestinationById } from "../services/destinationService";
import DestinationGallery from "../components/destinations/DestinationGallery";

function DestinationDetails() {
  const { id } = useParams();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageError, setImageError] = useState(false);

  const fetchDestination = async () => {
    setLoading(true);
    setError("");
    setImageError(false);

    try {
      const data = await getDestinationById(id);
      setDestination(data);
    } catch (err) {
      console.error("Error fetching destination:", err);
      setError("Unable to load destination details. Please try again.");
      setDestination(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestination();
  }, [id]);

  // Loading State
  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-6">
        <div className="text-center">
          <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-700" />
          <p className="mt-5 font-semibold text-emerald-900">
            Loading destination details...
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Please wait while we prepare your journey.
          </p>
        </div>
      </main>
    );
  }

  // Error State
  if (error) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-6">
        <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-3xl">
            ⚠️
          </div>

          <h2 className="mt-5 text-2xl font-extrabold text-gray-900">
            Something went wrong!
          </h2>

          <p className="mt-3 leading-7 text-gray-600">{error}</p>

          <button
            onClick={fetchDestination}
            className="mt-6 rounded-xl bg-emerald-700 px-7 py-3 font-bold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
          >
            Try Again
          </button>

          <div className="mt-5">
            <Link
              to="/destinations"
              className="font-semibold text-emerald-700 transition hover:text-orange-500"
            >
              ← Back to Destinations
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Not Found State
  if (!destination) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-6">
        <div className="max-w-md text-center">
          <div className="text-7xl">🏛️</div>

          <h2 className="mt-5 text-2xl font-extrabold text-gray-900">
            Destination Not Found
          </h2>

          <p className="mt-3 leading-7 text-gray-500">
            The destination you are looking for does not exist or may have
            been removed.
          </p>

          <Link
            to="/destinations"
            className="mt-7 inline-block rounded-xl bg-emerald-700 px-7 py-3 font-bold text-white transition hover:bg-emerald-800"
          >
            Explore Destinations
          </Link>
        </div>
      </main>
    );
  }

  // Image URL: supports both absolute URLs and backend paths
  const image = destination.imageUrl
    ? destination.imageUrl.startsWith("http")
      ? destination.imageUrl
      : `http://localhost:8080${destination.imageUrl}`
    : null;

  // Entry Fee
  const entryFee =
    destination.entryFeeVerified && destination.entryFee != null
      ? `₹${Number(destination.entryFee).toFixed(2)}`
      : destination.entryFee != null
        ? `₹${Number(destination.entryFee).toFixed(2)} (Unverified)`
        : "Not available";

  // Best Time to Visit
  const bestTimeToVisit = destination.bestTimeVerified
    ? destination.bestTimeToVisit || "Not available"
    : destination.bestTimeToVisit
      ? `${destination.bestTimeToVisit} (Unverified)`
      : "Not available";

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="relative min-h-[420px] overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 md:min-h-[540px]">

        {image && !imageError && (
          <img
            src={image}
            alt={destination.name || "Tourist destination"}
            onError={() => setImageError(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

        <div className="relative mx-auto flex min-h-[420px] max-w-7xl flex-col justify-between px-5 pb-10 pt-8 sm:px-8 md:min-h-[540px] md:px-12 md:pb-14">

          <Link
            to="/destinations"
            className="w-fit rounded-xl border border-white/30 bg-black/20 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/60 hover:bg-white/20"
          >
            ← Back to Destinations
          </Link>

          <div className="max-w-4xl">

            <span className="inline-block rounded-full bg-orange-500 px-5 py-2 text-xs font-extrabold uppercase tracking-widest text-white shadow-lg">
              {destination.category || "Destination"}
            </span>

            <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              {destination.name}
            </h1>

            <p className="mt-5 flex items-center gap-2 text-base font-medium text-white/90 md:text-lg">
              <span className="text-xl">📍</span>
              {[destination.district, destination.state]
                .filter(Boolean)
                .join(", ") || "Location unavailable"}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
              Discover the history, culture and beauty of this remarkable
              destination in Eastern India.
            </p>

          </div>
        </div>
      </section>

      {/* Main Information */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-12 sm:px-8 md:grid-cols-3 md:gap-10 md:px-12 md:py-16">

        {/* About Destination */}
        <div className="md:col-span-2">

          <div className="mb-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-500">
              Discover and Explore
            </p>

            <h2 className="mt-3 text-3xl font-black text-emerald-950 md:text-4xl">
              About {destination.name}
            </h2>

            <div className="mt-4 h-1 w-20 rounded-full bg-orange-500" />
          </div>

          <p className="text-base leading-8 text-gray-600">
            {destination.description ||
              "Explore the history, culture and beauty of this remarkable destination."}
          </p>

          {/* Location Information */}
          <div className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-8">

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-2xl">
                📍
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-emerald-950">
                  Location Information
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Know where this destination is located.
                </p>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 border-t border-gray-100 pt-6 sm:grid-cols-2">

              {[
                {
                  label: "District",
                  value: destination.district,
                  icon: "🏙️",
                },
                {
                  label: "State",
                  value: destination.state,
                  icon: "🗺️",
                },
                {
                  label: "Category",
                  value: destination.category,
                  icon: "🏛️",
                },
                {
                  label: "Destination ID",
                  value: destination.id,
                  icon: "🔖",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <p className="text-sm text-gray-500">{item.label}</p>
                    <p className="mt-1 font-bold text-gray-800">
                      {item.value || "Not available"}
                    </p>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>

        {/* Travel Information */}
        <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-2xl">
              🧳
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-emerald-950">
                Travel Information
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Useful details for visitors
              </p>
            </div>
          </div>

          {/* Entry Fee */}
          <div className="mt-8 border-b border-gray-100 pb-6">
            <div className="flex items-center gap-2">
              <span className="text-xl">🎟️</span>
              <p className="text-sm font-semibold text-gray-500">
                Entry Fee
              </p>
            </div>

            <p className="mt-3 text-2xl font-black text-emerald-900">
              {entryFee}
            </p>

            {!destination.entryFeeVerified && (
              <p className="mt-2 text-xs leading-5 text-orange-600">
                ⚠️ Fee information is not verified.
              </p>
            )}

            {destination.entryFeeVerified && (
              <p className="mt-2 text-xs font-medium text-emerald-600">
                ✓ Verified information
              </p>
            )}
          </div>

          {/* Best Time to Visit */}
          <div className="pt-6">
            <div className="flex items-center gap-2">
              <span className="text-xl">🌤️</span>
              <p className="text-sm font-semibold text-gray-500">
                Best Time to Visit
              </p>
            </div>

            <p className="mt-3 text-lg font-bold text-gray-800">
              {bestTimeToVisit}
            </p>

            {!destination.bestTimeVerified && (
              <p className="mt-2 text-xs leading-5 text-orange-600">
                ⚠️ Information is not verified.
              </p>
            )}

            {destination.bestTimeVerified && (
              <p className="mt-2 text-xs font-medium text-emerald-600">
                ✓ Verified information
              </p>
            )}
          </div>

          <Link
            to="/destinations"
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-4 text-center text-sm font-bold text-white transition hover:bg-orange-500 hover:shadow-lg"
          >
            Explore More Destinations
            <span>→</span>
          </Link>

        </aside>
      </section>

      {/* Destination Image Gallery */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 md:px-12">

        <div className="mb-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-500">
            Visual Experience
          </p>

          <h2 className="mt-3 text-3xl font-black text-emerald-950">
            Explore the Gallery
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Take a closer look at this destination through its photographs.
          </p>
        </div>

        <DestinationGallery destinationId={destination.id} />

      </section>

    </main>
  );
}

export default DestinationDetails;
