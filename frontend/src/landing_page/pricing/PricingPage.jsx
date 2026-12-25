import React from "react";
import Brokerage from "./Brokerage";
import Hero from "./Hero";
import AccountCharges from "./AccountCharges";
import AnualPricing from "./AnualPricing";
import ExplainPricing from "./ExplainPricing";

export default function PricingPage(){
    return (
        <div style={{paddingTop:"80px"}}>
           <Hero/>
           <Brokerage/>
           <AccountCharges/>
           <AnualPricing/>
           <ExplainPricing/>
        </div>
    )
}