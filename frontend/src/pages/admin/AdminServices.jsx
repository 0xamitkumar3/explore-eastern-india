
import { useCallback, useEffect, useState } from "react";
import {
  getAllServices,
  createService,
  updateService,
  deleteService,
} from "../../services/serviceService";

const initialFormData = {
  name: "",
  category: "",
  state: "Bihar",
  district: "",
  address: "",
  contactNumber: "",
  description: "",
  verified: false,
};

function AdminServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(initialFormData);

  const fetchServices = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllServices();

      setServices(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch services:", err);
      setError("Failed to load tourism services. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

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

  const handleEdit = (service) => {
    setFormData({
      name: service.name || "",
      category: service.category || "",
      state: service.state || "Bihar",
      district: service.district || "",
      address: service.address || "",
      contactNumber: service.contactNumber || "",
      description: service.description || "",
      verified: service.verified ?? false,
    });

    setEditingId(service.id);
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
      "Are you sure you want to delete this tourism service?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      setSuccess("");

      await deleteService(id);

      setSuccess("Tourism service deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      await fetchServices();
    } catch (err) {
      console.error("Failed to delete service:", err);

      setError(
        err.response?.data?.message ||
          "Failed to delete tourism service. Please try again."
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
      const serviceData = {
        ...formData,
      };

      if (editingId !== null) {
        await updateService(editingId, serviceData);
        setSuccess("Tourism service updated successfully!");
      } else {
        await createService(serviceData);
        setSuccess("Tourism service added successfully!");
      }

      resetForm();
      await fetchServices();
    } catch (err) {
      console.error("Failed to save service:", err);

      setError(
        err.response?.data?.message ||
          `Failed to ${
            editingId !== null ? "update" : "add"
          } tourism service. Please try again.`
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
            Manage Tourism Services
          </h2>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Add, edit and manage hotels, restaurants, transport and tour
            operators.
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
          {showForm ? "Cancel" : "+ Add Service"}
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

      {/* Service Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6"
        >
          <h3 className="mb-6 text-lg font-bold text-emerald-950 sm:text-xl">
            {editingId !== null
              ? "Edit Tourism Service"
              : "Add New Tourism Service"}
          </h3>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Service Name *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="e.g. Bodh Gaya Heritage Hotel"
              />
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category *
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-emerald-600"
              >
                <option value="">Select Category</option>
                <option value="HOTEL">Hotel</option>
                <option value="RESTAURANT">Restaurant</option>
                <option value="TRANSPORT">Transport</option>
                <option value="TOUR_OPERATOR">Tour Operator</option>
              </select>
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

            {/* Address */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Address
              </label>

              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows="2"
                maxLength="500"
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="Enter complete address..."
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
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="Write about this tourism service..."
              />
            </div>

            {/* Verification */}
            <div className="md:col-span-2">
              <label className="flex items-start gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  name="verified"
                  checked={formData.verified}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-700"
                />
                Mark this service as verified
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
                  ? "Update Service"
                  : "Save Service"}
            </button>
          </div>
        </form>
      )}

      {/* Services Table */}
      <div className="w-full min-w-0 overflow-x-auto rounded-xl bg-white shadow-sm">
        {loading ? (
          <div className="p-8 text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-700" />

            <p className="mt-3 text-sm text-gray-500">
              Loading tourism services...
            </p>
          </div>
        ) : error && services.length === 0 ? (
          <div className="p-8 text-center">
            <p className="font-medium text-red-600">
              Unable to load tourism services.
            </p>

            <button
              type="button"
              onClick={fetchServices}
              className="mt-4 rounded-lg bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-900"
            >
              Try Again
            </button>
          </div>
        ) : services.length === 0 ? (
          <div className="p-10 text-center">
            <div className="text-4xl">🏨</div>

            <h3 className="mt-3 text-lg font-semibold text-gray-800">
              No Tourism Services Available
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Start by adding your first tourism service.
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
              + Add Service
            </button>
          </div>
        ) : (
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">District</th>
                <th className="p-4">Verified</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {services.map((service) => (
                <tr key={service.id} className="border-t">
                  <td className="p-4">{service.id}</td>

                  <td className="p-4 font-medium">
                    {service.name}
                  </td>

                  <td className="p-4">
                    {service.category || "—"}
                  </td>

                  <td className="p-4">
                    {service.district || "—"}
                  </td>

                  <td className="p-4">
                    {service.verified ? (
                      <span className="whitespace-nowrap rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                        Verified
                      </span>
                    ) : (
                      <span className="whitespace-nowrap rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                        Pending
                      </span>
                    )}
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(service)}
                        disabled={deletingId !== null}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(service.id)}
                        disabled={deletingId !== null}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {deletingId === service.id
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

export default AdminServices;
