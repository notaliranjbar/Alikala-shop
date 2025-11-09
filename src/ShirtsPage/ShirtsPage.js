import React from "react";
import products from "../db.json";
import { useNavigate } from "react-router-dom";
import "./ShirtsPage.css";
import ShirtsPageHeader from "./ShirtsPageHeader";
import ShirtsPageFooter from "./ShirtsPageFooter";

const ShirtsPage = () => {
  const navigate = useNavigate();
  const shirts = products.shirts;

  const handleClick = (shirt) => {
    navigate(`/product/${encodeURIComponent(shirt.title)}`);
  };

  return (
    <div className="shirts-page">
      <ShirtsPageHeader/>
      <img src="/assets/bag.png" className="bag-icon" style={{top : "80px"}} onClick={()=> navigate("/bag")}></img>
      <div className="shirts-grid">
        {shirts.map((shirt, index) => (
          <div
            className="shirt-card"
            key={index}
            onClick={() => handleClick(shirt)}
          >
            <img
              src={shirt.imageUrl}
              alt={shirt.title}
              className="shirt-image"
            />
            <h2 className="shirt-name">{shirt.title}</h2>
            <p className="shirt-price">${shirt.price}</p>
          </div>
        ))}
      </div>
      <ShirtsPageFooter/>
    </div>
  );
};

export default ShirtsPage;
