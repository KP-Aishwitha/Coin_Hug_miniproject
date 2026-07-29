import React, { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
//import { BrowserRouter, Routes, Route } from "react-router-dom";
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AF19FF"];

const Dashboard = () => {
  const [transactions, setTransactions] = useState([
    { id: 1, category: "Food", amount: 350, type: "expense" },
    { id: 2, category: "Rent", amount: 1500, type: "expense" },
    { id: 3, category: "Salary", amount: 3000, type: "income" },
    { id: 4, category: "Utilities", amount: 200, type: "expense" },
    { id: 5, category: "Savings", amount: 500, type: "savings" },
  ]);

  const [newTransaction, setNewTransaction] = useState({
    category: "",
    amount: "",
    type: "expense",
  });

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);
  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const chartData = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      const existing = acc.find((item) => item.name === t.category);
      if (existing) {
        existing.value += t.amount;
      } else {
        acc.push({ name: t.category, value: t.amount });
      }
      return acc;
    }, []);

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (newTransaction.category && newTransaction.amount) {
      setTransactions([
        ...transactions,
        {
          id: transactions.length + 1,
          category: newTransaction.category,
          amount: parseFloat(newTransaction.amount),
          type: newTransaction.type,
        },
      ]);
      setNewTransaction({ category: "", amount: "", type: "expense" });
    }
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="summary">
        <div className="card income">
          <h2>Total Income</h2>
          <p>₹{totalIncome.toFixed(2)}</p>
        </div>
        <div className="card expenses">
          <h2>Total Expenses</h2>
          <p>₹{totalExpenses.toFixed(2)}</p>
        </div>
        <div className="card balance">
          <h2>Current Balance</h2>
          <p>₹{(totalIncome - totalExpenses).toFixed(2)}</p>
        </div>
      </div>

      <div className="chart-container">
        <h2>Expense Breakdown</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) =>
                `${name}: ${(percent * 100).toFixed(0)}%`
              }
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="transaction-form">
        <h2>Add a New Transaction</h2>
        <form onSubmit={handleAddTransaction}>
          <input
            type="text"
            placeholder="Category (e.g., Food, Rent)"
            value={newTransaction.category}
            onChange={(e) =>
              setNewTransaction({ ...newTransaction, category: e.target.value })
            }
            required
          />
          <input
            type="number"
            placeholder="Amount"
            value={newTransaction.amount}
            onChange={(e) =>
              setNewTransaction({ ...newTransaction, amount: e.target.value })
            }
            required
          />
          <select
            value={newTransaction.type}
            onChange={(e) =>
              setNewTransaction({ ...newTransaction, type: e.target.value })
            }
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
            <option value="savings">Savings</option>
          </select>
          <button type="submit">Add Transaction</button>
        </form>
      </div>
    </div>
  );
};

export default Dashboard;
