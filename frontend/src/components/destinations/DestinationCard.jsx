
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function DestinationCard({ destination }) {
  const {
    id,
    name,
    category,
    description,
    district,
    state,
    imageUrl,
  } = destination;

  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [imageUrl]);

  const image = imageUrl
    ? imageUrl.startsWith("http")
      ? imageUrl
      : `http://localhost:8080${imageUrl}`
    : null;

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:hover:-translate-y-2 sm:hover:shadow-2xl">

      {/* Destination Image */}
      <div className="relative h-52 shrink-0 overflow-hidden bg-gradient-to-br from-emerald-100 to-orange-100 xs:h-60 sm:h-64">

        {image && !imageError ? (
          <img
            src={image}
            alt={name || "Tourist destination"}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <span className="text-5xl sm:text-6xl">🏛️</span>
              <p className="mt-3 text-xs font-medium text-emerald-800 sm:text-sm">
                Image unavailable
              </p>
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

        {/* Category */}
        {category && (
          <span className="absolute left-3 top-3 max-w-[80%] truncate rounded-full border border-white/30 bg-orange-500 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-lg sm:left-4 sm:top-4 sm:px-4 sm:text-xs">
            {category}
          </span>
        )}

        {/* Location */}
        {(district || state) && (
          <div className="absolute bottom-3 left-3 right-3 flex min-w-0 items-center gap-2 text-xs font-medium text-white sm:bottom-4 sm:left-4 sm:right-4 sm:text-sm">
            <span className="shrink-0">📍</span>
            <span className="truncate">
              {[district, state].filter(Boolean).join(", ")}
            </span>
          </div>
        )}
      </div>

      {/* Destination Details */}
      <div className="flex flex-1 flex-col p-4 sm:p-5 lg:p-6">

        <h3 className="break-words text-lg font-extrabold leading-tight text-emerald-950 transition-colors duration-300 group-hover:text-orange-600 sm:text-xl">
          {name || "Untitled Destination"}
        </h3>

        <p className="mt-3 line-clamp-3 flex-1 break-words text-sm leading-6 text-gray-600 sm:leading-7">
          {description ||
            "Discover the history, culture and natural beauty of this remarkable destination."}
        </p>

        <div className="my-4 border-t border-gray-100 sm:my-5" />

        {/* View Details */}
        <Link
          to={`/destinations/${id}`}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 text-center text-xs font-bold text-white transition-all duration-300 hover:bg-orange-500 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 sm:text-sm"
        >
          Explore Destination
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>

      </div>
    </article>
  );
}

export default DestinationCard;
