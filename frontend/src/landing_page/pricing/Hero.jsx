export default function PricingPage(){
    return (
        <div className="container  ">
            <div className="row p-5 mt-5">
          <h1 className="fs-2  mt-5" style={{letterSpacing:"1px"}}>Charges</h1>
          <p className="fs-5 text-muted" style={{marginTop:"-10px", marginBottom:"40px"}}>List of all charges and taxes</p>
          <div className="row  text-center p-5">
           <div className="col-md-4 p-4 ">
            <img src="media/pricingzero.svg" alt="" style={{marginTop:"-20px", width:"90%"}}   />
            <h2 className="fs-4 text-start mt-3 " >Free equity delivery</h2>
            <p  className="mt-4" style={{fontSize:"15px"}}>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
           </div>
          <div className="col-md-4"  >
            <img src="media/twozero-trades.svg" alt=""  style={{width:"90%"}}/>
            <h2  className="fs-5 text-nowrap " style={{paddigright:"-30px"}}  >Intraday and F&O trades</h2>
            <p className="mt-4" style={{fontSize:"15px"}}>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
          </div>
          <div className="col-md-4 " style={{ paddingLeft:"50px"}}>
            <img src="media/pricingzero.svg" alt="" style={{width:"90%"}} />
            <h2  className="fs-4 mt-4"   >Free direct MF</h2>
            <p className="text-start mt-4 " style={{fontSize:"15px"}}>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
          </div>
          </div>
          </div>
        </div>
    )
}