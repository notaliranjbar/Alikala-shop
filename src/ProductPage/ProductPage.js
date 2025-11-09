import React, { useState } from "react";
import { useParams } from "react-router-dom";
import products from "../db.json";
import "./ProductPage.css";
import ProductPageHeader from "./ProductPageHeader";
import { useUsers } from "../UserProvider";

const ProductPage = () => {
  const { title } = useParams();
  const { user, updateOwnedItems } = useUsers();
  const allProducts = [...products.shoes, ...products.shirts, ...products.shorts];
  const product = allProducts.find((p) => p.title === decodeURIComponent(title));

  const [selectedSize, setSelectedSize] = useState(null);
  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [messageType, setMessageType] = useState("success");
  const sizes = ["S", "M", "L", "XL", "XXL"];

  if (!product) return <p>Product not found.</p>;

  const handleAddToCart = () => {
    if (!user) {
      showPopup("Please log in first", "error");
      return;
    }

    if (!selectedSize) {
      showPopup("Please choose a size", "error");
      return;
    }

    const newOwnedItems = user.ownedItems ? [...user.ownedItems] : [];
    newOwnedItems.push({ title: product.title, size: selectedSize });
    updateOwnedItems(newOwnedItems);

    showPopup("Item added to the cart successfully", "success");
  };

  const showPopup = (text, type) => {
    setMessage(text);
    setMessageType(type);
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 2500);
  };

  return (
    <div className="product-page">
      <ProductPageHeader />

      <div className="product-display">
        <div className="product-left">
          <h1 className="product-title">{product.title}</h1>
          <img
            src={product.imageUrl}
            alt={product.title}
            className="product-image"
          />
          <p className="product-price">${product.price}</p>
        </div>

        <div className="product-right">
          <div className="sizes">
            {sizes.map((size) => (
              <div
                key={size}
                className={`size-box ${selectedSize === size ? "active" : ""}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </div>
            ))}
          </div>
          <button className="add-to-cart" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>

      {showMessage && (
        <div className={`popup-message ${messageType}`}>{message}</div>
      )}
    </div>
  );
};

export default ProductPage;
