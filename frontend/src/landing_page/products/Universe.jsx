export default function(){
    return (
       <div className="container mt-5">

            <div className="row">
                <h1 className="fs-4 mt-5">The Zerodha Universe</h1>
                <p>Extend your trading and investment experience even further with our partner platforms</p>
            
                <div className="col-md-4 p-5">
                   <img src="media/zerodhaFundhouse.png" style={{width:"80%", marginBottom:"20px"}} alt="" />
                   <p className="text-muted " style={{fontSize:"13px"}}>Our asset management venture
                      that is creating simple and transparent index
                      funds to help you save for your goals.</p>
                </div>
                 <div className="col-md-4 p-5">
                    <img src="media/sensibullLogo.svg" alt="" style={{width:"90%", marginBottom:"25px"}}/>
                    <p className="text-muted" style={{fontSize:"12px"}}>Options trading platform that lets you
                      create strategies, analyze positions, and examine
                      data points like open interest, FII/DII, and more.</p>
                 </div>
                 <div className="col-md-4 p-4">
                     <img src= "media/tijori.svg"  style={{width:"50%", marginBottom:"10px", marginTop:"25px"}}  alt="" />
                     <p className="text-muted" style={{fontSize:"14px", }}>Investment research platform
                     that offers detailed insights on stocks,
                     sectors, supply chains, and more.
                     </p>
                </div>
                <div className="col-md-4 p-5">
                   <img src="media/streakLogo.png" style={{width:"80%", marginBottom:"20px"}} alt="" />
                   <p className="text-muted " style={{fontSize:"13px"}}>Systematic trading platform
                   that allows you to create and backtest
                   strategies without coding.
                   </p>
                </div>
                 <div className="col-md-4 p-5">
                    <img src="media/smallcaseLogo.png" alt="" style={{width:"90%", marginBottom:"25px"}}/>
                    <p className="text-muted" style={{fontSize:"12px"}}>Thematic investing platform
                    that helps you invest in diversified
                    baskets of stocks on ETFs.</p>
                 </div>
                 <div className="col-md-4 mt-4 p-4">
                     <img src= "media/dittoLogo.png"  style={{width:"40%", marginBottom:"20px"}}  alt="" />
                     <p className="text-muted" style={{fontSize:"14px", marginTop:"16px"}}>Personalized advice on life
                     and health insurance. No spam
                     and no mis-selling.
                     </p>

                   
                </div>
                  <button className=" btn-color btn btn-primary p-1 mt-5 fs-5 mb-4" style={{color:"white", width:"20%",padding:"1.2%", margin:"auto", marginTop:"5%"}}>Sign up for free</button>
            </div>
            
        </div>
    )
}