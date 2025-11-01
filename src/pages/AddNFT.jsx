import React, { useState, useRef } from "react";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  useAppKit,
  useAppKitProvider,
  useAppKitAccount,
  useDisconnect
} from "@reown/appkit/react";

import { ethers } from 'ethers';

export default function AddNFT() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
 
  const fileInputRef = useRef(null);
  const baseURL = import.meta.env.VITE_API_BASE_URL;

  const tokenAddress = import.meta.env.VITE_CONTRACT_ADDRESS;

  const { address, isConnected } = useAppKitAccount();

  const { walletProvider } = useAppKitProvider("eip155");


  const abi = [
    {
        "inputs": [
        { "internalType": "uint256", "name": "tokenId", "type": "uint256" },
        { "internalType": "string", "name": "title", "type": "string" },
        { "internalType": "string", "name": "description", "type": "string" },
        { "internalType": "string", "name": "imageURI", "type": "string" },
        { "internalType": "uint256", "name": "price", "type": "uint256" },
        { "internalType": "string", "name": "tokenURI", "type": "string" }
        ],
        "name": "addNFTMetadata",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
  ];


  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please log in to continue.");
      setLoading(false);
      return;
    }

    if (!title || !description || !price || !image) {
      toast.error("Please fill in all fields.");
      setLoading(false);
      return;
    }

    const payload = { title, description, price, image };

    try {
      const response = await fetch(`${baseURL}/api/v1/nfts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.status) {
        

        // ✅ Reset file input
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }

        const provider = new ethers.providers.Web3Provider(walletProvider);
        const signer = provider.getSigner();
        const contract = new ethers.Contract(tokenAddress, abi, signer);

        const res = data.data;

        const tx = await contract.addNFTMetadata(
          res.token_id,
          res.title,
          res.description,
          baseURL + "/" + res.image,
          ethers.utils.parseEther(res.price),
          baseURL + "/nft-blockchain-details/" + res.id,
          { gasLimit: 500000 }
        );

        toast.success(data.message || "NFT added successfully!");
        setTitle("");
        setDescription("");
        setPrice("");
        setImage(null);

        console.log(tx.hash);
        

      } else if (response.status === 422) {
        setErrors(data.data || {});
        toast.error(data.message || "Please fix the validation errors.");
      } else {
        toast.error(data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Network error. Please try again.");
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
            <h3 className="m-0">Add NFT</h3>
          </div>
        </div>

        <section className="content">
          <div className="container-fluid">
            <div className="card card-primary">
              <div className="card-header">
                <h3 className="card-title">New NFT</h3>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="card-body">
                  {/* Title */}
                  <div className="form-group">
                    <label htmlFor="title">NFT Title</label>
                    <input
                      type="text"
                      id="title"
                      className={`form-control ${errors.title ? "is-invalid" : ""}`}
                      placeholder="Enter NFT Title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                    {errors.title && (
                      <div className="invalid-feedback">{errors.title[0]}</div>
                    )}
                  </div>

                  {/* Description */}
                  <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                      id="description"
                      className={`form-control ${errors.description ? "is-invalid" : ""}`}
                      placeholder="Enter NFT Description"
                      rows="3"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    />
                    {errors.description && (
                      <div className="invalid-feedback">{errors.description[0]}</div>
                    )}
                  </div>

                  {/* Price */}
                  <div className="form-group">
                    <label htmlFor="price">Price</label>
                    <input
                      type="number"
                      id="price"
                      className={`form-control ${errors.price ? "is-invalid" : ""}`}
                      placeholder="Enter NFT Price"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                    />
                    {errors.price && (
                      <div className="invalid-feedback">{errors.price[0]}</div>
                    )}
                  </div>

                  {/* Image Upload */}
                  <div className="form-group">
                    <label htmlFor="image">NFT Image</label>
                    <input
                      type="file"
                      id="image"
                      ref={fileInputRef} // ✅ attach ref
                      className={`form-control ${errors.image ? "is-invalid" : ""}`}
                      accept="image/*"
                      onChange={handleImageChange}
                      required
                    />
                    {errors.image && (
                      <div className="invalid-feedback">{errors.image[0]}</div>
                    )}
                    {image && (
                      <div className="mt-3">
                        <img
                          src={image}
                          alt="NFT Preview"
                          style={{
                            width: "150px",
                            height: "150px",
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="card-footer">
                  <button
                    type="submit"
                    className="btn btn-primary btn-block"
                    disabled={loading}
                  >
                    {loading ? "Uploading..." : "Save NFT"}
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
