import React, {useState , useEffect} from "react";
// import { holdings } from "../data";
import axios from "axios";
import { BorderColor, Dataset } from "@mui/icons-material";
import { VerticalGraph } from "./VerticalGraph";

const Holdings = () => {

  const [allHoldings, setallHoldings] = useState([])

  useEffect(() => {
     axios.get("https://zerodha-clone-oa16.onrender.com/allHoldings").then((res)=> {
      console.log(res.data)
      setallHoldings(res.data);
     })
  }, [])

  
// const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July']
const labels = allHoldings.map((subArray) => subArray["name"]);

const data = {
  labels,
  datasets: [
    {
      label: ' Stock Price',
      data: allHoldings.map((stock) => stock.price),
      backgroundColor : "rgba(255, 99, 132, 0.5)" ,
      BorderColor: "rgba(56, 126, 209, 1)",
      borderWidth: 1,
      maxBarThickness: 60,
      borderRadius: 6,
      } 
     
   ]
}

//   export const data = {
//   labels,
//   datasets: [
//     {
//       label: 'Dataset 1',
//       data: labels.map(() => faker.number.int({
//         min: 0,
//         max: 1000
//       })),
//       backgroundColor: 'rgba(255, 99, 132, 0.5)'
//     },
//     {
//       label: 'Dataset 2',
//       data: labels.map(() => faker.number.int({
//         min: 0,
//         max: 1000
//       })),
//       backgroundColor: 'rgba(53, 162, 235, 0.5)'
//     }
//   ]
// }



  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg. cost</th>
            <th>LTP</th>
            <th>Cur. val</th>
            <th>P&L</th>
            <th>Net chg.</th>
            <th>Day chg.</th>
          </tr>

          {allHoldings.map((stock, index) =>{
            const  curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg*stock.qty>=0.0;
            const ProfClass = isProfit ? "Profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "Profit";
            return(
               <tr key={index}  >
            <td> {stock.name}</td>
            <td> {stock.qty}</td>
            <td> {stock.avg.toFixed(2)}</td>
            <td> {stock.price.toFixed(2)}</td>
            <td>{curValue.toFixed(2)}</td>
            <td className={ProfClass}>{(curValue-stock.avg * stock.qty).toFixed(2)}</td>
            <td  className={ProfClass}>{stock.net}</td>
            <td  className={dayClass}> {stock.day}</td>
          </tr>
            )
          })}
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>
            29,875.<span>55</span>{" "}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            31,428.<span>95</span>{" "}
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5>1,553.40 (+5.20%)</h5>
          <p>P&L</p>
        </div>
      </div>
   <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
