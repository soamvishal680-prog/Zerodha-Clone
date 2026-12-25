export default function AccountCharges(){
    return (
        <div className="p-5 "> 
            <h2 className="text-start mb-3  ">Charges for account opening</h2>
           
        <div style={{  fontSize:"15px"}} className="border border-secondary-subtle">
            
            <table className="table table-borderd table-striped border-secondary-subtle" cellPadding="10"  cellSpacing="0" width="100%">
                <thead align="left">
                    <tr>
                        <th>Type of account</th>
                        <th>Charges</th>
                        </tr>
                </thead>
                <tbody align="left">
                    <tr>
                        <td>Individual account </td>
                        <td><span className="badge bg-success bg-success bg-opacity-75 text-white">Free</span></td>
                    </tr>
                     <tr>
                        <td>Minor account</td>
                        <td><span className="badge bg-success bg-success bg-opacity-75 text-white">Free</span></td>
                    </tr>
                     <tr>
                        <td>NRI account</td>
                        <td><span>&#8377; 500</span></td>
                    </tr>
                     <tr>
                        <td>HUF account </td>
                        <td><span className="badge bg-success bg-success bg-opacity-75 text-white">Free</span> (online) / ₹ 500 (offline)</td>
                    </tr>
                    <tr>
                        <td>Partnership, LLP, and Corporate accounts (offline only)</td>
                        <td><span >&#8377; 500</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
        </div>
    )

}