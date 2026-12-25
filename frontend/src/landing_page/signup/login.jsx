import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from 'axios';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleSubmit = async(e) => {
    e.preventDefault();
     try{
      const res = await axios.post("https://zerodha-clone-oa16.onrender.com/login", {
        email,
        password,
      });
      if(res.data.success || res.status === 200){
        const token = res.data.token || "logged in"
        window.location.href = `https://zerodha-dashboard-1e3d.onrender.com?token=${token}`
      }else{
        alert(res.data.message || "Login Failed!")
      }
     }catch(error){
      console.error("backend Error:", error.response?.data || error);
       
      alert(error.response?.data?.message || "Invalid email or password");
      setPassword("");
     }
  };

  return (
    <div className="container mt-5 mb-5 pt-5" style={{ maxWidth: "420px" }}>
      <h2 className="mb-2">Login to Kite</h2>
      <p className="text-muted mb-4">Login to your Zerodha account</p>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </form>

      <p className="mt-3 text-center">
        Create an account: &nbsp;
        <Link to="/signup">Sign up</Link>
      </p>
    </div>
  );
}