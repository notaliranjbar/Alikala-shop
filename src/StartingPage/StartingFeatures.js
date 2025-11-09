import ShoeBar from "./ShoesBar";
const StartingFeatures = () => {
  return (
    <div className="features-container">
      <div className="video-container">
        <div className="media-box">
          <img src="/assets/jordan1.png" alt="jordan1"></img>
          <h1>AIR JORDAN 1</h1>
          <button className="shop-button">Shop Now</button>
        </div>

        <div className="media-box">
          <img src="/assets/tshirt.png" alt="tshirt" ></img>
          <h1>JUST DO IT SHIRT</h1>
          <button className="shop-button">Shop Now</button>
        </div>

        <div className="media-box">
          <img src="/assets/short.png" alt="short"></img>
          <h1>NIKE SHORTS</h1>
          <button className="shop-button">Shop Now</button>
        </div>

        <div className="media-box">
          <img src="/assets/kidstech.png" alt="kidstech" ></img>
          <h1>KIDS NIKE TECH</h1>
          <button className="shop-button">Shop Now</button>
        </div>

        <div className="video-section">
            <video src="/assets/commercialVideo.mp4" autoPlay loop muted playsInline/>
            <h1>JUST DO IT</h1>
        </div>
        <ShoeBar/>
      </div>
    </div>
  );
};

export default StartingFeatures;
