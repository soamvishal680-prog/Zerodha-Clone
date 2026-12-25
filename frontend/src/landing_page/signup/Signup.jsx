import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios"

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
   const [Error, setError] = useState("");

  const handleSubmit = async(e) => {
    e.preventDefault();
     setError("");

     try{
        const res = await axios.post("https://zerodha-clone-oa16.onrender.com/signup",{
            name,
            email,
            password,
        });
        window.location.href = `https://zerodha-dashboard-1e3d.onrender.com?token=${res.data.token}`;
     }catch(err){
         setError(err.response?.data?.message || "Signup failed"); 
     }
  };

  return (
    <div className="container mt-5 mb-5 text-start" style={{ maxWidth: "420px" }}>
      <h2 className="mb-2 mt-5">Open a Zerodha account</h2>
      <p className="text-muted mb-4">Modern platforms and apps, ₹0 investments</p>
      
      {Error && <div className="alert alert-danger">{Error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Full Name:</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email:</label>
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
          <label className="form-label  ">Password:</label>
          <input
            type="password"
            className="form-control"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Sign Up
        </button>
      </form>

      <p className="mt-3  ">
       Already have an account? <Link to="/login">Login account  </Link>
      </p>
    </div>
  );
}