export default function AnualPricing(){
    return (
        <div className="p-5"> 
            <h2 className="text-start mb-3">Demat AMC (Annual Maintenance Charge)</h2>
             <div className=" text-start border-start border-primary border-4  py-2 mb-4" > <span className="bg-primary-subtle px-2 py-2">Free for first year*</span></div>
             <p style={{fontSize:"14px", marginTop:"15px"}}>From second year onwards, for BSDA accounts:</p>
        <div className="border border-secondary-subtle" style={{fontSize:"15px"}}>
            
            <table className="table table-borderd table-striped border-secondary-subtle" cellPadding="10"  cellSpacing="0" width="100%">
                <thead align="left">
                    <tr>
                        <th>Value of holdings</th>
                        <th>AMC</th>
                        </tr>
                </thead>
                <tbody align="left">
                    <tr>
                        <td>Up to ₹4 lakh</td>
                        <td><span className="badge bg-success bg-success bg-opacity-75 text-white">Free</span></td>
                    </tr>
                     <tr>
                        <td>₹4 lakh – ₹10 lakh</td>
                        <td>₹100 per year + 18% GST, charged quarterly</td>
                    </tr>
                     <tr>
                        <td>Above ₹10 lakh</td>
                        <td>₹300 per year + 18% GST, charged quarterly</td>
                    </tr>
                      
                </tbody>
            </table>
            
        </div>
            <p className="text-start text-muted" style={{fontSize:"14px", marginTop:"15px"}}>For a non-BSDA account, AMC is ₹300 per year + 18% GST, regardless of holdings value, charged quarterly.</p>
            <p className="text-start text-muted" style={{fontSize:"14px", marginTop:"15px"}}>To learn more about BSDA, <a href="">click here</a> click here. To learn more about AMC,<a href=""> click here</a>.</p>
            <p className="text-start text-muted" style={{fontSize:"14px", marginTop:"15px"}}>*Resident individual accounts only.</p>
        </div>
    )

}