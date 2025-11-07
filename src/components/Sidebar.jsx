import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";


export default function Sidebar() {
  const [nftOpen, setnftOpen] = useState(false);
  //const [unitOpen, setunitOpen] = useState(false);
  

  return (
    <aside className="main-sidebar sidebar-dark-primary elevation-4">
      {/* Brand Logo */}
      <a href="#" className="brand-link">
        <span className="brand-text font-weight-light">AdminLTE React</span>
      </a>

      <div className="sidebar">
        <nav className="mt-2">
          <ul className="nav nav-pills nav-sidebar flex-column" role="menu">
            {/* Dashboard */}
            <li className="nav-item">
              <NavLink
                to="/admin/dashboard"
                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              >
                <i className="nav-icon fas fa-tachometer-alt"></i>
                <p>Dashboard</p>
              </NavLink>
            </li>

            {/* NFT Dropdown */}
            <li className={`nav-item ${nftOpen ? "menu-open" : ""}`}>
              <a
                href="#"
                className="nav-link"
                onClick={() => setnftOpen(!nftOpen)}
              >
                <i className="nav-icon fas fa-list"></i>
                <p>
                  NFT
                  <i className="right fas fa-angle-left"></i>
                </p>
              </a>

              <ul
                className="nav nav-treeview"
                style={{ display: nftOpen ? "block" : "none" }}
              >
                <li className="nav-item">
                  <Link to="/admin/nft/add" className="nav-link">
                    <i className="far fa-circle nav-icon"></i>
                    <p>Add NFT</p>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/admin/nfts" className="nav-link">
                    <i className="far fa-circle nav-icon"></i>
                    <p>All NFT</p>
                  </Link>
                </li>
              </ul>
            </li>
            {/* End NFT Dropdown */}
          


          </ul>
        </nav>
      </div>
    </aside>
  );
}
