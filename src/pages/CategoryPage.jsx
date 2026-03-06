


import React, { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { dbPromise } from "../db";
import "../styles/CategoryPage.css";

function CategoryPage() {

  const { category } = useParams();
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadCategoryItems();
  }, [category]);

  const loadCategoryItems = async () => {
    const db = await dbPromise;
    const allItems = await db.getAll("items");

    const filtered = allItems.filter(
      (item) => item.category === category
    );

    setItems(filtered);
  };

  const deleteItem = async (id) => {
    const confirmDelete = window.confirm("Delete this item?");
    if (!confirmDelete) return;

    const db = await dbPromise;
    await db.delete("items", id);

    loadCategoryItems();
  };

  // 🔎 Search filter
  const filteredItems = useMemo(() => {
    return items.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.occasion.toLowerCase().includes(search.toLowerCase())
    );
  }, [items, search]);

  return (
    <div className="category-container">

      {/* HEADER */}
      <div className="category-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ⬅ Back
        </button>

        <h2>{category} Collection 🤎</h2>
        <p>{filteredItems.length} items available</p>
      </div>

      {/* CONTROLS */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search by name or occasion..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* GRID */}
      <div className="wardrobe-grid">
        {filteredItems.length === 0 ? (
          <p style={{ color: "#7C6B5D" }}>No outfits found 🥺</p>
        ) : (
          filteredItems.map((item) => (
            <div key={item.id} className="dress-wrapper">

              <button
                className="delete-dress-btn"
                onClick={() => deleteItem(item.id)}
              >
                ✕
              </button>

              <img
                src={URL.createObjectURL(item.image)}
                alt={item.name}
                className="outfit-image"
              />

              <div style={{ marginTop: "10px", textAlign: "center" }}>
                <h4 style={{ color: "var(--caramel)" }}>
                  {item.name}
                </h4>
                <span style={{ color: "#7C6B5D", fontSize: "13px" }}>
                  {item.occasion}
                </span>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default CategoryPage;