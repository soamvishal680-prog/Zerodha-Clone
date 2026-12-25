import React from "react";

 export default function Education(){
    return (
      <div className="container mt-5">
       <div className="row mt-7">
        <div className="col-5 mt-5">
         <img src="media/education.svg" alt="" style={{ width: '100%' }} />
         
        </div>
        <div className="col-1"></div>
        <div className="col-6 mt-5">
           <h1 className="fs-4 text-start text-muted" style={{fontWeight: "500"}}>Free and open market education</h1>
           <p className="mb-3 text-start">Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
              <a href="" className="d-block text-start"> Varsity &nbsp;<i className="fa-solid fa-arrow-right arrow"></i></a>
                  <br />
            <p className="mb-3 text-start">TradingQ&A, the most active trading and investment community in India for all your market related queries.</p> 
              <a href="" className="d-block text-start"> TradingQ&A  &nbsp;<i className="fa-solid fa-arrow-right arrow"></i></a>
         
        </div>
       </div>
      </div>
    )
}
