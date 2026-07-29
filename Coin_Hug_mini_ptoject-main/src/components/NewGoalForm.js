import React, { useState } from "react";
import "./NewGoalForm.css";

const NewGoalForm = ({ onAddGoal }) => {
  const [goal, setGoal] = useState({ name: "", target: "", saved: "" });

  const handleChange = (e) => {
    setGoal({ ...goal, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (goal.name && goal.target && goal.saved) {
      onAddGoal({
        id: Date.now(), // Unique ID
        name: goal.name,
        target: parseFloat(goal.target),
        saved: parseFloat(goal.saved),
        image: "https://via.placeholder.com/250x350.png?text=New+Goal", // Placeholder image
      });
      setGoal({ name: "", target: "", saved: "" }); // Reset form
    }
  };

  return (
    <div className="new-goal-form-container">
      <div className="new-goal-card">
        <h2>Add a New Savings Goal</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Goal Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={goal.name}
              onChange={handleChange}
              placeholder="e.g., Vacation Fund"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="target">Target Amount ($)</label>
            <input
              type="number"
              id="target"
              name="target"
              value={goal.target}
              onChange={handleChange}
              placeholder="e.g., 2000"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="saved">Amount Saved ($)</label>
            <input
              type="number"
              id="saved"
              name="saved"
              value={goal.saved}
              onChange={handleChange}
              placeholder="e.g., 750"
              required
            />
          </div>
          <button type="submit" className="add-goal-button">
            Add Goal
          </button>
        </form>
      </div>
    </div>
  );
};

export default NewGoalForm;
