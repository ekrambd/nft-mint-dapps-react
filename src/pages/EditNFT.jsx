import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAppKitProvider, useAppKitAccount } from "@reown/appkit/react";
import { ethers } from "ethers";

export default function EditNFT() {
  const { id } = useParams(); // NFT ID from URL
  const navigate = useNavigate();
  const baseURL = import.meta.env.VITE_API_BASE_URL;
  const tokenAddress = import.meta.env.VITE_CONTRACT_ADDRESS;

  const { walletProvider } = useAppKitProvider("eip155");
  const { address, isConnected } = useAppKitAccount();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);

  const abi = [
    {
      "inputs": [
        { "internalType": "uint256", "name": "tokenId", "type": "uint256" },
        { "internalType": "string", "name": "newTitle", "type": "string" },
        { "internalType": "string", "name": "newDescription", "type": "string" },
        { "internalType": "string", "name": "newImageURI", "type": "string" },
        { "internalType": "uint256", "name": "newPrice", "type": "uint256" },
        { "internalType": "string", "name": "newTokenURI", "type": "string" }
      ],
      "name": "editNFT",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    }
  ];

  // Fetch NFT data from backend
  useEffect(() => {
    const fetchNFT = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await fetch(`${baseURL}/api/v1/nfts/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok && data.status) {
          const nft = data.data;
          setTitle(nft.title);
          setDescription(nft.description);
          setPrice(nft.price);
          setImage(baseURL + "/" + nft.image);
        } else {
          toast.error(data.message || "Failed to fetch NFT data");
        }
      } catch (err) {
        console.error(err);
        toast.error("Network error");
      }
    };

    fetchNFT();
  }, [id]);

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

    if (!title || !description || !price) {
        toast.error("Please fill all required fields");
        setLoading(false);
        return;
    }

  try {
    const token = localStorage.getItem("token");

    // ✅ Build payload conditionally
    const payload = {
      title,
      description,
      price,
    };
    if (image && image.startsWith("data:")) {
      // only include if user uploaded new image (data URI)
      payload.image = image;
    }

    const resAPI = await fetch(`${baseURL}/api/v1/nfts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const dataAPI = await resAPI.json();
    if (!resAPI.ok || !dataAPI.status) {
      toast.error(dataAPI.message || "Failed to update NFT");
      setLoading(false);
      return;
    }

    let res = dataAPI.data;

    // ✅ Blockchain update
    if (!walletProvider) throw new Error("Wallet not connected");
    const provider = new ethers.providers.Web3Provider(walletProvider);
    const signer = provider.getSigner();
    const contract = new ethers.Contract(tokenAddress, abi, signer);

    const tx = await contract.editNFT(
        res.token_id,
        res.title,
        res.description,
        baseURL + "/" + res.image,
        ethers.utils.parseEther(res.price),
        baseURL + "/nft-blockchain-details/" + res.id,
        { gasLimit: 500000 }
    );

    toast.success("NFT updated successfully!");
    console.log("TX HASH:", tx.hash);

    if (fileInputRef.current) fileInputRef.current.value = "";
    navigate("/admin/nfts");
  } catch (err) {
    console.error(err);
    toast.error("Something went wrong: " + err.message);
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
            <h3 className="m-0">Edit NFT</h3>
          </div>
        </div>

        <section className="content">
          <div className="container-fluid">
            <div className="card card-primary">
              <div className="card-header">
                <h3 className="card-title">NFT Details</h3>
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
                      ref={fileInputRef}
                      className={`form-control ${errors.image ? "is-invalid" : ""}`}
                      accept="image/*"
                      onChange={handleImageChange}
                    />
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
                    {loading ? "Updating..." : "Update NFT"}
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
