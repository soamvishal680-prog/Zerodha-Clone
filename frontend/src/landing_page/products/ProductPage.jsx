import Hero from "./Hero";
import LeftSeaction from "./LeftSeaction";
import RightSection from "./RightSection";
import Universe from "./Universe";

export default function ProductPage(){
    return (
        <div>
            <Hero/>
            <LeftSeaction 
             imageUrl="media/kite.png"
            productName="kite"
            productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
            learnMore="Learn More"
            googlePlay=""
            appStore=""
            showBorder={true}
            
            />

            <RightSection
                 imageUrl="media/console.png"
                 productName="Console"
                 productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
                 learnMore="Learn More"
                 imageWidth="115%"
            />

              <LeftSeaction 
            imageUrl="media/coin.png"
            productName="coin"
            productDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
            tryDemo="coin"
            learnMore=""
            googlePlay=""
            appStore=""
            showBorder={false}
            
            />

            <RightSection
                 imageUrl="media/kiteconnect.png"
                 productName="Kite Connect API"
                 productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
                 learnMore="Kite Connect"
                 imageWidth="115%"
            />

              <LeftSeaction 
            imageUrl="media/varsity-products.svg"
            productName="Varsity mobile"
            productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go.."
            tryDemo=""
            learnMore=""
            googlePlay=""
            appStore=""
            showBorder={false}
            imageWidth="65%"
            
            />

            <p className="mt-5 p-5 fs-5">Want to know more about our technology stack? Check out the <a href="">Zerodha.tech</a> blog.</p>

            <Universe/>
        </div>
    )
}