import React from "react";
import {Link} from "react-router-dom";


export default function NotFound(){
    return(
        <div className="openAccount mt-5 mb-5">
          <h2 className="mb-3" style={{fontWeight: "500"}}> 404 Not Found</h2>

          
         <p>We couldn’t find the page you were looking for. Visit <Link to="/">Zerodha’s home page</Link></p>
          
        </div>  
    )
}