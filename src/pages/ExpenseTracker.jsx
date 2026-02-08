import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ExpenseTracker() {
  const TOTAL_BUDGET = 50000;
  const navigate = useNavigate();

  const [expense, setExpense] = useState({
    name: "",
    amount: "",
  });

  const [expenses, setExpenses] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExpense({ ...expense, [name]: value });
  };

  const handleSubmit = () => {
    if (!expense.name || !expense.amount) return;

    setExpenses([
      ...expenses,
      {
        name: expense.name,
        amount: Number(expense.amount),
      },
    ]);

    setExpense({ name: "", amount: "" });
  };

  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const remainingBudget = TOTAL_BUDGET - totalSpent;

  return (
    <div className="page">
        <div className="card"     style={{ maxWidth: "700px", width: "100%" }}>
        <h2 style={{ textAlign: "center" }}>
          My Expense Tracker App in React
        </h2>

        <h3
          style={{
            textAlign: "center",
            color: remainingBudget < 0 ? "red" : "green",
          }}
        >
          Total Budget: ₹{remainingBudget}
        </h3>

        <hr />

        {/* Expense Name */}
        <label>Expense Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter expense name"
          value={expense.name}
          onChange={handleChange}
        />

        {/* Amount */}
        <label>Amount</label>
        <input
          type="number"
          name="amount"
          placeholder="Enter amount"
          value={expense.amount}
          onChange={handleChange}
        />

        <button
          style={{ background: "#4CAF50", width: "100%" }}
          onClick={handleSubmit}
        >
          Add Expense
        </button>

        <h3 style={{ marginTop: "25px" }}>Expense List</h3>

    
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "10px",
          }}
        >
          {expenses.map((item, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ddd",
                padding: "10px",
                borderRadius: "8px",
                backgroundColor: "#f9f9f9",
              }}
            >
              <b>{item.name}</b>
              <p style={{ margin: "5px 0" }}>₹{item.amount}</p>
            </div>
          ))}
        </div>

        <button
          className="btn-secondary"
          style={{ width: "100%", marginTop: "15px" }}
          onClick={() => navigate("/")}
        >
          Go To Home
        </button>
      </div>
    </div>
  );
}

export default ExpenseTracker;
