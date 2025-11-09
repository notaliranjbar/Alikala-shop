import { useRef } from "react";
import products from "../db.json";
import { useNavigate } from "react-router-dom";

const ShoesBar = () => {
  const carouselRef = useRef(null);
  const navigate = useNavigate();

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: -carouselRef.current.clientWidth * 0.4,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: carouselRef.current.clientWidth * 0.4,
        behavior: "smooth",
      });
    }
  };
  const shoesImagesAndTitles = products.shoes.map((shoe) => ({
    imageUrl: shoe.imageUrl,
    title: shoe.title,
  }));
  const handleClick = (shoe) => {
    navigate(`/product/${encodeURIComponent(shoe.title)}`);
  };

  return (
    <div className="carousel-container">
      <div className="carousel-buttons">
        <img
          src="/assets/triangle.png"
          alt="Left"
          className="carousel-btn left"
          onClick={scrollLeft}
        />
        <img
          src="/assets/triangle.png"
          alt="Right"
          className="carousel-btn right"
          onClick={scrollRight}
          style={{ transform: "rotate(180deg)" }}
        />
      </div>

      <div className="carousel" ref={carouselRef}>
        {shoesImagesAndTitles.map((shoe, index) => (
          <div className="carousel-item" key={index} onClick={() => handleClick(shoe)}>
            <div className="image-wrapper">
              <img src={shoe.imageUrl} alt={shoe.title} />
              <button className="shoe-shop-button">BUY</button>
            </div>
            <h1
              style={{
                marginTop: "5px",
                color: "white",
                textShadow: "2px 2px 6px rgba(0,0,0,0.7)",
                textAlign: "center",
                width: "100%",
              }}
            >
              {shoe.title}
            </h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShoesBar;
