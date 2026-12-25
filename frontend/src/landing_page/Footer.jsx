import React from "react";
 
 export default function Footer(){
    return (
      <div >
        <footer> 
         <div className= "container mt-5 border-top" style={{
         position: "relative",
           bottom: 0,
           left: 0,
           width: "100%"
          
           }}>
          <div className="row mt-4">
            <div className="col-3 -">
              <img src="media/logo.svg" alt="" style={{width:"50%"}} className="float-start" />

              <p className="text-muted mt-4 text-start " style={{fontSize:"13px"}}>
                &copy; 2010 - 2026, Zerodha Broking Ltd. 
                <br />
                All rights reserved.
              </p>
              <div className="d-flex justify-content-start mt-3 gap-3 " >
                <span><a href="#"><i className="fa-brands fa-x-twitter"></i></a></span>
                <span className="social-media-logo"><a href="#"><i className="fa-brands fa-square-facebook "></i></a></span>
                <span className="social-media-logo"><a href="#" ><i className="fa-brands fa-instagram "></i></a></span>
                <span className="social-media-logo"><a href="#" ><i className="fa-brands fa-linkedin-in "></i></a></span>
                
              </div>
              <hr className="border-secondary opacity-17" />
              <div className="d-flex justify-content-start mt-3 gap-3" >
              <span><a href="#"><i className="fa-brands fa-youtube"></i></a></span>
              <span><a href="#"><i className="fa-brands fa-whatsapp"></i></a></span>
              <span className="social-media-logo"><a href="#"><i className="fa-brands fa-telegram >"></i></a></span>
              </div>
            
              <div className="d-flex mt-3 justify-content-start ">
                <span><a href="#"><img src="media/google-play-badge-light.svg" className="playstore-logo" alt="" style={{width: "90%"}} /></a></span>
                <span><a href="#"><img src="media/appstore-badge-light.svg" className="appstore-logo" alt="" style={{width: "90%"}} /></a></span>
              </div>
            </div>
            
            <div className="col-9 support-links">
              <div className="row ">
              <div className="col-3">
                <h5 className="text-start mb-3 f-h1">Account</h5>
                 <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start  ">Open demat account</a>
                  <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">NRI demat account</a>
                  <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">HUF demat account</a>
                  <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Minor demat account</a>
                  <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Commodity</a>
                  <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Dematerialisation</a>
                  <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Fund transfer</a>
                  <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">MTF</a>
              </div>
              <div className="col-3">
                <h5 className="text-start mb-3 f-h1">Support</h5>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Contact us</a>
                  <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Support portal</a>
                  <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">How to file a complaint?</a>
                  <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Status of your complaints</a>
                  <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Bulletin</a>
                  <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Circular</a>
                  <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Z-Connect blog</a>
                   <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Downloads</a>
              </div>
              <div className="col-3">
                <h5 className="text-start mb-3 f-h1">Company</h5>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">About</a>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Philosophy</a>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Press & media</a>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Careers</a>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Zerodha Cares (CSR)</a>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Zerodha.tech</a>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Open source</a>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Referral program</a>
              </div>
              <div className="col-3">
                <h5 className="text-start mb-3 f-h1">Quick links</h5>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Upcoming IPOs</a>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Brokerage charges</a>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Market holidays</a>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Economic calendar</a>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Calculators</a>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Markets</a>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Sectors</a>
                <a href="#" className="text-muted d-block text-decoration-none mb-3 text-start ">Gift Nifty</a>
              </div>
              </div>
            </div>
          </div>
          <div className="mt-5  text-start footer">
           <p> Zerodha Broking Limited: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Limited – SEBI Registration no.: IN-DP-431-2019, CIN: U65929KA2018PLC116815, Registered Address: #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF </p>
           <br />

<p> Procedure to file a complaint on SEBI SCORES/SMARTODR: Register on SCORES portal & SMARTODR. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of grievances </p>
 <br />

<p> Smart Online Dispute Resolution | Grievances Redressal Mechanism | Project Jagrook by SEBI
Investments in securities market are subject to market risks; read all the related documents carefully before investing. </p>
 <br />

<p> Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month. </p>
 <br />
<p>  India's largest broker based on networth as per NSE. NSE broker factsheet  </p>
 <br />
<p> "Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers/depository participants. Receive information of your transactions directly from Exchange/Depositories on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here. 
</p> <br />

<p> *Customers availing insurance advisory services offered by Ditto (Tacterial Consulting Private Limited | IRDAI Registered Corporate Agent (Composite) License No CA0738) will not have access to the exchange investor grievance redressal forum, SEBI SCORES/ODR, or arbitration mechanism for such products.</p>
 <br />
<p>  Fixed deposit products offered on this platform are third-party products (TPP) and are not Exchange traded products. These are offered through Blostem Fintech Private Limited. Zerodha Broking Limited (SEBI Registration No.: INZ000031633) is acting solely as a distributor for these products. Any disputes arising with respect to such distribution activity will not have access to SEBI SCORES/ODR, Exchange Investor Grievance Redressal Forum, or Arbitration mechanism. Fixed deposits are regulated by the Reserve Bank of India (RBI).</p>
</div>
<div className="footer-last gap-3 d-flex justify-content-center mt-3 mb-3  ">
  <span><a href="">NSE</a> </span>
  <span><a href="">BSE</a></span>
  <span><a href="">MCX</a></span>
  <span><a href="">MSEI</a></span>
  <span><a href="">Terms & conditions </a></span>
  <span><a href="">Policies & procedures</a></span>
  <span><a href="">Privacy policy </a></span>
  <span><a href="">Disclosure </a></span>
  <span><a href="">For investor's attention</a></span>
  <span><a href="">Investor charter </a></span>
  <span><a href="">Sitemap</a></span>
</div>
      </div>
      </footer>
        </div>
    )
}
