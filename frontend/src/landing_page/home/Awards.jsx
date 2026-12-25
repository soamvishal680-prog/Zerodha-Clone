import React from "react";

 export default function Awards(){
    return (
      <div className="container">
         <div className="row mt-5 ">
          <div className="col-6 p-5">
            <img src="media/largestBroker.svg" alt="Award Image" />
          </div>
       <div className="col-6 mt-5 ">
             <h1 className="fs-1 " style={{fontWeight: "450"}}>Largest stock broker in India</h1>
             <p className="mb-5">2+ million Zerodha clients contributes to over 15% of all retail order volumes in india daily by trading and investing in:</p>
             <div className="row mt-4">
              <div className="col-6">
                <ul>
              <li>
                <p>Futures and Options</p>
              </li>
              <li>
                <p>Commodity derivatives</p>
              </li>
              <li>
                <p> Currency derivatives</p>
              </li>
             </ul>
              </div>
              <div className="col-6"><ul>
              <li>
                <p>Stocks & IPOs</p>
              </li>
              <li>
                <p>Direct mutual funds</p>
              </li>
              <li>
                <p>Bonds and Gov. Securities</p>
              </li>
             </ul>
           
             </div>
             </div>
               <img src="media/pressLogos.png" alt="Logos" style={{width:"90%"}} />
       </div>
         
      </div>
      </div>
    )
}
