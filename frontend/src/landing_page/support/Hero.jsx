export default function Hero(){
    return(
       
            <div className="container mt-5  herocolor">
                <div className="d-flex justify-content-between align-itens-center mb-4 herocolor">
            <h1 className="fs-2 text-start  herocolor">Support Portal</h1>
             <button className=" btn-color btn btn-primary  mt-5 mb-3 rounded-2 btn-sm" style={{color:"white",}}>My tickets</button>
           
</div>
<div className="position-relative mb-4">
    <i className="fa-solid fa-magnifying-glass text-muted position-absolute top-50  start-0 ms-3 translate-middle" style={{paddingLeft:"20px"}}></i>
 <input style={{paddingLeft:"50px"}} type="text" className="form-control py-3 text-muted" placeholder=" Eg: How do I open my account, How do i activate F&O...
            
" />
</div>
        </div>
        
    )
}