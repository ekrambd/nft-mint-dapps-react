import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function EditUnit() {
  const { id } = useParams(); // unit id from URL
  const navigate = useNavigate();
  const baseURL = import.meta.env.VITE_API_BASE_URL;

  const [unit, setUnit] = useState({
    unit_name: "",
    status: "Active",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Fetch unit details
  const fetchUnit = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${baseURL}/api/v1/units/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });
      setUnit(res.data.unit || res.data.data); // adjust based on backend
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to fetch unit");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUnit();
  }, []);

  // Handle form field changes
  const handleChange = (e) => {
    setUnit({ ...unit, [e.target.name]: e.target.value });
  };

  // Update unit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.patch(`${baseURL}/api/v1/units/${id}`, unit, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success(res.data.message || "Unit updated successfully!");
      setTimeout(() => {
        navigate("/units");
      }, 1000);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 422) {
        setErrors(err.response.data.data || {});
      }
      toast.error(err.response?.data?.message || "Failed to update unit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wrapper">
      <Navbar />
      <Sidebar />

      <div className="content-wrapper p-4" style={{ minHeight: "100vh" }}>
        <ToastContainer position="top-right" autoClose={3000} />

        <div className="content-header">
          <div className="container-fluid">
            <h3 className="m-0">Edit Unit</h3>
          </div>
        </div>

        <section className="content mt-3">
          <div className="container-fluid">
            <div className="card card-success">
              <div className="card-header">
                <h3 className="card-title">Edit Unit</h3>
              </div>

              {loading ? (
                <div className="p-3 text-center">Loading...</div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="card-body">

                    {/* Unit Name */}
                    <div className="form-group">
                      <label htmlFor="unit_name">Unit Name</label>
                      <input
                        type="text"
                        id="unit_name"
                        name="unit_name"
                        className={`form-control ${errors.unit_name ? "is-invalid" : ""}`}
                        placeholder="Enter Unit Name"
                        value={unit.unit_name}
                        onChange={handleChange}
                        required
                      />
                      {errors.unit_name && (
                        <div className="invalid-feedback">{errors.unit_name[0]}</div>
                      )}
                    </div>

                    {/* Status */}
                    <div className="form-group">
                      <label htmlFor="status">Status</label>
                      <select
                        id="status"
                        name="status"
                        className={`form-control ${errors.status ? "is-invalid" : ""}`}
                        value={unit.status}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>Select Status</option>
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
                      className="btn btn-success btn-block"
                      disabled={loading}
                    >
                      {loading ? "Please Wait..." : "Save Changes"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
