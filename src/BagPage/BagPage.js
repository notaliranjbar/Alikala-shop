import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BagPage.css";
import BagPageHeader from "./BagPageHeader";
import BagPageFooter from "./BagPageFooter";
import { useUsers } from "../UserProvider";
import products from "../db.json";

const BagPage = () => {
  const navigate = useNavigate();
  const { user, updateOwnedItems } = useUsers();
  const [popupVisible, setPopupVisible] = useState(false);

  if (!user || !user.ownedItems || user.ownedItems.length === 0) {
    return (
      <div className="items-page">
        <BagPageHeader />
        <p style={{ textAlign: "center", marginTop: "300px", fontSize: "1.2rem" }}>
          Your bag is empty.
        </p>
        <BagPageFooter />
      </div>
    );
  }

  const items = user.ownedItems
    .map((owned) => {
      const allProducts = [...products.shoes, ...products.shirts, ...products.shorts];
      const product = allProducts.find((p) => p.title === owned.title);
      return product ? { ...product, size: owned.size } : null;
    })
    .filter(Boolean);

  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  const handleClick = (item) => {
    navigate(`/product/${encodeURIComponent(item.title)}`);
  };

  const handleRemove = (itemToRemove) => {
    const updatedOwned = user.ownedItems.filter(
      (owned) => !(owned.title === itemToRemove.title && owned.size === itemToRemove.size)
    );
    updateOwnedItems(updatedOwned);
    setPopupVisible(true);
    setTimeout(() => setPopupVisible(false), 2500);
  };

  return (
    <div className="items-page">
      <BagPageHeader />

      <div className="items-grid">
        {items.map((item, index) => (
          <div className="item-card" key={index}>
            <span className="remove-item" onClick={() => handleRemove(item)}>
              &times;
            </span>
            <div onClick={() => handleClick(item)}>
              <img src={item.imageUrl} alt={item.title} className="item-image" />
              <h2 className="item-name">{item.title}</h2>
              {item.size && <p className="item-size">Size: {item.size}</p>}
              <p className="item-price">${item.price}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="checkout-section">
        <h2 className="total-price">Total: ${totalPrice.toFixed(2)}</h2>
        <button className="pay-button">Pay</button>
      </div>

      <BagPageFooter />

      {popupVisible && (
        <div className="popup-message success">
          The item was removed successfully
        </div>
      )}
    </div>
  );
};

export default BagPage;
