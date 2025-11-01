import { Routes, Route } from "react-router-dom";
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
      <Route path="/" element={<Login />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />


      <Route
        path="/nft/add"
        element={
          <ProtectedRoute>
            <AddNFT />
          </ProtectedRoute>
        }
      />

      <Route
        path="/nfts"
        element={
          <ProtectedRoute>
            <AllNFT />
          </ProtectedRoute>
        }
      />


      <Route
        path="/nfts/edit/:id"
        element={
          <ProtectedRoute>
            <EditNFT />
          </ProtectedRoute>
        }
      />
     
     {/* category routes start */}
      <Route
        path="/category/add"
        element={
          <ProtectedRoute>
            <AddCategory />
          </ProtectedRoute>
        }
      />

      <Route
        path="/categories"
        element={
          <ProtectedRoute>
            <AllCategory />
          </ProtectedRoute>
        }
      />



      <Route
        path="/categories/edit/:id"
        element={
          <ProtectedRoute>
            <EditCategory />
          </ProtectedRoute>
        }
      />

    {/* category routes end */}

    {/* unit routes start */}
    
      <Route
        path="/unit/add"
        element={
          <ProtectedRoute>
            <AddUnit />
          </ProtectedRoute>
        }
      />

      <Route
        path="/units"
        element={
          <ProtectedRoute>
            <AllUnit />
          </ProtectedRoute>
        }
      />



      <Route
        path="/units/edit/:id"
        element={
          <ProtectedRoute>
            <EditUnit />
          </ProtectedRoute>
        }
      />
    {/* unit routes end */}
    </Routes>
  );
}
