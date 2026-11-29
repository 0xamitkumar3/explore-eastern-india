
import { useEffect, useState } from "react";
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

  const fetchGuides = async () => {
    try {
      setError("");
      const data = await getAllGuides();
      setGuides(data);
    } catch (err) {
      console.error("Failed to fetch guides:", err);
      setError("Failed to load tour guides.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuides();
  }, []);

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

  return (
    <div>
      {/* Page Heading */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-emerald-950">
            Manage Tour Guides
          </h2>

          <p className="mt-2 text-gray-500">
            Add, edit and manage registered tour guides.
          </p>
        </div>

        <button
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
          className="rounded-lg bg-emerald-800 px-5 py-3 font-semibold text-white transition hover:bg-emerald-900"
        >
          {showForm ? "Cancel" : "+ Add Guide"}
        </button>
      </div>

      {/* Success Message */}
      {success && (
        <div className="mb-5 rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">
          {success}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {/* Guide Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
        >
          <h3 className="mb-6 text-xl font-bold text-emerald-950">
            {editingId !== null ? "Edit Tour Guide" : "Add New Tour Guide"}
          </h3>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Guide Name *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="e.g. Rahul Kumar"
              />
            </div>

            {/* State */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                State *
              </label>

              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="e.g. Bihar"
              />
            </div>

            {/* District */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                District
              </label>

              <input
                type="text"
                name="district"
                value={formData.district}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="e.g. Gaya"
              />
            </div>

            {/* Languages */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Languages
              </label>

              <input
                type="text"
                name="languages"
                value={formData.languages}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="e.g. Hindi, English, Bengali"
              />
            </div>

            {/* Specialization */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Specialization
              </label>

              <input
                type="text"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="e.g. Historical Tourism"
              />
            </div>

            {/* Contact Number */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Contact Number
              </label>

              <input
                type="tel"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="e.g. 9876543210"
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                maxLength="1000"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="Write about this tour guide..."
              />
            </div>

            {/* Verification */}
            <div className="md:col-span-2">
              <label className="flex items-center gap-2 text-sm text-gray-700">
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

          {/* Submit */}
          <div className="mt-7 flex justify-end gap-3">
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-orange-500 px-7 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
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
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        {loading ? (
          <p className="p-6 text-gray-500">Loading tour guides...</p>
        ) : guides.length === 0 ? (
          <p className="p-6 text-gray-500">No tour guides found.</p>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Name</th>
                <th className="p-4">District</th>
                <th className="p-4">Languages</th>
                <th className="p-4">Verified</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {guides.map((guide) => (
                <tr key={guide.id} className="border-t">
                  <td className="p-4">{guide.id}</td>

                  <td className="p-4 font-medium">{guide.name}</td>

                  <td className="p-4">{guide.district || "—"}</td>

                  <td className="p-4">{guide.languages || "—"}</td>

                  <td className="p-4">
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

                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(guide)}
                        disabled={deletingId !== null}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                      >
                        Edit
                      </button>

                      <button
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
        )}
      </div>
    </div>
  );
}

export default AdminGuides;
