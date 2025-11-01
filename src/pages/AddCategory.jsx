import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AddCategory() {
  const navigate = useNavigate();

  // Form state
  const [category_name, setCategoryName] = useState("");
  const [status, setStatus] = useState(""); // 👈 Start empty for "Select Status"

  // UI state
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const baseURL = import.meta.env.VITE_API_BASE_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("You must be logged in!");
      setLoading(false);
      return;
    }

    if (!status) {
      toast.error("Please select a status!");
      setLoading(false);
      return;
    }

    const payload = { category_name, status };

    try {
      const response = await fetch(`${baseURL}/api/v1/categories`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.status) {
        toast.success(data.message || "Category added successfully!");
        setCategoryName("");
        setStatus("");
      } else if (response.status === 422) {
        setErrors(data.data || {});
        toast.error(data.message || "Please fix the highlighted errors");
      } else {
        toast.error(data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Network error:", error);
      toast.error("Failed to connect to the server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wrapper">
      <ToastContainer position="top-right" autoClose={3000} />

      <Navbar />
      <Sidebar />

      <div className="content-wrapper p-4" style={{ minHeight: "100vh" }}>
        <div className="content-header">
          <div className="container-fluid">
            <h3 className="m-0">Add Category</h3>
          </div>
        </div>

        <section className="content">
          <div className="container-fluid">
            <div className="card card-primary">
              <div className="card-header">
                <h3 className="card-title">New Category</h3>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="card-body">
                  {/* Category Name */}
                  <div className="form-group">
                    <label htmlFor="category_name">Category Name</label>
                    <input
                      type="text"
                      id="category_name"
                      className={`form-control ${
                        errors.category_name ? "is-invalid" : ""
                      }`}
                      placeholder="Enter Category Name"
                      value={category_name}
                      onChange={(e) => setCategoryName(e.target.value)}
                      required
                    />
                    {errors.category_name && (
                      <div className="invalid-feedback">
                        {errors.category_name[0]}
                      </div>
                    )}
                  </div>

                  {/* Status */}
                  <div className="form-group">
                    <label htmlFor="status">Status</label>
                    <select
                      id="status"
                      className={`form-control ${
                        errors.status ? "is-invalid" : ""
                      }`}
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      required
                    >
                      <option value="" disabled>
                        Select Status
                      </option>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                    {errors.status && (
                      <div className="invalid-feedback">{errors.status[0]}</div>
                    )}
                  </div>
                </div>

                <div className="card-footer">
                  <button
                    type="submit"
                    className="btn btn-primary btn-block"
                    disabled={loading}
                  >
                    {loading ? "Adding Category..." : "Add Category"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
