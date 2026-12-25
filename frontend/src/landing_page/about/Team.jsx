export default function Team() {
  return (
    <div>
<div className="container mt-3">
        <div className="row ">
            <h1 className="fs-4  text-muted ">People</h1>
        </div>
        <div className="row mt-4 ">
            <div className="col-6 mt-5 mb-5 text-center">
                 <img src="media/nithinKamath.jpg" alt="" style={{borderRadius:"100%", width:"60%"}}/>
                 <h4 style={{fontSize:"100%", marginTop:"5%" }}>Nithin Kamath</h4>
                 <h5 style={{fontSize:"90%", marginTop:"5%", fontWeight:"400" }}>
                    Founder, CEO
                 </h5>
            </div>  
            <div className="col-6 mt-5" style={{lineHeight:"1.8", fontSize:"90%"}}>
              <p className="text-muted mb-3 text-start"> Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

              <p className="text-muted mb-3 text-start"> He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

              <p className="text-muted mb-3 text-start">  Playing basketball is his zen.</p>

              <p className="text-muted mb-3 text-start">Connect on <a href="">Homepage</a>  / <a href="">TradingQnA</a> / <a href=""> Twitter </a></p>
        </div>
       </div>     
      </div>
    </div>
  );
}