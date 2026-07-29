import React, { useState } from "react";
import "./GraphInputForm.css";

const GraphInputForm = ({ onAddSavings }) => {
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (amount) {
      onAddSavings(amount);
      setAmount(""); // Reset input field
    }
  };

  return (
    <div className="graph-input-form-container">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="amount">
            How much are you adding to your savings this week?
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            required
          />
        </div>
        <button type="submit" className="add-savings-button">
          Add Amount
        </button>
      </form>
    </div>
  );
};

export default GraphInputForm;
