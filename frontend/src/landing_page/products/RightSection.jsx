export default function RightSection({imageUrl, productName, productDescription, learnMore, imageWidth}){
    return (
        <div className="container   ">

            <div className="row  align-items-center ">
            
                <div className="col-md-4">
                    <h1 className="text-start fs-4">{productName}</h1>
                    <p className="text-start  text-muted" style={{fontSize:"18px"}}>{productDescription}</p>
                   <div className="text-start ">
                        
                   {learnMore && (  <a href={learnMore}   >{learnMore}<i className="fa-solid fa-arrow-right arrow "></i></a>)}
                   </div>
                
                </div>
                 <div className="col-md-1"></div>
                 <div className="col-md-7 text-center img-fluid">
                    <img src={imageUrl} alt="" className="img-fluid mt-5" style={{width: imageWidth || "100%"}} />
                </div>
            </div>
            
        </div>
    )
}