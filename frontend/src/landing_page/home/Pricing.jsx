import React from "react";

 export default function Pricing(){
    return (
      <div className="container mt-5 mb-5">
      <div className="row v-align around mt-7">
        <div className="col-5 mt-5">
          <h1 className="mb-3 fs-4 text-start">Unbeatable pricing</h1>
          <p className="mb-3 text-start">We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
          <a href="" className="d-block text-start">See pricing &nbsp;<i className="fa-solid fa-arrow-right arrow"></i></a>
        </div>
        <div className=" align col-7 mt-5 d-flex justify-content-between align-Items-center">
          <div   style={{width:"33%"}} className=" d-flax align-Items-center">
            <img src="media\pricingzero.svg" alt="$0"   />
            <p 
            className=""
            style={{fontSize:"11px", marginLeft: "-11px", lineHeight: "1.3" }}>Free account <br /> opening</p>
          </div>
          <div  style={{width: "33%"}} className=" d-flax align-Items-center">
            <img src="media/pricingzeroo-eq.svg" alt="$0"
            />
            <p style={{fontSize:"11px", marginLeft: "-11px", lineHeight: "1.3"}}> Free equity delivery <br />and direct mutual funds</p>
          </div>
          <div style={{width: "30%"}} className=" d-flax align-Items-center">
            <img src="media/twozero-trades.svg" alt="$20"
            />
            <p style={{fontSize:"11px", marginLeft: "-11px", lineHeight: "1.3"}}> Intraday and <br /> F&O</p>
          </div>
        </div>

      </div>
       
      </div>
    )
}