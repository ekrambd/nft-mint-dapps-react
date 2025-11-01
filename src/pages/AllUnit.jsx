import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import axios from "axios";
import ReactPaginate from "react-paginate";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../index.css";

export default function AllUnit() {
  const navigate = useNavigate();
  const baseURL = import.meta.env.VITE_API_BASE_URL;

  const [units, setUnits] = useState([]);
  const [search, setSearch] = useState("");
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  // Fetch units from API
  const fetchUnits = async (page = 1, searchText = "") => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      let url = `${baseURL}/api/v1/units?page=${page}`;
      if (searchText) {
        url += `&search=${encodeURIComponent(searchText)}`;
      }

      const res = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      const { data, last_page, current_page } = res.data;
      setUnits(data || []);
      setPageCount(last_page || 0);
      setCurrentPage(current_page || 1);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to fetch units");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUnits(1);
  }, []);

  // Pagination handler
  const handlePageClick = (data) => {
    const selectedPage = data.selected + 1;
    fetchUnits(selectedPage, search);
  };

  // Search handler
  const handleSearch = (e) => {
    e.preventDefault();
    fetchUnits(1, search);
  };

  // Delete handler
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this unit?")) return;

    try {
      const token = localStorage.getItem("token");
      const res = await axios.delete(`${baseURL}/api/v1/units/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(res.data.message || "Unit deleted successfully!");
      fetchUnits(currentPage, search);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to delete unit");
    }
  };

  // Navigate to edit page
  const handleEdit = (id) => {
    navigate(`/units/edit/${id}`);
  };

  // Toggle unit status
  const handleToggleStatus = async (unitId, currentStatus) => {
    const token = localStorage.getItem("token");
    const newStatus = currentStatus === "Active" ? "Inactive" : "Active";

    try {
      const res = await axios.post(
        `${baseURL}/api/v1/unit-status-update`,
        {
          unit_id: unitId,
          status: newStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      toast.success(res.data.message || `Unit status updated to ${newStatus}`);
      // Refresh list
      fetchUnits(currentPage, search);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div className="wrapper">
      <Navbar />
      <Sidebar />

      <div className="content-wrapper p-4">
        <ToastContainer position="top-right" autoClose={3000} />

        <div className="content-header d-flex justify-content-between align-items-center">
          <h3>All Units</h3>
          <form className="d-flex" onSubmit={handleSearch}>
            <input
              type="text"
              className="form-control me-2"
              placeholder="Search Unit"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="btn btn-primary">Search</button>
          </form>
        </div>

        <section className="content mt-3">
          <div className="container-fluid">
            <div className="card">
              <div className="card-body table-responsive">
                {loading ? (
                  <div className="text-center p-3">Loading...</div>
                ) : (
                  <table className="table table-striped table-bordered text-center">
                    <thead className="bg-primary text-light">
                      <tr>
                        <th>Unit Name</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {units.length === 0 ? (
                        <tr>
                          <td colSpan="3">No units found.</td>
                        </tr>
                      ) : (
                        units.map((unit) => (
                          <tr key={unit.id}>
                            <td>{unit.unit_name}</td>
                            <td>
                              <label className="toggle-switch">
                                <input
                                  type="checkbox"
                                  checked={unit.status === "Active"}
                                  onChange={() =>
                                    handleToggleStatus(unit.id, unit.status)
                                  }
                                />
                                <span className="slider"></span>
                              </label>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="btn btn-success mx-2"
                                onClick={() => handleEdit(unit.id)}
                              >
                                <i className="fa fa-edit"></i>
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => handleDelete(unit.id)}
                              >
                                <i className="fa fa-trash"></i>
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Pagination */}
              <div className="card-footer d-flex justify-content-center">
                <ReactPaginate
                  previousLabel={"← Prev"}
                  nextLabel={"Next →"}
                  breakLabel={"..."}
                  pageCount={pageCount}
                  marginPagesDisplayed={2}
                  pageRangeDisplayed={3}
                  onPageChange={handlePageClick}
                  containerClassName={"pagination"}
                  pageClassName={"page-item"}
                  pageLinkClassName={"page-link"}
                  previousClassName={"page-item"}
                  previousLinkClassName={"page-link"}
                  nextClassName={"page-item"}
                  nextLinkClassName={"page-link"}
                  breakClassName={"page-item"}
                  breakLinkClassName={"page-link"}
                  activeClassName={"active"}
                  forcePage={currentPage - 1}
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
