
import { useEffect, useState } from "react";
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

  const fetchDestinations = async () => {
    try {
      setError("");
      const data = await getAllDestinations();
      setDestinations(data);
    } catch (err) {
      console.error("Failed to fetch destinations:", err);
      setError("Failed to load destinations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations();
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

  // Delete Destination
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
    <div>
      {/* Page Heading */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-emerald-950">
            Manage Destinations
          </h2>

          <p className="mt-2 text-gray-500">
            Add, edit and manage tourism destinations.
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
          {showForm ? "Cancel" : "+ Add Destination"}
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

      {/* Destination Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
        >
          <h3 className="mb-6 text-xl font-bold text-emerald-950">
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
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="Write about this destination..."
              />
            </div>

            {/* Verification Options */}
            <div className="flex flex-col gap-4 md:col-span-2 sm:flex-row">
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  name="bestTimeVerified"
                  checked={formData.bestTimeVerified}
                  onChange={handleChange}
                  className="h-4 w-4 accent-emerald-700"
                />
                Best time information verified
              </label>

              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  name="entryFeeVerified"
                  checked={formData.entryFeeVerified}
                  onChange={handleChange}
                  className="h-4 w-4 accent-emerald-700"
                />
                Entry fee information verified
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
                  ? "Update Destination"
                  : "Save Destination"}
            </button>
          </div>
        </form>
      )}

      {/* Destinations Table */}
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        {loading ? (
          <p className="p-6 text-gray-500">
            Loading destinations...
          </p>
        ) : destinations.length === 0 ? (
          <p className="p-6 text-gray-500">
            No destinations found.
          </p>
        ) : (
          <table className="w-full text-left">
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
                        onClick={() => handleEdit(destination)}
                        disabled={deletingId !== null}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                      >
                        Edit
                      </button>

                      <button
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