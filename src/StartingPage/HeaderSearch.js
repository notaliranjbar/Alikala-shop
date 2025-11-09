import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import products from "../db.json";

const HeaderSearch = () => {
  const allProducts = [...products.shoes, ...products.shirts, ...products.shorts];
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  const filtered =
    query.length > 0
      ? allProducts.filter((p) =>
          p.title.toLowerCase().includes(query.toLowerCase())
        )
      : [];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (product) => {
    setSearchOpen(false);
    setQuery(product.title); // optional: keep input filled
    navigate(`/product/${encodeURIComponent(product.title)}`);
  };

  return (
    <div className="header-search-bar" ref={wrapperRef}>
      <input
        type="text"
        value={query}
        onClick={() => setSearchOpen(true)}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
        className="search-input"
      />
      {searchOpen && query.length > 0 && (
        <div className="popup">
          <div className="results">
            {filtered.length > 0 ? (
              filtered.map((product) => (
                <div
                  key={product.title}
                  className="result-item"
                  onClick={() => handleSelect(product)}
                >
                  <img src={product.imageUrl} alt={product.title} />
                  <span>{product.title}</span>
                </div>
              ))
            ) : (
              <p className="no-results">No results found</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default HeaderSearch;