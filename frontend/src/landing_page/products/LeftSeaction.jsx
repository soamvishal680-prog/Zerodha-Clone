export default function  LeftSeaction({imageUrl, productName, productDescription, tryDemo, learnMore, googlePlay, appStore, showBorder, imageWidth}){
     {console.log("Border value:", showBorder)}
    return (
        <div className="container mt-5 pt-5"
        style={{borderTop: showBorder ? "1px solid #dee2e6" : "none"}}>

            <div className="row mt-5">
                <div className="col-md-6">
                    <img src={imageUrl} alt="" className="img-fluid" style={{width: imageWidth || "100%"}}/>
                </div>
                <div className="col-md-2"></div>
                <div className="col-md-4">
                    <h1 className="text-start fs-4">{productName}</h1>
                    <p className="text-start mb-4 text-muted" style={{fontSize:"18px"}}>{productDescription}</p>
                   <div className="text-start ">
                       {tryDemo && ( <a href={tryDemo} >{tryDemo}<i className="fa-solid fa-arrow-right arrow" ></i></a>)}
                   {learnMore && (  <a href={learnMore} style={{marginLeft:"70px"}}>{learnMore}<i className="fa-solid fa-arrow-right arrow"></i></a>)}
                   </div>
                  <div className="mt-4 float-start d-flex gap-3" > 
                   <a href={googlePlay}><img src="media/google-play-black-badge.svg" alt="" style={{width:"150px"}}/></a>
                     <a href={appStore}><img src= "media/appstore-black-badge.svg" alt=""style={{marginLeft:"30px", width:"150px"}} /></a>
                    </div>
                </div>
            </div>
            
        </div>
    )
}
