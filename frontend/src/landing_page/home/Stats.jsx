import React from "react";

 export default function Stats(){
    return (
      <div className="container mt-5">
        <div className="row">
        <div className="col-md-6 col-12">
          <h1 className="fs-3 mt-5 mb-5 text-start text-muted">Trust with confidence</h1>
          
            <h2 className="fs-5 mt-4  text-start text-muted">Customer-first always</h2>
            <p className="text-muted lh-lg mb-3">That's why 1.8+ crore customers trust Zerodha with ~ ₹9 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
           
            <div className="text-start">
              <h2 className="fs-5 mt-4 text-start text-muted">No spam or gimmicks</h2>
            <p className="text-muted lh-lg mb-3">No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.<a href="" >Our philosophies</a></p>     
            </div>
          
            <h2 className="fs-5 mt-4 text-start text-muted">The Zerodha universe</h2>
            <p className="text-muted lh-lg mb-3">Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
         
            <h2 className="fs-5 mt-4 text-start">Do better with money</h2>
            <p className="text-muted lh-lg mb-3">With initiatives like <a href="">Nudge</a> and <a href=" ">Kill Switch</a>, we don't just facilitate transactions, but actively help you do better with your money.</p>
             
        </div>
        <div className="col-md-6 col-12 mt-md-0 mt-4">
          <img src="media/ecosystem.png" alt="" style={{width:"100%"}} />
      
        <a href="">Explore our products<i className="fa-solid fa-arrow-right arrow"></i></a> &nbsp; &nbsp;
        <a href="" >Try Kite demo<i className="fa-solid fa-arrow-right arrow"></i></a>
        </div>
          </div>
          
      </div>
    )
}