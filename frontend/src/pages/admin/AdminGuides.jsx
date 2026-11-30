
import { useCallback, useEffect, useState } from "react";
import {
  getAllGuides,
  createGuide,
  updateGuide,
  deleteGuide,
} from "../../services/guideService";

const initialFormData = {
  name: "",
  state: "Bihar",
  district: "",
  languages: "",
  specialization: "",
  contactNumber: "",
  description: "",
  verified: false,
};

function AdminGuides() {
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(initialFormData);

  const fetchGuides = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllGuides();
      setGuides(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch guides:", err);
      setError("Failed to load tour guides. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGuides();
  }, [fetchGuides]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (guide) => {
    setFormData({
      name: guide.name || "",
      state: guide.state || "Bihar",
      district: guide.district || "",
      languages: guide.languages || "",
      specialization: guide.specialization || "",
      contactNumber: guide.contactNumber || "",
      description: guide.description || "",
      verified: guide.verified ?? false,
    });

    setEditingId(guide.id);
    setShowForm(true);
    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this tour guide?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      setSuccess("");

      await deleteGuide(id);

      setSuccess("Tour guide deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      await fetchGuides();
    } catch (err) {
      console.error("Failed to delete guide:", err);

      setError(
        err.response?.data?.message ||
          "Failed to delete tour guide. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const guideData = {
        ...formData,
      };

      if (editingId !== null) {
        await updateGuide(editingId, guideData);
        setSuccess("Tour guide updated successfully!");
      } else {
        await createGuide(guideData);
        setSuccess("Tour guide added successfully!");
      }

      resetForm();
      await fetchGuides();
    } catch (err) {
      console.error("Failed to save guide:", err);

      setError(
        err.response?.data?.message ||
          `Failed to ${
            editingId !== null ? "update" : "add"
          } tour guide. Please try again.`
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full min-w-0 rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";

  return (
    <div className="w-full min-w-0">
      {/* Page Heading */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-emerald-950 sm:text-2xl">
            Manage Tour Guides
          </h2>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Add, edit and manage registered tour guides.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (showForm) {
              resetForm();
            } else {
              setFormData(initialFormData);
              setEditingId(null);
              setShowForm(true);
            }

            setError("");
            setSuccess("");
          }}
          className="w-full rounded-lg bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 sm:w-auto"
        >
          {showForm ? "Cancel" : "+ Add Guide"}
        </button>
      </div>

      {/* Success Message */}
      {success && (
        <div
          role="status"
          className="mb-5 break-words rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700 sm:p-4"
        >
          {success}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="mb-5 break-words rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:p-4"
        >
          {error}
        </div>
      )}

      {/* Guide Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6"
        >
          <h3 className="mb-5 text-lg font-bold text-emerald-950 sm:mb-6 sm:text-xl">
            {editingId !== null ? "Edit Tour Guide" : "Add New Tour Guide"}
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {/* Name */}
            <div className="min-w-0">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Guide Name *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={inputClass}
                placeholder="e.g. Rahul Kumar"
              />
            </div>

            {/* State */}
            <div className="min-w-0">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                State *
              </label>

              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                required
                className={inputClass}
                placeholder="e.g. Bihar"
              />
            </div>

            {/* District */}
            <div className="min-w-0">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                District
              </label>

              <input
                type="text"
                name="district"
                value={formData.district}
                onChange={handleChange}
                className={inputClass}
                placeholder="e.g. Gaya"
              />
            </div>

            {/* Languages */}
            <div className="min-w-0">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Languages
              </label>

              <input
                type="text"
                name="languages"
                value={formData.languages}
                onChange={handleChange}
                className={inputClass}
                placeholder="e.g. Hindi, English, Bengali"
              />
            </div>

            {/* Specialization */}
            <div className="min-w-0">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Specialization
              </label>

              <input
                type="text"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                className={inputClass}
                placeholder="e.g. Historical Tourism"
              />
            </div>

            {/* Contact Number */}
            <div className="min-w-0">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Contact Number
              </label>

              <input
                type="tel"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                className={inputClass}
                placeholder="e.g. 9876543210"
              />
            </div>

            {/* Description */}
            <div className="min-w-0 md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                maxLength="1000"
                className={inputClass}
                placeholder="Write about this tour guide..."
              />
            </div>

            {/* Verification */}
            <div className="md:col-span-2">
              <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-700">
                <input
                  type="checkbox"
                  name="verified"
                  checked={formData.verified}
                  onChange={handleChange}
                  className="h-4 w-4 accent-emerald-700"
                />
                Mark this guide as verified
              </label>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={resetForm}
              disabled={saving}
              className="w-full rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-lg bg-orange-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {saving
                ? "Saving..."
                : editingId !== null
                  ? "Update Guide"
                  : "Save Guide"}
            </button>
          </div>
        </form>
      )}

      {/* Guides Table */}
      <div className="w-full min-w-0 overflow-hidden rounded-xl bg-white shadow-sm">
        {loading ? (
          <div className="p-8 text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-700" />

            <p className="mt-3 text-sm text-gray-500">
              Loading tour guides...
            </p>
          </div>
        ) : error && guides.length === 0 ? (
          <div className="p-8 text-center">
            <p className="font-medium text-red-600">
              Unable to load tour guides.
            </p>

            <button
              type="button"
              onClick={fetchGuides}
              className="mt-4 rounded-lg bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-900"
            >
              Try Again
            </button>
          </div>
        ) : guides.length === 0 ? (
          <div className="p-8 text-center">
            <div className="text-4xl">🧭</div>

            <h3 className="mt-3 font-semibold text-gray-800">
              No Tour Guides Available
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Start by adding your first tour guide.
            </p>

            <button
              type="button"
              onClick={() => {
                setFormData(initialFormData);
                setEditingId(null);
                setShowForm(true);
                setError("");
                setSuccess("");
              }}
              className="mt-5 rounded-lg bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-900"
            >
              + Add Guide
            </button>
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-gray-100 text-gray-600">
                <tr>
                  <th className="whitespace-nowrap p-4">ID</th>
                  <th className="whitespace-nowrap p-4">Name</th>
                  <th className="whitespace-nowrap p-4">District</th>
                  <th className="whitespace-nowrap p-4">Languages</th>
                  <th className="whitespace-nowrap p-4">Verified</th>
                  <th className="whitespace-nowrap p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {guides.map((guide) => (
                  <tr key={guide.id} className="border-t border-gray-100">
                    <td className="whitespace-nowrap p-4">{guide.id}</td>

                    <td className="max-w-[200px] p-4 font-medium text-gray-800">
                      <span className="block truncate">{guide.name}</span>
                    </td>

                    <td className="whitespace-nowrap p-4">
                      {guide.district || "—"}
                    </td>

                    <td className="max-w-[200px] p-4">
                      <span className="block truncate">
                        {guide.languages || "—"}
                      </span>
                    </td>

                    <td className="whitespace-nowrap p-4">
                      {guide.verified ? (
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                          Verified
                        </span>
                      ) : (
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                          Pending
                        </span>
                      )}
                    </td>

                    <td className="whitespace-nowrap p-4">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(guide)}
                          disabled={deletingId !== null}
                          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(guide.id)}
                          disabled={deletingId !== null}
                          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {deletingId === guide.id ? "Deleting..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminGuides;
