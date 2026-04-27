import { useState } from "react";
import products from "../data/product";
import ProductCard from "../Components/ProductCard";
import "./Productlist.css";

const Productlist = () => {
  const CATEGORIES = [
    "All",
    "Clothing",
    "Kitchen",
    "Stationery",
    "Apparel",
    "Garden",
  ];

  // using react usestate

  //  now filter product
  const [activeCategory, setActiveCategory] = useState("All");

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("default");

  const filtered = products
    .filter(
      (products) =>
        activeCategory === "All" || products.category === activeCategory,
    )
    .filter(
      (products) =>
        products.name.toLowerCase().includes(search.toLowerCase()) ||
        products.description.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <main className="product-list">
      <div className="product-list__container">
        <div className="product-list__header">
          <h2 className="product-list_title">Shop Our Collection </h2>
          <p className="product-list_count">items </p>
        </div>

        <div className="product-list_toolbar">
          <input
            type="text"
            className="product-list_search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="product-list_categories">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                className={`product-list_category-btn
              
            ${
              activeCategory === category
                ? `product-list_category-btn-active`
                : ""
            }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <select
          className="product-list_sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated </option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="product-list_empty">
          <p className="product-list_empty-text">
            No product match your search.
          </p>
        </div>
      ) : (
        <div className="product-list_grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};

export default Productlist;
