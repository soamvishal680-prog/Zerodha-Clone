import React from "react";
import { Link } from "react-router-dom";

 export default function Navbar(){
    return (
          
       
       <nav className="navbar navbar-expand-lg border-bottom" 
       style={{
           position: "fixed",
           top: 0,
           left: 0,
           width: "100%",
           zIndex: 1000
       }}>
               
  <div className="container-fluid ">
    
    <Link className="navbar-brand  " to="/">
      <img src="media/logo.svg" alt="logo" style={{ width: '23%', marginLeft: "-40px" }} />
    </Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
      
    
    <div className="collapse navbar-collapse justify-content-end" id="navbarNav" >
      
      <ul className="navbar-nav" style={{marginRight:"200px"}}>
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/signup">
            Signup
          </Link>
        </li>  &nbsp; &nbsp; &nbsp; 
        <li className="nav-item">
          <Link className="nav-link" to="/about">
            About
          </Link>
        </li>&nbsp; &nbsp; &nbsp; 
        <li className="nav-item">
          <Link className="nav-link" to="/products">
            Products
          </Link>
        </li>&nbsp; &nbsp; &nbsp;  
        <li className="nav-item">
          <Link className="nav-link "   to="/pricing">
            Pricing
          </Link>
        </li>&nbsp; &nbsp; &nbsp;  
        <li className="nav-item">
          <Link className="nav-link "   to="/support">
            Support
          </Link>
        </li>
        <div className="menu-Icon mt-2" style={{marginLeft:"25px"}}>
        <i className="fas fa-bars"></i>
      </div>
      </ul>
      
    </div>
  </div>
     
</nav>
      
    )
}
