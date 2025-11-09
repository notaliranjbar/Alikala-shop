import React from "react";
import products from "../db.json";
import { useNavigate } from "react-router-dom";
import "./ShoesPage.css";
import ShoesPageHeader from "./ShoesPageHeader";
import ShoesPageFooter from "./ShoesPageFooter";

const ShoesPage = () => {
  const navigate = useNavigate();
  const shoes = products.shoes;

  const handleClick = (shoe) => {
    navigate(`/product/${encodeURIComponent(shoe.title)}`);
  };

  return (
    <>
    <div className="shoes-page">
        <ShoesPageHeader />
        <img src="/assets/bag.png" className="bag-icon" style={{top : "80px"}} onClick={()=> navigate("/bag")}></img>
        <div className="shoes-grid">
            {shoes.map((shoe, index) => (
            <div className="shoe-card" key={index} onClick={() => handleClick(shoe)}>
                <img src={shoe.imageUrl} alt={shoe.title} className="shoe-image" />
                <h2 className="shoe-name">{shoe.title}</h2>
                <p className="shoe-price">${shoe.price}</p>
            </div>
            ))}
        </div>
    </div>
    <ShoesPageFooter className="footer" />
    </>
    

  );
};

export default ShoesPage;
