import React, { useState } from "react";
import NewGoalForm from "./NewGoalForm";
import "./Savings.css";

const Savings = () => {
  const [savingsGoals, setSavingsGoals] = useState([
    {
      id: 1,
      name: "Vacation Fund",
      image:
        "https://media.licdn.com/dms/image/v2/D5612AQEYBc_xFuGd4w/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1682088712211?e=2147483647&v=beta&t=SYB7MzYwes445mCe5UCGTl7hjTMRfWX_aiJTWKaumXE", // ✅ Place vac.webp inside public folder
      target: 2000,
      saved: 750,
      description: "vacation to Bali.",
    },
    {
      id: 2,
      name: "Emergency Fund",
      image:
        "https://www.investopedia.com/thmb/2JbrZuvkzmKYXQiAjCBC3pRozzo=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/fund.asp-FINAL-1-993839a2f1c543659e95225e69a022de.png",
      target: 5000,
      saved: 1200,
      description: "Building a safety net",
    },
    {
      id: 3,
      name: "New Car Fund",
      image:
        "https://imgcdn.zigwheels.my/medium/gallery/exterior/5/1614/ferrari-f8-tributo-21467.jpg",
      target: 25000,
      saved: 5500,
      description: "requires consistent savings.",
    },
    {
      id: 4,
      name: "Home Down Payment",
      image:
        "https://i.pinimg.com/736x/4c/15/3b/4c153b6ffe8e2be5fd41a2e1f95534fd.jpg",
      target: 100000,
      saved: 15000,
      description: "my first home.",
    },
  ]);

  const [activeGoalId, setActiveGoalId] = useState(null);

  const handleGoalClick = (id) => {
    setActiveGoalId(activeGoalId === id ? null : id);
  };

  const handleAddGoal = (newGoal) => {
    setSavingsGoals([...savingsGoals, newGoal]);
  };

  // ✅ Add money
  const handleAddMoney = (id, amount = 100) => {
    setSavingsGoals((prev) =>
      prev.map((goal) =>
        goal.id === id
          ? { ...goal, saved: Math.min(goal.saved + amount, goal.target) }
          : goal
      )
    );
  };

  // ✅ Update description (emotion)
  const handleUpdateDescription = (id) => {
    const newDesc = prompt("Enter your thoughts/emotion about this goal:");
    if (newDesc) {
      setSavingsGoals((prev) =>
        prev.map((goal) =>
          goal.id === id ? { ...goal, description: newDesc } : goal
        )
      );
    }
  };

  // ✅ Upload achievement photo (Cheese 📸) → save to localStorage for Memo
  const handleUploadPhoto = (e, id) => {
    const file = e.target.files[0];
    if (file) {
      const imgURL = URL.createObjectURL(file);

      // Save to Memo (localStorage)
      const stored = JSON.parse(localStorage.getItem("memories")) || [];
      stored.push(imgURL);
      localStorage.setItem("memories", JSON.stringify(stored));

      alert("🎉 Memory added to Memo!");
    }
  };

  return (
    <div className="savings-page">
      <div className="title-container">
        <h1>Savings Goals</h1>
        <p>Click on a goal to see details and progress</p>
      </div>
      <div className="goals-container">
        {savingsGoals.map((goal) => (
          <div
            key={goal.id}
            className={`card ${activeGoalId === goal.id ? "active" : ""}`}
            onClick={() => handleGoalClick(goal.id)}
          >
            <div className="image-wrapper">
              <img src={goal.image} alt={goal.name} />
            </div>
            <div className="card-details">
              <h3 className="goal-name">{goal.name}</h3>
              <p className="goal-description">{goal.description}</p>

              {/* Progress Bar */}
              <div className="progress-bar-container">
                <div
                  className="progress-bar"
                  style={{
                    width: `${Math.min(
                      100,
                      (goal.saved / goal.target) * 100
                    )}%`,
                  }}
                ></div>
              </div>
              <p className="goal-progress">
                ${goal.saved.toFixed(2)} of ${goal.target.toFixed(2)}
              </p>

              {/* ✅ Action buttons */}
              <div className="goal-actions">
                <button onClick={() => handleAddMoney(goal.id)}>
                  + Add Money
                </button>
                <button onClick={() => handleUpdateDescription(goal.id)}>
                  ✍️ Add Emotion
                </button>

                {goal.saved >= goal.target && (
                  <label className="upload-btn">
                    Cheese 📸
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleUploadPhoto(e, goal.id)}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* New Goal Form */}
      <NewGoalForm onAddGoal={handleAddGoal} />
    </div>
  );
};

export default Savings;
