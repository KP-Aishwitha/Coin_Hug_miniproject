import React, { useState } from "react";
import "./AIPlanForm.css";

const AIPlanForm = ({ onGeneratePlan }) => {
  const [formData, setFormData] = useState({
    salary: "",
    otherIncome: "",
    rent: "",
    expenses: "",
    monthlySavings: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGeneratePlan(formData);
  };

  return (
    <div className="ai-plan-form-container">
      <div className="ai-plan-card">
        <h2>Generate Your AI Savings Plan</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="salary">Monthly Salary</label>
            <input
              type="number"
              id="salary"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="otherIncome">Other Monthly Income</label>
            <input
              type="number"
              id="otherIncome"
              name="otherIncome"
              value={formData.otherIncome}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="rent">Monthly Rent/Mortgage</label>
            <input
              type="number"
              id="rent"
              name="rent"
              value={formData.rent}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="expenses">Other Monthly Expenses</label>
            <input
              type="number"
              id="expenses"
              name="expenses"
              value={formData.expenses}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="monthlySavings">Current Monthly Savings</label>
            <input
              type="number"
              id="monthlySavings"
              name="monthlySavings"
              value={formData.monthlySavings}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="generate-plan-button">
            Generate Plan
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIPlanForm;
