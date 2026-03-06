import React, { useEffect, useState } from "react";
import { dbPromise } from "../db";
import "../styles/Dashboard.css";

function Dashboard() {

  const [items, setItems] = useState([]);
  const [plans, setPlans] = useState([]);
  const [mostWorn, setMostWorn] = useState(null);
  const [leastWorn, setLeastWorn] = useState(null);
  const [todayPlan, setTodayPlan] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const db = await dbPromise;

    const wardrobeItems = await db.getAll("items");
    const plannedOutfits = await db.getAll("plans");

    setItems(wardrobeItems);
    setPlans(plannedOutfits);

    calculateStats(plannedOutfits);
    getTodayPlan(plannedOutfits);
  };

  /* =========================
     CALCULATE MOST / LEAST WORN ITEM
  ========================= */

  const calculateStats = (plansData) => {

    const countMap = {};

    plansData.forEach(plan => {
      plan.items.forEach(item => {
        countMap[item.name] = (countMap[item.name] || 0) + 1;
      });
    });

    const sorted = Object.entries(countMap).sort((a, b) => b[1] - a[1]);

    if (sorted.length === 0) {
      setMostWorn(null);
      setLeastWorn(null);
      return;
    }

    setMostWorn(sorted[0]);
    setLeastWorn(sorted[sorted.length - 1]);
  };

  /* =========================
     TODAY'S PLAN
  ========================= */

  const getTodayPlan = (plansData) => {
    const today = new Date().toISOString().split("T")[0];
    const plan = plansData.find(p => p.date === today);
    setTodayPlan(plan || null);
  };

  return (
    <div className="dashboard-container">

      <h1>📱 StyleVault Dashboard</h1>

      <div className="dashboard-grid">

        {/* Total Items */}
        <div className="dashboard-card">
          <h3>Total Items</h3>
          <p>{items.length}</p>
        </div>

        {/* Total Planned Days */}
        <div className="dashboard-card">
          <h3>Total Planned Days</h3>
          <p>{plans.length}</p>
        </div>

        {/* Most Worn */}
        <div className="dashboard-card">
          <h3>🔥 Most Worn Item</h3>
          <p>
            {mostWorn
              ? `${mostWorn[0]} (${mostWorn[1]} times)`
              : "No data"}
          </p>
        </div>

        {/* Least Worn */}
        <div className="dashboard-card">
          <h3>🧊 Least Worn Item</h3>
          <p>
            {leastWorn
              ? `${leastWorn[0]} (${leastWorn[1]} times)`
              : "No data"}
          </p>
        </div>

        {/* Today's Outfit */}
        <div className="dashboard-card full-width">
          <h3>📅 Today's Outfit</h3>

          {todayPlan ? (
            <div className="today-preview">
              {todayPlan.items.map(item => (
                <img
                  key={item.id}
                  src={URL.createObjectURL(item.image)}
                  alt={item.name}
                />
              ))}
            </div>
          ) : (
            <p>No outfit planned today</p>
          )}
        </div>

      </div>

    </div>
  );
}

export default Dashboard;