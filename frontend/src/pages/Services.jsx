
import { useEffect, useMemo, useState } from "react";

import { getAllServices } from "../services/serviceService";
import ServiceCard from "../components/services/ServiceCard";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const fetchServices = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllServices();
      setServices(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching tourism services:", err);
      setError("Unable to load tourism services. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const categories = [
    "ALL",
    "HOTEL",
    "RESTAURANT",
    "TRANSPORT",
    "TOUR_OPERATOR",
  ];

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesCategory =
        selectedCategory === "ALL" ||
        service.category === selectedCategory;

      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        service.name?.toLowerCase().includes(searchText) ||
        service.description?.toLowerCase().includes(searchText) ||
        service.district?.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [services, search, selectedCategory]);

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("ALL");
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-gray-50">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-700 px-4 py-14 text-center sm:px-8 sm:py-16 md:py-20">

        <div className="mx-auto max-w-3xl">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300 sm:text-sm sm:tracking-[0.25em]">
            Explore Eastern India
          </p>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Tourism Services
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-emerald-50 sm:mt-5 sm:text-base md:text-lg">
            Discover hotels, restaurants, transportation and local tour
            operators to make your journey comfortable and memorable.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-orange-400 sm:mt-8" />

        </div>
      </section>

      {/* Services Section */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 md:px-10 md:py-14 lg:px-12">

        {/* Section Heading */}
        <div className="mb-7 sm:mb-8">

          <p className="text-xs font-bold uppercase tracking-widest text-orange-500 sm:text-sm">
            Discover Local Services
          </p>

          <h2 className="mt-2 text-2xl font-extrabold text-emerald-950 sm:text-3xl">
            Services Available
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500 sm:mt-3 sm:text-base">
            Find the right services for your next journey.
          </p>

        </div>

        {/* Search */}
        <div className="mb-5">
          <label
            htmlFor="service-search"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Search Services
          </label>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              🔍
            </span>

            <input
              id="service-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by service name, description or district..."
              className="min-h-12 w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-11 text-base text-gray-800 outline-none transition placeholder:text-xs placeholder:text-gray-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 sm:text-sm sm:placeholder:text-sm"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-gray-400 transition hover:text-red-500"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-8 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:mb-10 sm:p-5">

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-emerald-950">
              Filter by Category
            </p>

            {(search || selectedCategory !== "ALL") && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-bold text-orange-600 transition hover:text-emerald-800 sm:text-sm"
              >
                Clear Filters ✕
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
                className={`min-h-10 rounded-full px-3 py-2 text-xs font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 sm:px-5 sm:text-sm ${
                  selectedCategory === category
                    ? "bg-emerald-700 text-white shadow-md"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-emerald-600 hover:text-emerald-700"
                }`}
              >
                {category.replaceAll("_", " ")}
              </button>
            ))}
          </div>

        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-16 text-center sm:py-20">

            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-700" />

            <p className="mt-4 font-semibold text-emerald-800">
              Loading tourism services...
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Finding services for your journey.
            </p>

          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-white px-5 py-10 text-center shadow-sm sm:px-8 sm:py-12">

            <div className="text-4xl">⚠️</div>

            <h3 className="mt-4 text-lg font-bold text-gray-800 sm:text-xl">
              Unable to Load Services
            </h3>

            <p className="mt-2 text-sm leading-6 text-red-600">
              {error}
            </p>

            <button
              type="button"
              onClick={fetchServices}
              className="mt-5 min-h-11 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
            >
              Try Again
            </button>

          </div>
        )}

        {/* Services Results */}
        {!loading && !error && filteredServices.length > 0 && (
          <>

            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

              <p className="text-sm text-gray-500">
                Showing{" "}
                <span className="font-bold text-emerald-800">
                  {filteredServices.length}
                </span>{" "}
                of{" "}
                <span className="font-bold text-gray-800">
                  {services.length}
                </span>{" "}
                services
              </p>

              {selectedCategory !== "ALL" && (
                <span className="w-fit rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                  {selectedCategory.replaceAll("_", " ")}
                </span>
              )}

            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">

              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                />
              ))}

            </div>

          </>
        )}

        {/* Empty State */}
        {!loading && !error && filteredServices.length === 0 && (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center shadow-sm sm:px-8 sm:py-16">

            <div className="text-5xl">🔍</div>

            <h3 className="mt-4 text-lg font-bold text-emerald-950 sm:text-xl">
              {services.length === 0
                ? "No Services Available"
                : "No Services Found"}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              {services.length === 0
                ? "Tourism services will be added soon. Please check back later."
                : "Try another search term or category to find available services."}
            </p>

            {(search || selectedCategory !== "ALL") && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 min-h-11 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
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

export default Services;
