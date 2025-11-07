import { Routes, Route } from "react-router-dom";
import AdminLayout from './components/Layout'
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddCategory from "./pages/AddCategory";
import AllCategory from "./pages/AllCategory";
import EditCategory from "./pages/EditCategory";
import AddUnit from "./pages/AddUnit";
import AllUnit from "./pages/AllUnit";
import EditUnit from "./pages/EditUnit";

import AddNFT from "./pages/AddNFT";
import AllNFT from "./pages/AllNFT";
import EditNFT from "./pages/EditNFT";

import ProtectedRoute from "./components/ProtectedRoute";
import { createAppKit } from "@reown/appkit/react";
import { Ethers5Adapter } from "@reown/appkit-adapter-ethers5";
import { polygon } from "@reown/appkit/networks";

// 1. Get projectId
const projectId = import.meta.env.VITE_PROJECT_ID;

const metadata = {
  name: "NFTX",
  description: "NFTX Mint",
  url: "http://localhost:5173",
  icons: ["http://localhost:5173"],
};

createAppKit({
  adapters: [new Ethers5Adapter()],
  metadata: metadata,
  networks: [polygon],
  projectId,
  features: {
    analytics: true,
  },
});

export default function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/admin/login" element={<Login />} />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />


      <Route
        path="/admin/nft/add"
        element={
          <ProtectedRoute>
            <AddNFT />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/nfts"
        element={
          <ProtectedRoute>
            <AllNFT />
          </ProtectedRoute>
        }
      />


      <Route
        path="/admin/nfts/edit/:id"
        element={
          <ProtectedRoute>
            <EditNFT />
          </ProtectedRoute>
        }
      />
     
    </Routes>
  );
}
