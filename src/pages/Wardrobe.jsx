
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { dbPromise } from "../db";
import "../styles/Wardrobe.css";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/WardrobeSlice";

function Wardrobe() {

  const navigate = useNavigate();

  const dispatch = useDispatch();
  const wardrobeRedux = useSelector(state => state.wardrobe.items);

  const [item, setItem] = useState({   //stores form data
    name: "",
    category: "",
    image: null,
    occasion: ""
  });

  const [wardrobe, setWardrobe] = useState([]); //stores all items from database

  useEffect(() => {
    loadItems();  //fetch items from database
  }, []);

  const loadItems = async () => {
    const db = await dbPromise;   //connect to db
    const allItems = await db.getAll("items");   //get all items from store "items"
    setWardrobe(allItems);   //save them in state
  };

  const handleChange = (e) => {
    setItem({ ...item, [e.target.name]: e.target.value });  //updates the state and keeps old values
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setItem({ ...item, image: file });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();   //stops page reload

    if (!item.name || !item.category || !item.image || !item.occasion) {
      alert("Fill all fields 🤎");
      return;    //if any field is empty show alert
    }

    const db = await dbPromise;  //save item to db

  const newItem = {
    name: item.name,
    category: item.category,
    image: item.image,
    occasion: item.occasion,
    createdAt: Date.now(),
  };

await db.add("items", newItem);

dispatch(addItem(newItem));

    await loadItems();  //Reloads all wardrobe items after adding new one.

    setItem({
      name: "",
      category: "",
      image: null,
      occasion: ""
    });
  };

  // Group items by category
  const groupedItems = wardrobe.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="wardrobe-container">

      <h2>My Wardrobe 🤎</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Item Name"
          value={item.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Category (Tops, Jeans...)"
          value={item.category}
          onChange={handleChange}
        />

        <input
          type="text"
          name="occasion"
          placeholder="Occasion (Party, Office...)"
          value={item.occasion}
          onChange={handleChange}
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

        <button type="submit">Add</button>
      </form>

      {/* Category Folders */}
      <div className="categories-grid">
        {Object.keys(groupedItems).map((category) => (
          <div
            key={category}
            className="category-card"
            onClick={() => navigate(`/category/${category}`)}
            style={{ cursor: "pointer" }}
          >
            <h3>{category}</h3>
            <p>{groupedItems[category].length} items</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Wardrobe;