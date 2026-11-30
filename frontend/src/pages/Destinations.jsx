
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Button from "../components/common/Button";
import SectionHeading from "../components/common/SectionHeading";
import DestinationCard from "../components/destinations/DestinationCard";

import { getAllDestinations } from "../services/destinationService";

function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDistrict, setSelectedDistrict] = useState("All");

  // Fetch destinations from backend
  const fetchDestinations = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getAllDestinations();
      setDestinations(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching destinations:", err);
      setError("Unable to load destinations. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  // Get unique categories dynamically
  const categories = [
    ...new Set(
      destinations
        .map((destination) => destination.category)
        .filter(Boolean)
    ),
  ].sort((a, b) => a.localeCompare(b));

  // Get unique districts dynamically
  const districts = [
    ...new Set(
      destinations
        .map((destination) => destination.district)
        .filter(Boolean)
    ),
  ].sort((a, b) => a.localeCompare(b));

  // Check active filters
  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedDistrict !== "All";

  // Search and filter destinations
  const filteredDestinations = destinations.filter((destination) => {
    const search = searchTerm.trim().toLowerCase();

    const searchableText = [
      destination.name,
      destination.district,
      destination.state,
      destination.category,
      destination.description,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      search === "" || searchableText.includes(search);

    const matchesCategory =
      selectedCategory === "All" ||
      destination.category === selectedCategory;

    const matchesDistrict =
      selectedDistrict === "All" ||
      destination.district === selectedDistrict;

    return matchesSearch && matchesCategory && matchesDistrict;
  });

  // Clear all filters
  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedDistrict("All");
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-gray-50">

      {/* Page Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-900 px-4 py-14 text-center sm:px-8 sm:py-16 md:py-24">

        <div className="relative mx-auto max-w-3xl">

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-orange-400 sm:mb-4 sm:text-sm">
            Discover Eastern India
          </p>

          <h1 className="text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Explore Amazing Destinations
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-emerald-100 sm:mt-5 sm:text-base">
            Discover the rich heritage, spiritual destinations,
            breathtaking landscapes and hidden gems of Bihar.
          </p>

          <div className="mt-7 sm:mt-8">
            <Link to="/">
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                ← Back to Home
              </Button>
            </Link>
          </div>

        </div>
      </section>

      {/* Destinations Content */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 md:px-10 md:py-16 lg:px-12">

        <SectionHeading
          subtitle="Find Your Next Adventure"
          title="Discover Our Destinations"
          description="Explore remarkable places and plan your next unforgettable journey."
        />

        {/* Search and Filter Panel */}
        <div className="mb-8 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:mb-10 sm:p-6 md:p-7">

          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h3 className="text-lg font-extrabold text-emerald-950 sm:text-xl">
                Find Your Destination
              </h3>

              <p className="mt-1 text-sm leading-6 text-gray-500">
                Search and filter places to find your perfect destination.
              </p>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="w-fit rounded-lg py-2 text-sm font-bold text-orange-600 transition hover:text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                Clear All Filters ✕
              </button>
            )}

          </div>

          {/* Responsive Filter Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

            {/* Search Input */}
            <div className="min-w-0">
              <label
                htmlFor="destination-search"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Search Destinations
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-400">
                  🔍
                </span>

                <input
                  id="destination-search"
                  type="text"
                  placeholder="Search name, location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="min-h-12 w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-12 pr-11 text-base text-gray-800 outline-none transition placeholder:text-sm placeholder:text-gray-400 focus:border-emerald-600 focus:bg-white focus:ring-2 focus:ring-emerald-100 sm:text-sm"
                />

                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-gray-400 transition hover:text-red-500"
                    aria-label="Clear search"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter */}
            <div className="min-w-0">
              <label
                htmlFor="category-filter"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Filter by Category
              </label>

              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="min-h-12 w-full cursor-pointer rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-base text-gray-800 outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-2 focus:ring-emerald-100 sm:text-sm"
              >
                <option value="All">All Categories</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* District Filter */}
            <div className="min-w-0 sm:col-span-2 lg:col-span-1">
              <label
                htmlFor="district-filter"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Filter by District
              </label>

              <select
                id="district-filter"
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="min-h-12 w-full cursor-pointer rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-base text-gray-800 outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-2 focus:ring-emerald-100 sm:text-sm"
              >
                <option value="All">All Districts</option>

                {districts.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Active Filters */}
          {hasActiveFilters && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-5">

              <span className="mr-1 text-xs font-bold uppercase tracking-wide text-gray-500">
                Active Filters:
              </span>

              {searchTerm.trim() && (
                <span className="max-w-full break-all rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                  Search: {searchTerm.trim()}
                </span>
              )}

              {selectedCategory !== "All" && (
                <span className="max-w-full break-words rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700">
                  {selectedCategory}
                </span>
              )}

              {selectedDistrict !== "All" && (
                <span className="max-w-full break-words rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                  {selectedDistrict}
                </span>
              )}

            </div>
          )}

        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-16 text-center sm:py-20">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-700" />

            <p className="mt-5 font-semibold text-emerald-900">
              Loading destinations...
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Discovering amazing places for you.
            </p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-white px-5 py-10 text-center shadow-sm sm:px-6 sm:py-12">

            <div className="text-4xl">⚠️</div>

            <h3 className="mt-4 text-lg font-bold text-gray-800 sm:text-xl">
              Unable to Load Destinations
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              {error}
            </p>

            <button
              type="button"
              onClick={fetchDestinations}
              className="mt-6 min-h-11 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
            >
              Try Again
            </button>

          </div>
        )}

        {/* No Destinations Available */}
        {!loading && !error && destinations.length === 0 && (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center sm:px-6 sm:py-16">

            <div className="text-5xl">🏛️</div>

            <h3 className="mt-5 text-lg font-bold text-emerald-950 sm:text-xl">
              No Destinations Available
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              New destinations will be added soon. Please check back later.
            </p>

          </div>
        )}

        {/* Destination Results */}
        {!loading && !error && destinations.length > 0 && (
          <>

            {/* Results Information */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h3 className="text-lg font-extrabold text-emerald-950">
                  Explore Places
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Showing{" "}
                  <span className="font-bold text-emerald-800">
                    {filteredDestinations.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-bold text-gray-800">
                    {destinations.length}
                  </span>{" "}
                  destinations
                </p>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="w-fit min-h-10 rounded-lg border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  Reset Search & Filters
                </button>
              )}

            </div>

            {/* Destination Cards */}
            {filteredDestinations.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">

                {filteredDestinations.map((destination) => (
                  <DestinationCard
                    key={destination.id}
                    destination={destination}
                  />
                ))}

              </div>
            ) : (
              /* No Search Results */
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center sm:px-6 sm:py-16">

                <div className="text-5xl">🔎</div>

                <h3 className="mt-5 text-lg font-bold text-emerald-950 sm:text-xl">
                  No Destinations Found
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
                  We couldn't find any destinations matching your search.
                  Try another keyword or change your selected filters.
                </p>

                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="mt-6 min-h-11 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
                >
                  Clear All Filters
                </button>

              </div>
            )}

          </>
        )}

      </section>
    </main>
  );
}

export default Destinations;
