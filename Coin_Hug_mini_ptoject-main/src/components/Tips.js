import React from "react";

const tips = [
  "Create a weekly budget and stick to it.",
  "Automate your savings to transfer money to a separate account after each paycheck.",
  "Meal prep on weekends to save time and money during the week.",
  "Review your subscriptions and cancel any you don't use.",
  "Schedule 'financial review' time on your calendar to stay on track.",
  "Use the 50/30/20 rule: 50% for needs, 30% for wants, and 20% for savings.",
];

const Tips = () => {
  return (
    <div className="tips-container">
      <h1>Tips & Thoughts</h1>
      <ul>
        {tips.map((tip, index) => (
          <li key={index}>{tip}</li>
        ))}
      </ul>
    </div>
  );
};

export default Tips;
