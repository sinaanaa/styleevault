import React, { useState, useEffect } from "react";
import { dbPromise } from "../db";
import "../styles/Planner.css";

function Planner() {

  const [date, setDate] = useState("");
  const [wardrobe, setWardrobe] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [plans, setPlans] = useState([]);
  const [suggestedItems, setSuggestedItems] = useState("");
  const [previewOutfit, setPreviewOutfit] = useState(null);
  const [editingPlan, setEditingPlan] = useState(null);

  /* ========================= LOAD DATA ========================= */

  useEffect(() => {
    loadWardrobe();
    loadPlans();
  }, []);

  const loadWardrobe = async () => {
    const db = await dbPromise;
    const items = await db.getAll("items");
    setWardrobe(items);
  };

  const loadPlans = async () => {
    const db = await dbPromise;
    const allPlans = await db.getAll("plans");
    setPlans(allPlans);
  };

  /* ========================= SELECT ITEMS ========================= */

  const toggleSelectItem = (item) => {
    if (selectedItems.some(i => i.id === item.id)) {
      setSelectedItems(selectedItems.filter(i => i.id !== item.id));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const removeItem = (id) => {
    setSelectedItems(prev => prev.filter(item => item.id !== id));
  };

  /* ========================= DRAG & DROP ========================= */

  const handleDragStart = (e, item) => {
    e.dataTransfer.setData("itemId", item.id);
  };

  const allowDrop = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();

    const itemId = Number(e.dataTransfer.getData("itemId"));
    const droppedItem = wardrobe.find(item => item.id === itemId);

    if (droppedItem && !selectedItems.some(i => i.id === droppedItem.id)) {
      setSelectedItems(prev => [...prev, droppedItem]);
    }
  };

  /* ========================= WEATHER API ========================= */

const generateWeatherOutfit = async () => {

  if (suggestedItems) {
    setSuggestedItems(""); // hide message if already visible
    return;
  }

  try {

    const API_KEY = "b19f30756fab316f55e0b0c46b2599d5";
    const city = "Kochi";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    const weatherType = data.weather[0].main;
    const temp = data.main.temp;

    let message = "";

    if (weatherType === "Rain") {
      message = `🌧 ${temp}°C - Rainy weather: Waterproof fabric is recommended.`;
    }
    else if (temp > 30) {
      message = `☀️ ${temp}°C - Hot weather: Cotton or Linen fabrics are recommended.`;
    }
    else if (temp < 20) {
      message = `❄️ ${temp}°C - Cold weather: Wool fabric is recommended.`;
    }
    else {
      message = `🌤 ${temp}°C - Mild weather: Cotton fabric is comfortable.`;
    }

    setSuggestedItems(message);

  } catch (error) {
    console.log("Weather error:", error);
  }
};

  /* ========================= SAVE / EDIT PLAN ========================= */

  const handleSavePlan = async () => {

    if (!date || selectedItems.length === 0) {
      alert("Select date and outfit 🤎");
      return;
    }

    const db = await dbPromise;

    if (editingPlan) {
      await db.put("plans", {
        ...editingPlan,
        date,
        items: selectedItems,
        updatedAt: Date.now()
      });
      setEditingPlan(null);
    }
    else {
      await db.add("plans", {
        date,
        items: selectedItems,
        createdAt: Date.now()
      });
    }

    await loadPlans();
    setSelectedItems([]);
    setDate("");
  };

  const deletePlan = async (planId) => {
    const db = await dbPromise;
    await db.delete("plans", planId);
    await loadPlans();
  };

  /* ========================= UI ========================= */

  return (

    <div className="planner-dashboard">

      <div className="planner-container">

        <div className="planner-header">
          <h2>Outfit Planner 📅</h2>
          <p>Plan your looks like a stylist ✨</p>
        </div>

        <div className="planner-card-box">

          <div className="planner-top">

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <button
              className="save-btn"
              onClick={handleSavePlan}
            >
              {editingPlan ? "Update Outfit ✨" : "Save Outfit"}
            </button>

          </div>

          <div
            className="drop-zone"
            onDrop={handleDrop}
            onDragOver={allowDrop}
          >
            Drag items here to build outfit ✨
          </div>

          {/* Selected Items */}
          {selectedItems.length > 0 && (

            <div className="selected-preview">

              {selectedItems.map(item => (

                <div
                  key={item.id}
                  className="selected-item"
                >

                  <img
                    src={URL.createObjectURL(item.image)}
                    alt={item.name}
                  />

                  <button
                    onClick={() => removeItem(item.id)}
                  >
                    X
                  </button>

                </div>

              ))}

            </div>

          )}

          <button
            className="weather-btn"
            onClick={generateWeatherOutfit}
          >
          {suggestedItems ? "Hide Weather Suggestion" : "🌤 Generate Weather Outfit"}
          </button>

          {suggestedItems && (

            <div className="weather-suggestion">

              <h4>Weather Recommendation</h4>

              <p>{suggestedItems}</p>

            </div>

          )}

        </div>

        {/* Wardrobe */}
        <div className="section-box">

          <h3>Your Wardrobe</h3>

          <div className="planner-grid">

            {wardrobe.map(item => (

              <div
                key={item.id}
                className={`planner-item ${
                  selectedItems.some(i => i.id === item.id) ? "selected" : ""
                }`}
                draggable
                onDragStart={(e) => handleDragStart(e, item)}
                onClick={() => toggleSelectItem(item)}
              >

                <img
                  src={URL.createObjectURL(item.image)}
                  alt={item.name}
                />

                <p>{item.name}</p>

              </div>

            ))}

          </div>

        </div>

        {/* Planned Outfits */}
        <div className="section-box">

          <h3>Planned Outfits</h3>

          {plans.map(plan => (

            <div
              key={plan.id}
              className="timeline-box"
            >

              <div className="timeline-date">
                {plan.date}
              </div>

              <div
                className="timeline-outfit"
                onClick={() => setPreviewOutfit(plan)}
              >

                {plan.items.map(item => (

                  <img
                    key={item.id}
                    src={URL.createObjectURL(item.image)}
                    alt={item.name}
                  />

                ))}

              </div>

            </div>

          ))}

        </div>

        {/* Preview Modal */}
        {previewOutfit && (

          <div
            className="modal-overlay"
            onClick={() => setPreviewOutfit(null)}
          >

            <div
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >

              <h3>Outfit Preview</h3>

              <p>{previewOutfit.date}</p>

              <div className="modal-grid">

                {previewOutfit.items.map(item => (

                  <div key={item.id}>

                    <img
                      src={URL.createObjectURL(item.image)}
                      alt={item.name}
                    />

                  </div>

                ))}

              </div>

              <div className="modal-actions">

                <button
                  onClick={() => {

                    setEditingPlan(previewOutfit);
                    setSelectedItems(previewOutfit.items);
                    setDate(previewOutfit.date);
                    setPreviewOutfit(null);

                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => {

                    deletePlan(previewOutfit.id);
                    setPreviewOutfit(null);

                  }}
                >
                  Delete
                </button>

                <button
                  onClick={() => setPreviewOutfit(null)}
                >
                  Close
                </button>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}

export default Planner;


