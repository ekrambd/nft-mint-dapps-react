import React from "react";
import "../front.css";
import bannerImg from "../assets/nft_banner.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

export default function Home() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark sticky-top">
      <div className="container">
        <a className="navbar-brand" href="#">NFTMint</a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav">
            <li className="nav-item">
              <a className="nav-link active" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Mint</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Marketplace</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Connect Wallet</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <section className="banner">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start mb-5 mb-md-0">
            <h1>Mint Your Exclusive NFT</h1>
            <p>
              Own a piece of digital art history. Mint, collect, and trade unique
              NFTs on the blockchain.
            </p>
            <button className="mint-btn mt-3">Mint Now</button>
          </div>
          <div className="col-md-6 text-center">
            <img
              src={bannerImg}
              alt="NFT Banner"
              className="banner-img"
            />
          </div>
        </div>
      </div>
    </section>

    <section className="py-5">
      <div className="container">
        <h2 className="text-center mb-4 text-light">Featured NFT</h2>
        <div className="row justify-content-center">

          <div className="col-md-4 col-sm-6">
            <div className="card nft-card">
              <div className="nft-inner-border">
                <img
                  src="http://127.0.0.1:8000/uploads/nfts/17620166851.png"
                  alt="NFT"
                />
                <h5 className="card-title text-light mt-3">Cyber Ape #001</h5>
                <p className="text-secondary mb-2">0.05 ETH</p>
                <button className="mint-btn">Buy Now</button>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-6">
            <div className="card nft-card">
              <div className="nft-inner-border">
                <img
                  src="http://127.0.0.1:8000/uploads/nfts/17620166851.png"
                  alt="NFT"
                />
                <h5 className="card-title text-light mt-3">Cyber Ape #001</h5>
                <p className="text-secondary mb-2">0.05 ETH</p>
                <button className="mint-btn">Buy Now</button>
              </div>
            </div>
          </div>


          <div className="col-md-4 col-sm-6">
            <div className="card nft-card">
              <div className="nft-inner-border">
                <img
                  src="http://127.0.0.1:8000/uploads/nfts/17620166851.png"
                  alt="NFT"
                />
                <h5 className="card-title text-light mt-3">Cyber Ape #001</h5>
                <p className="text-secondary mb-2">0.05 ETH</p>
                <button className="mint-btn">Buy Now</button>
              </div>
            </div>
          </div>


          
        </div>
      </div>
    </section>

    <footer>
      <div className="container">
        <p>
          © 2025 NFTMint. All rights reserved. | Designed by
          <a href="#">YourName</a>
        </p>
      </div>
    </footer>  
    </div>
  );
}
