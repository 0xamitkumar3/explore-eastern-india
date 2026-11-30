
import { useEffect, useMemo, useState } from "react";

import { getAllGuides } from "../services/guideService";
import GuideCard from "../components/guides/GuideCard";

function Guides() {
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("ALL");

  const fetchGuides = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllGuides();
      setGuides(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching guides:", err);
      setError("Unable to load tour guides. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuides();
  }, []);

  const districts = useMemo(() => {
    return [
      "ALL",
      ...new Set(guides.map((guide) => guide.district).filter(Boolean)),
    ];
  }, [guides]);

  const filteredGuides = useMemo(() => {
    return guides.filter((guide) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        guide.name?.toLowerCase().includes(searchText) ||
        guide.description?.toLowerCase().includes(searchText) ||
        guide.languages?.toLowerCase().includes(searchText) ||
        guide.specialization?.toLowerCase().includes(searchText);

      const matchesDistrict =
        selectedDistrict === "ALL" ||
        guide.district === selectedDistrict;

      return matchesSearch && matchesDistrict;
    });
  }, [guides, search, selectedDistrict]);

  const clearFilters = () => {
    setSearch("");
    setSelectedDistrict("ALL");
  };

  return (
    <main className="min-h-screen overflow-hidden bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-700 px-4 py-14 text-center sm:px-6 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300 sm:text-sm sm:tracking-[0.25em]">
          Explore Eastern India
        </p>

        <h1 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
          Local Tour Guides
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-emerald-50 sm:mt-5 sm:text-base sm:leading-7 md:text-lg">
          Connect with local guides who know the history, culture and
          hidden stories of Eastern India.
        </p>

        <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-orange-400 sm:mt-8 sm:w-20" />
      </section>

      {/* Guides Section */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-7 sm:mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-500 sm:text-sm">
            Meet Local Experts
          </p>

          <h2 className="mt-2 text-2xl font-extrabold leading-tight text-emerald-950 sm:text-3xl">
            Find Your Tour Guide
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
            Discover experienced local guides for your next adventure.
          </p>
        </div>

        {/* Search */}
        <div className="mb-5">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, language or specialization..."
            aria-label="Search tour guides"
            className="w-full min-w-0 rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 sm:px-5 sm:py-4"
          />
        </div>

        {/* District Filters */}
        <div className="mb-8 flex flex-wrap gap-2 sm:mb-10 sm:gap-3">
          {districts.map((district) => (
            <button
              key={district}
              type="button"
              onClick={() => setSelectedDistrict(district)}
              aria-pressed={selectedDistrict === district}
              className={`min-h-10 rounded-full px-4 py-2.5 text-xs font-semibold transition sm:px-5 sm:text-sm ${
                selectedDistrict === district
                  ? "bg-emerald-700 text-white shadow-md"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-emerald-600 hover:text-emerald-700"
              }`}
            >
              {district}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-12 text-center sm:py-16">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-700 sm:h-12 sm:w-12" />

            <p className="mt-4 text-sm font-semibold text-emerald-800 sm:text-base">
              Loading tour guides...
            </p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-2xl bg-white px-5 py-10 text-center shadow-sm sm:p-10">
            <p className="text-sm font-semibold text-red-600 sm:text-base">
              {error}
            </p>

            <button
              type="button"
              onClick={fetchGuides}
              className="mt-5 min-h-11 rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Guide Cards */}
        {!loading && !error && filteredGuides.length > 0 && (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-gray-500">
                Showing{" "}
                <span className="font-bold text-emerald-800">
                  {filteredGuides.length}
                </span>{" "}
                of {guides.length} guides
              </p>

              {(search || selectedDistrict !== "ALL") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm font-semibold text-emerald-700 transition hover:text-orange-500"
                >
                  Clear Filters
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
              {filteredGuides.map((guide) => (
                <GuideCard key={guide.id} guide={guide} />
              ))}
            </div>
          </>
        )}

        {/* Empty State */}
        {!loading && !error && filteredGuides.length === 0 && (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center shadow-sm sm:px-6 sm:py-16">
            <div className="text-4xl sm:text-5xl">
              {guides.length === 0 ? "🧭" : "🔍"}
            </div>

            <h3 className="mt-4 text-lg font-bold text-emerald-950 sm:text-xl">
              {guides.length === 0
                ? "No Guides Available"
                : "No Guides Found"}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500 sm:text-base">
              {guides.length === 0
                ? "Our local tour guides will be added soon. Please check back later."
                : "Try another search term or select a different district."}
            </p>

            {(search || selectedDistrict !== "ALL") && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 min-h-11 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

export default Guides;
