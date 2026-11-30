
import { useCallback, useEffect, useState } from "react";

import {
  getAllDestinations,
  createDestination,
  updateDestination,
  deleteDestination,
} from "../../services/destinationService";

const initialFormData = {
  name: "",
  state: "Bihar",
  district: "",
  category: "",
  description: "",
  bestTimeToVisit: "",
  entryFee: "",
  bestTimeVerified: false,
  entryFeeVerified: false,
};

function AdminDestinations() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(initialFormData);

  const fetchDestinations = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllDestinations();

      setDestinations(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch destinations:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load destinations. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDestinations();
  }, [fetchDestinations]);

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

  const handleEdit = (destination) => {
    setFormData({
      name: destination.name || "",
      state: destination.state || "Bihar",
      district: destination.district || "",
      category: destination.category || "",
      description: destination.description || "",
      bestTimeToVisit: destination.bestTimeToVisit || "",
      entryFee: destination.entryFee ?? "",
      bestTimeVerified: destination.bestTimeVerified ?? false,
      entryFeeVerified: destination.entryFeeVerified ?? false,
    });

    setEditingId(destination.id);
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
      "Are you sure you want to delete this destination?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      setSuccess("");

      await deleteDestination(id);

      setSuccess("Destination deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      await fetchDestinations();
    } catch (err) {
      console.error("Failed to delete destination:", err);

      setError(
        err.response?.data?.message ||
          "Failed to delete destination. Please try again."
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
      const destinationData = {
        ...formData,
        entryFee:
          formData.entryFee === "" || formData.entryFee === null
            ? null
            : Number(formData.entryFee),
      };

      if (editingId !== null) {
        await updateDestination(editingId, destinationData);
        setSuccess("Destination updated successfully!");
      } else {
        await createDestination(destinationData);
        setSuccess("Destination added successfully!");
      }

      resetForm();
      await fetchDestinations();
    } catch (err) {
      console.error("Failed to save destination:", err);

      setError(
        err.response?.data?.message ||
          `Failed to ${
            editingId !== null ? "update" : "add"
          } destination. Please try again.`
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full min-w-0">
      {/* Page Heading */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-emerald-950 sm:text-2xl">
            Manage Destinations
          </h2>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Add, edit and manage tourism destinations.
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
          className="w-full rounded-lg bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 sm:w-auto sm:text-base"
        >
          {showForm ? "Cancel" : "+ Add Destination"}
        </button>
      </div>

      {/* Success Message */}
      {success && (
        <div
          role="status"
          className="mb-5 break-words rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700 sm:p-4 sm:text-base"
        >
          {success}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="mb-5 break-words rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:p-4 sm:text-base"
        >
          {error}
        </div>
      )}

      {/* Destination Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6"
        >
          <h3 className="mb-6 text-lg font-bold text-emerald-950 sm:text-xl">
            {editingId !== null
              ? "Edit Destination"
              : "Add New Destination"}
          </h3>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Destination Name *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="e.g. Bodh Gaya"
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

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-emerald-600"
              >
                <option value="">Select Category</option>
                <option value="Historical">Historical</option>
                <option value="Religious">Religious</option>
                <option value="Nature">Nature</option>
                <option value="Adventure">Adventure</option>
                <option value="Cultural">Cultural</option>
              </select>
            </div>

            {/* Best Time */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Best Time to Visit
              </label>

              <input
                type="text"
                name="bestTimeToVisit"
                value={formData.bestTimeToVisit}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="e.g. October to March"
              />
            </div>

            {/* Entry Fee */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Entry Fee (₹)
              </label>

              <input
                type="number"
                name="entryFee"
                value={formData.entryFee}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="e.g. 50"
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
                maxLength="2000"
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="Write about this destination..."
              />
            </div>

            {/* Verification Options */}
            <div className="flex flex-col gap-4 md:col-span-2 sm:flex-row sm:flex-wrap">
              <label className="flex items-start gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  name="bestTimeVerified"
                  checked={formData.bestTimeVerified}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-700"
                />
                Best time information verified
              </label>

              <label className="flex items-start gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  name="entryFeeVerified"
                  checked={formData.entryFeeVerified}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-700"
                />
                Entry fee information verified
              </label>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={resetForm}
              disabled={saving}
              className="w-full rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-lg bg-orange-500 px-7 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {saving
                ? "Saving..."
                : editingId !== null
                  ? "Update Destination"
                  : "Save Destination"}
            </button>
          </div>
        </form>
      )}

      {/* Destinations Table */}
      <div className="w-full min-w-0 overflow-x-auto rounded-xl bg-white shadow-sm">
        {/* Loading State */}
        {loading ? (
          <div className="p-8 text-center">
            <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-700" />

            <p className="mt-4 text-sm font-medium text-gray-500">
              Loading destinations...
            </p>
          </div>
        ) : error ? (
          /* Fetch Error State */
          <div className="px-5 py-12 text-center">
            <p className="text-sm font-semibold text-red-600">
              Unable to display destinations.
            </p>

            <button
              type="button"
              onClick={fetchDestinations}
              className="mt-5 min-h-11 rounded-lg bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Try Again
            </button>
          </div>
        ) : destinations.length === 0 ? (
          /* Empty State */
          <div className="px-5 py-12 text-center">
            <div className="text-4xl">🏛️</div>

            <h3 className="mt-3 text-lg font-bold text-emerald-950">
              No Destinations Available
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              No destinations have been added yet. Click the Add Destination
              button to get started.
            </p>
          </div>
        ) : (
          /* Destinations List */
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">District</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {destinations.map((destination) => (
                <tr key={destination.id} className="border-t">
                  <td className="p-4">{destination.id}</td>

                  <td className="p-4 font-medium">
                    {destination.name}
                  </td>

                  <td className="p-4">
                    {destination.category || "—"}
                  </td>

                  <td className="p-4">
                    {destination.district || "—"}
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(destination)}
                        disabled={deletingId !== null}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(destination.id)}
                        disabled={deletingId !== null}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {deletingId === destination.id
                          ? "Deleting..."
                          : "Delete"}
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

export default AdminDestinations;
