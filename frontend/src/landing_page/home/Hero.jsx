import React from "react";
import {Link} from "react-router-dom"

 export default function Hero(){
    return (
      <div className="container p-5">
        <div className="row">
         <img src='/media/homeHero.png' alt="Hero Image" className="mb-5 mt-5  d-block ms-auto" 
         style={{
          width:"90%",
          display:"block",
           marginRight:"37px"        
          

          }}/>
         <h3 className="mt-4 f-h1" >Invest in everything </h3>
         <p className="fs-5" >Online platform to invest in stocks, IPOs, derivatives, mutual funds, ETFs, bonds, and more.</p>
         <Link to="/signup" className=" btn-color btn btn-primary p-1 mt-5 fs-5" style={{color:"white", width:"200px",padding:"1.2%", margin:" 0 auto", marginTop:"5%", position:"relative", zIndex:10,}}>Sign up for free</Link>
        </div>
       
      </div>
    )
}
