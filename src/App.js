import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  // Load from localStorage initially
  const [expenses, setExpenses] = useState(() => {
    const data = localStorage.getItem("expenses");
    return data ? JSON.parse(data) : [];
  });

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  const [amount, setAmount] = useState("");
  const [desc, setDesc] = useState("");
  const [editId, setEditId] = useState(null);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0,10));

  const [category, setCategory] = useState("Other");
  const [filterCategory, setFilterCategory] = useState("All");
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  // Save expenses to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (e) => {
    e.preventDefault();
    if (!amount || !desc) return;

    if (editId) {
      setExpenses(expenses.map(exp =>
        exp.id === editId
          ? { ...exp, amount: parseFloat(amount), desc, category }
          : exp
      ));
      setEditId(null);
    } else {
      setExpenses([
        ...expenses,
        { amount: parseFloat(amount), desc, category, date, id: Date.now() }
      ]);
    }
    setAmount("");
    setDesc("");
    setCategory("Other");
    setDate(new Date().toISOString().slice(0,10));
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const handleEdit = (exp) => {
    setEditId(exp.id);
    setAmount(exp.amount);
    setDesc(exp.desc);
    setCategory(exp.category);
    setDate(exp.date);
  };

  const filteredExpenses = filterCategory === "All"
    ? expenses
    : expenses.filter(exp => exp.category === filterCategory);

  return (
    <div className={`App${darkMode ? " dark" : ""}`}>
      <button
        onClick={() => setDarkMode(!darkMode)}
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          padding: "8px 16px",
          borderRadius: "6px",
          border: "none",
          background: darkMode ? "#fff" : "#222",
          color: darkMode ? "#222" : "#fff",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        {darkMode ? (
          // Sun SVG
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="5" fill="#fbbf24"/><g stroke="#fbbf24" strokeWidth="2"><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/><line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/></g></svg>
        ) : (
          // Moon SVG
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 1 0 9.79 9.79z" fill="#fbbf24"/></svg>
        )}
      </button>
      <h2>Expense Tracker</h2>
      <form onSubmit={addExpense}>
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          value={desc}
          onChange={e => setDesc(e.target.value)}
        />
          <select value={category} onChange={e => setCategory(e.target.value)}>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Other">Other</option>
          </select> 
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
        />
        <button type="submit">{editId ? "Update Expense" : "Add Expense"}</button>
      </form>
      <h3>Expenses</h3>
      <label>
        Filter by Category:{" "}
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
          <option value="All">All</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Other">Other</option>
        </select>
      </label>
      <h3>
        Total: ₹
        {filteredExpenses.reduce((acc, curr) => acc + curr.amount, 0)}
      </h3>
      <ul>
        {filteredExpenses.map(exp => (
          <li key={exp.id}>
            ₹{exp.amount} - {exp.desc} ({exp.category}) [{exp.date}]
            <button onClick={() => handleEdit(exp)} style={{marginLeft: "10px"}}>Edit</button>
            <button onClick={() => deleteExpense(exp.id)} style={{marginLeft: "10px"}}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;