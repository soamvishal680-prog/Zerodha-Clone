import React, {useEffect} from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "./GeneralContext";

const Dashboard = () => {

   
  useEffect(() => {
    // 1. URL से ?token=... निकालें
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");

    if (urlToken) {
      // 2. Token को sessionStorage में सेव करें (एक टैब के लिए)
      sessionStorage.setItem("token", urlToken);
      // URL से ?token=... हटाकर साफ़ करें
      window.history.replaceState({}, document.title, "/");
    } else if (!sessionStorage.getItem("token")) {
      // 3. अगर न URL में token है और न sessionStorage में, तो वापस Login पेज पर भेज दें
      window.location.href = "https://zerodha-frontend-vjbd.onrender.com/login"; // अपना frontend port चेक करें
    }
  }, []);


  return (
    <div className="dashboard-container">
      <GeneralContextProvider>
        <WatchList />
      </GeneralContextProvider>
      <div className="content">
        <Routes>
          <Route exact path="/" element={<Summary />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
          <Route path="/apps" element={<Apps />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
