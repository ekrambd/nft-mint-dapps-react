
import { useEffect, useState } from 'react';
import {
  useAppKit,
  useAppKitProvider,
  useAppKitAccount,
  useDisconnect
} from "@reown/appkit/react";


import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

export default function Login() {
  const navigate = useNavigate();
  const [login, setLogin] = useState("");
  //const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  

  const baseURL = import.meta.env.VITE_API_BASE_URL;

  const { open } = useAppKit();
  const { walletProvider } = useAppKitProvider("eip155");
  const { address, isConnected } = useAppKitAccount();
  const { disconnect } = useDisconnect();


  const connectWallet = (e) => {
    e.preventDefault();
    open();
  };

  const disconnectWallet = (e) => {
    e.preventDefault();
    disconnect();
  };



  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        `${baseURL}/api/v1/admin/login`,
        {
          wallet_address: address,
        }
      );

      //return;

      if (response.data.status) {
        toast.success(response.data.message);
        localStorage.setItem("token", response.data.token);
        //disconnect();
        setTimeout(() => {
          navigate("/admin/dashboard");
        }, 1000);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="hold-transition login-page">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="login-box">
        <div className="login-logo">
          <b>Admin</b> Panel
        </div>

        <div className="card">
          <div className="card-body login-card-body">
            <p className="login-box-msg">Sign in to start your session</p>

            <form onSubmit={handleLogin}>
              <div className="input-group mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Wallet Address"
                  value={isConnected ? address : ""}
                  readOnly
                  required
                />

              </div>

              {!isConnected ? (
                <button
                  type="button"
                  onClick={connectWallet}
                  className="btn btn-primary btn-block font-weight-bold"
                >
                  CONNECT WALLET
                </button>
              ) : (
                <>
                <button type="submit" className="btn btn-success btn-block font-weight-bold" disabled={loading}>{loading ? "Please Wait..." : "Sign In"}</button>
                <button
                  type="button"
                  onClick={disconnectWallet}
                  className="btn btn-danger btn-block font-weight-bold"
                >
                  DISCONNECT WALLET
                </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
