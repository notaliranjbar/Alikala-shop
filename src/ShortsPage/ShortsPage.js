import React from "react";
import products from "../db.json";
import { useNavigate } from "react-router-dom";
import "./ShortsPage.css";
import ShortsPageHeader from "./ShortsPageHeader";
import ShortsPageFooter from "./ShortsPageFooter";

const ShortsPage = () => {
  const navigate = useNavigate();
  const shorts = products.shorts;

  const handleClick = (short) => {
    navigate(`/product/${encodeURIComponent(short.title)}`);
  };

  return (
    <>
    <div className="shorts-page">
        <ShortsPageHeader />
        <img src="/assets/bag.png" className="bag-icon" style={{top : "80px"}} onClick={()=> navigate("/bag")}></img>
        <div className="shorts-grid">
            {shorts.map((short, index) => (
            <div className="short-card" key={index} onClick={() => handleClick(short)}>
                <img src={short.imageUrl} alt={short.title} className="short-image" />
                <h2 className="short-name">{short.title}</h2>
                <p className="short-price">${short.price}</p>
            </div>
            ))}
        </div>
    </div>
    <ShortsPageFooter className="footer" />
    </>
    

  );
};

export default ShortsPage;
