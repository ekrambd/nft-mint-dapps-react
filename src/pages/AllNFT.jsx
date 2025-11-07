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
import {
  useAppKit,
  useAppKitProvider,
  useAppKitAccount,
  useDisconnect
} from "@reown/appkit/react";
import { ethers } from 'ethers';

export default function AllNFT() {
  const navigate = useNavigate();
  const baseURL = import.meta.env.VITE_API_BASE_URL;
  const tokenAddress = import.meta.env.VITE_CONTRACT_ADDRESS;
  const { walletProvider } = useAppKitProvider("eip155");
  const [nfts, setnfts] = useState([]);
  const [search, setSearch] = useState("");
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  // Fetch nfts from API
  const fetchNfts = async (page = 1, searchText = "") => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      let url = `${baseURL}/api/v1/nfts?page=${page}`;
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
      setnfts(data || []);
      setPageCount(last_page || 0);
      setCurrentPage(current_page || 1);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to fetch nfts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNfts(1);
  }, []);

  // Pagination handler
  const handlePageClick = (data) => {
    const selectedPage = data.selected + 1;
    fetchNfts(selectedPage, search);
  };

  // Search handler
  const handleSearch = (e) => {
    e.preventDefault();
    fetchNfts(1, search);
  };

  // Delete handler
  // Delete handler
const handleDelete = async (id,token_id) => {
  if (!window.confirm("Are you sure you want to delete this NFT?")) return;

  try {
        const token = localStorage.getItem("token");

        // ✅ Check wallet connection
        if (!walletProvider) {
        toast.error("Wallet not connected");
        return;
        }

        const provider = new ethers.providers.Web3Provider(walletProvider);
        const signer = provider.getSigner();
        const contract = new ethers.Contract(tokenAddress, [
        {
            inputs: [{ internalType: "uint256", name: "tokenId", type: "uint256" }],
            name: "deleteNFT",
            outputs: [],
            stateMutability: "nonpayable",
            type: "function",
        },
        ], signer);

        // ✅ Call blockchain first
        const tx = await contract.deleteNFT(token_id, { gasLimit: 500000 });
        toast.info("Deleting NFT on blockchain...");
        await tx.wait(); // wait for confirmation
        toast.success("NFT deleted on blockchain!");

        // ✅ Now delete from backend
        const res = await axios.delete(`${baseURL}/api/v1/nfts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
        });

        toast.success(res.data.message || "NFT deleted successfully from backend!");
        fetchNfts(currentPage, search); // refresh table

    } catch (err) {
        console.error(err);
        toast.error(err.message || "Failed to delete NFT");
    }
    };


  // Navigate to edit page
  const handleEdit = (id) => {
    navigate(`/admin/nfts/edit/${id}`);
  };

  return (
    <div className="wrapper">
      <Navbar />
      <Sidebar />

      <div className="content-wrapper p-4">
        <ToastContainer position="top-right" autoClose={3000} />

        <div className="content-header d-flex justify-content-between align-items-center">
          <h3>All NFTs</h3>
          <form className="d-flex" onSubmit={handleSearch}>
            <input
              type="text"
              className="form-control me-2"
              placeholder="Search NFT"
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
                        <th>Image</th>
                        <th>Title</th>
                        <th>Price</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {nfts.length === 0 ? (
                        <tr>
                          <td colSpan="3">No NFTs found.</td>
                        </tr>
                      ) : (
                        nfts.map((nft) => (
                          <tr key={nft.id}>
                            <td>
                              <img style={{ maxWidth: "150px", height: "150px", objectFit: "cover" }} src={`${baseURL}/${nft.image}`} className="img-fluid"/>   
                            </td>
                            <td>{nft.title}</td>
                            <td>{nft.price} POL</td>
                            <td>
                              <button
                                type="button"
                                className="btn btn-success mx-2 my-2"
                                onClick={() => handleEdit(nft.id)}
                              >
                                <i className="fa fa-edit"></i>
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger my-2"
                                onClick={() => handleDelete(nft.id,nft.token_id)}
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
