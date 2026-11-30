
function ServiceCard({ service }) {
  const {
    name,
    category,
    description,
    address,
    district,
    state,
    contactNumber,
    verified,
  } = service;

  const categoryIcons = {
    HOTEL: "🏨",
    RESTAURANT: "🍽️",
    TRANSPORT: "🚗",
    TOUR_OPERATOR: "🧭",
  };

  const icon = categoryIcons[category] || "🌍";

  const formattedCategory = category
    ?.replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());

  const location = [district, state].filter(Boolean).join(", ");

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-emerald-50 to-orange-50 p-4 sm:p-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl shadow-sm sm:h-14 sm:w-14 sm:text-3xl">
          {icon}
        </div>

        <span className="max-w-full rounded-full bg-white px-3 py-2 text-center text-xs font-bold text-emerald-800 shadow-sm">
          {formattedCategory || "Tourism Service"}
        </span>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-6">

        <h3 className="break-words text-lg font-bold leading-snug text-emerald-950 transition group-hover:text-orange-500 sm:text-xl">
          {name || "Tourism Service"}
        </h3>

        <p className="mt-3 text-sm leading-6 text-gray-600">
          {description || "Discover quality tourism services."}
        </p>

        {/* Location */}
        <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">

          {(address || location) && (
            <div className="flex items-start gap-2 text-sm text-gray-600">
              <span className="shrink-0">📍</span>
              <span className="min-w-0 break-words">
                {address && <>{address}{location ? ", " : ""}</>}
                {location}
              </span>
            </div>
          )}

          {contactNumber && (
            <div className="flex items-start gap-2 text-sm text-gray-600">
              <span className="shrink-0">📞</span>
              <a
                href={`tel:${contactNumber}`}
                className="min-w-0 break-all transition hover:text-emerald-700"
              >
                {contactNumber}
              </a>
            </div>
          )}

        </div>

        {/* Verification Status */}
        <div className="mt-auto border-t border-gray-100 pt-4">
          {verified ? (
            <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
              ✓ Verified Service
            </span>
          ) : (
            <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-700">
              ⚠ Not Verified
            </span>
          )}
        </div>

      </div>
    </article>
  );
}

export default ServiceCard;
