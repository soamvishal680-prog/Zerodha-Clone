import React, { useState } from "react";

export default function Brokerage() {
  const [activeTab, setActiveTab] = useState("equity");

  return (
    <div className="container   pt-4" style={{marginTop:"50px"}}>
      
      {/* ================= 1. ऊपर के TABS ================= */}
      <div className="d-flex gap-4 border-bottom pb-2">
        <button
          className={` fs-4 border-0 pb-2 rounded-0 ${
            activeTab === "equity"
              ? "text-primary fw-semibold border-bottom border-primary border-3"
              : "text-muted"
          }`}
          onClick={() => setActiveTab("equity")}
        >
          Equity
        </button>

        <button
          className={` fs-4 border-0 pb-2 rounded-0 ${
            activeTab === "currency"
              ? "text-primary fw-semibold border-bottom border-primary border-3"
              : "text-muted"
          }`}
          onClick={() => setActiveTab("currency")}
        >
          Currency
        </button>

        <button
          className={` fs-4 border-0 pb-2 rounded-0 ${
            activeTab === "commodity"
              ? "text-primary fw-semibold border-bottom border-primary border-3"
              : "text-muted"
          }`}
          onClick={() => setActiveTab("commodity")}
        >
          Commodity
        </button>
         <button
          className={` fs-4 border-0 pb-2 rounded-0 ${
            activeTab === "US Equity"
              ? "text-primary fw-semibold border-bottom border-primary border-3"
              : "text-muted"
          }`}
          onClick={() => setActiveTab("US Equity")}
        >
           US Equity
        </button>
      </div>

     
      {activeTab === "equity" && (
        <div className="table-responsive mt-4">
          <table className="table table-border-top text-muted align-middle" style={{ fontSize: "14px" }}>
            <thead className="table-light">
              <tr>
                <th style={{ width: "16%" }}></th>
                <th style={{ width: "21%" }}>Equity delivery</th>
                <th style={{ width: "21%" }}>Equity intraday</th>
                <th style={{ width: "21%" }}>F&O - Futures</th>
                <th style={{ width: "21%" }}>F&O - Options</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fw-medium">Brokerage</td>
                <td>Zero Brokerage</td>
                <td>0.03% or Rs. 20/executed order whichever is lower</td>
                <td>0.03% or Rs. 20/executed order whichever is lower</td>
                <td>Flat Rs. 20 per executed order</td>
              </tr>
              <tr>
                <td className="fw-medium">STT/CTT</td>
                <td>0.1% on buy & sell</td>
                <td>0.025% on the sell side</td>
                <td>0.05% on the sell side</td>
                <td>
                  <ul className="mb-0 ps-3">
                    <li>0.15% of the intrinsic value on options that are bought and exercised</li>
                    <li>0.15% on sell side (on premium)</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="fw-medium">Transaction charges</td>
                <td>NSE: 0.00307%<br />BSE: 0.00375%</td>
                <td>NSE: 0.00307%<br />BSE: 0.00375%</td>
                <td>NSE: 0.00183%<br />BSE: 0</td>
                <td>NSE: 0.03553% (on premium)<br />BSE: 0.0325% (on premium)</td>
              </tr>
              <tr>
                <td className="fw-medium">GST</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
              </tr>
              <tr>
                <td className="fw-medium">SEBI charges</td>
                <td>₹10 / crore</td>
                <td>₹10 / crore</td>
                <td>₹10 / crore</td>
                <td>₹10 / crore</td>
              </tr>
              <tr>
                <td className="fw-medium">Stamp charges</td>
                <td>0.015% or ₹1500 / crore on buy side</td>
                <td>0.003% or ₹300 / crore on buy side</td>
                <td>0.002% or ₹200 / crore on buy side</td>
                <td>0.003% or ₹300 / crore on buy side</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "currency" && (
        <div className="table-responsive mt-4">
          <table className="table table-bordered text-muted align-middle" style={{ fontSize: "14px" }}>
            <thead className="table-light">
              <tr>
                <th style={{ width: "20%" }}></th>
                <th style={{ width: "40%" }}>Currency futures</th>
                <th style={{ width: "40%" }}>Currency options</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fw-medium">Brokerage</td>
                <td>0.03% or ₹ 20/executed order whichever is lower</td>
                <td>₹ 20/executed order</td>
              </tr>
              <tr>
                <td className="fw-medium">STT/CTT</td>
                <td>No STT</td>
                <td>No STT</td>
              </tr>
              <tr>
                <td className="fw-medium">Transaction charges</td>
                <td>NSE: 0.00035%<br />BSE: 0.00045%</td>
                <td>NSE: 0.0311%<br />BSE: 0.001%</td>
              </tr>
              <tr>
                <td className="fw-medium">GST</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
              </tr>
              <tr>
                <td className="fw-medium">SEBI charges</td>
                <td>₹10 / crore</td>
                <td>₹10 / crore</td>
              </tr>
              <tr>
                <td className="fw-medium">Stamp charges</td>
                <td>0.0001% or ₹10 / crore on buy side</td>
                <td>0.0001% or ₹10 / crore on buy side</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "commodity" && (
        <div className="table-responsive mt-4">
          <table className="table table-bordered text-muted align-middle" style={{ fontSize: "14px" }}>
            <thead className="table-light">
              <tr>
                <th style={{ width: "20%" }}></th>
                <th style={{ width: "40%" }}>Commodity futures</th>
                <th style={{ width: "40%" }}>Commodity options</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fw-medium">Brokerage</td>
                <td>0.03% or Rs. 20/executed order whichever is lower</td>
                <td>₹ 20/executed order</td>
              </tr>
              <tr>
                <td className="fw-medium">STT/CTT</td>
                <td>0.01% on sell side (Non-Agri)</td>
                <td>0.05% on sell side</td>
              </tr>
              <tr>
                <td className="fw-medium">Transaction charges</td>
                <td>MCX: 0.0021%<br />NSE: 0.0001%</td>
                <td>MCX: 0.0418%<br />NSE: 0.001%</td>
              </tr>
              <tr>
                <td className="fw-medium">GST</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                <td>18% on (brokerage + SEBI charges + transaction charges)</td>
              </tr>
              <tr>
                <td className="fw-medium">SEBI charges</td>
                <td>Agri: ₹1 / crore<br />Non-agri: ₹10 / crore</td>
                <td>₹10 / crore</td>
              </tr>
              <tr>
                <td className="fw-medium">Stamp charges</td>
                <td>0.002% or ₹200 / crore on buy side</td>
                <td>0.003% or ₹300 / crore on buy side</td>
              </tr>
            </tbody>
          </table>
        </div>
       
      )
      }
       {activeTab === "US Equity" && (
        <div className="table-responsive mt-4">
          <table className="table table-borderless border text-muted text-start" style={{ fontSize: "14px" }}>
             <tbody>
                <tr>
                    <td style={{width: "35%"}}>Brokerage</td>
                    <td>0.10% (Min $0.01, Max $10 on Buy/Sell)</td>
                </tr>
                <tr>
                    <td>Transaction charges</td>
                    <td>SEC Fees: 0.00206% on sell trade value
                        FINRA fee: $0.000195 per share (max $9.79) on sell quantity*
                        IFSCA Turnover Fee: 0.005% on trade value (Buy & Sell)</td>
                </tr>
                <tr>
                    <td>GST</td>
                    <td>18% on brokerage amount</td>
                     
                </tr>
             </tbody>
          </table>
          <p className="text-start text-muted" style={{fontSize:"14px"}}>*The FINRA Trading Activity Fee (TAF) is paused from 1st October to 31st December 2026.</p>
        </div>
      )}
      {/* ================= 3. CALCULATOR LINK ================= */}
      <div className="text-center mt-4 mb-5">
        <p className="fs-5">
          <a className="fs-5 mt-4 text-decoration-none" href="#calculator">
            Calculate your costs upfront
          </a>{" "}
          using our brokerage calculator
        </p>
      </div>

   

    </div>
  );
}