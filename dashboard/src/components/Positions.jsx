import React, {useState, useEffect} from "react";
// import { positions } from "../data";
import axios from "axios";

const Positions = () => {
    const [allPositions, setallPositions] = useState([])
  
    useEffect(() => {
       axios.get("https://zerodha-clone-oa16.onrender.com/allPositions").then((res)=> {
        console.log(res.data)
        setallPositions(res.data);
       })
    }, [])
  return (
    <>
      <h3 className="title">Positions ({allPositions.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Product</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg.</th>
            <th>LTP</th>
            <th>P&L</th>
            <th>Chg.</th>
          </tr>

            {allPositions.map((stock, index) =>{
            const  curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg*stock.qty>=0.0;
            const ProfClass = isProfit ? "Profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "Profit";
            return(
               <tr key={index}  >
             <td> {stock.product}</td>
            <td> {stock.name}</td>
            <td> {stock.qty}</td>
            <td> {stock.avg?.toFixed(2)}</td>
            <td> {stock.price?.toFixed(2)}</td>
            
            <td className={ProfClass}>{(curValue-stock.avg * stock.qty).toFixed(2)}</td>
            
            <td  className={dayClass}> {stock.day}</td>
          </tr>
            )
          })}
        </table>
      </div>
    </>
  );
};

export default Positions;
