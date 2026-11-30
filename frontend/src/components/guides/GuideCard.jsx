
function GuideCard({ guide }) {
  const {
    name,
    description,
    district,
    state,
    languages,
    specialization,
    contactNumber,
    verified,
  } = guide;

  const location = [district, state].filter(Boolean).join(", ");

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Card Header */}
      <div className="flex items-center gap-3 bg-gradient-to-r from-emerald-50 to-orange-50 p-4 sm:gap-4 sm:p-6">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xl font-bold text-white shadow-sm sm:h-16 sm:w-16 sm:text-2xl">
          {name?.charAt(0).toUpperCase() || "G"}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="break-words text-lg font-bold leading-snug text-emerald-950 transition group-hover:text-orange-500 sm:text-xl">
            {name || "Local Tour Guide"}
          </h3>

          {location && (
            <p className="mt-1 flex items-start gap-1.5 text-xs leading-5 text-gray-500 sm:text-sm">
              <span className="shrink-0">📍</span>
              <span className="min-w-0 break-words">{location}</span>
            </p>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-6">

        <div>
          <span className="inline-block max-w-full break-words rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-700">
            {specialization || "Local Tour Guide"}
          </span>
        </div>

        <p className="mt-4 text-sm leading-6 text-gray-600">
          {description || "Explore the destination with a local guide."}
        </p>

        {/* Guide Information */}
        <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">

          <div className="flex items-start gap-2 text-sm text-gray-600">
            <span className="shrink-0">🗣️</span>
            <p className="min-w-0 break-words">
              <strong>Languages:</strong>{" "}
              {languages || "Not specified"}
            </p>
          </div>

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
        <div className="mt-auto border-t border-gray-100 pt-4 mt-5">
          {verified ? (
            <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
              ✓ Verified Guide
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

export default GuideCard;
