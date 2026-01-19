import { useEffect, useState } from "react";
import api from "./api/axios";

function Dashboard() {
  /* ===================== STATE ===================== */
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);

  const [expenseForm, setExpenseForm] = useState({
    title: "",
    amount: "",
    category: "personal"
  });

  const [incomeForm, setIncomeForm] = useState({
    title: "",
    amount: "",
    source: "salary"
  });
  
  // Filters & Sorting
  const [filterType, setFilterType] = useState("all"); // all | expense | income
  const [labelFilter, setLabelFilter] = useState("all"); // category or source value
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [amountMin, setAmountMin] = useState("");
  const [amountMax, setAmountMax] = useState("");
  const [sortBy, setSortBy] = useState("date"); // date | label | amount
  const [sortDir, setSortDir] = useState("desc"); // asc | desc

  /* ===================== FETCH DATA ===================== */
  useEffect(() => {
    api.get("/api/expenses")
      .then(res => setExpenses(res.data))
      .catch(err => console.error("Fetch expenses failed", err));

    api.get("/api/incomes")
      .then(res => setIncomes(res.data))
      .catch(err => console.error("Fetch incomes failed", err));
  }, []);

  /* ===================== HANDLERS ===================== */
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  // Expense
  const handleExpenseChange = (e) => {
    setExpenseForm({ ...expenseForm, [e.target.name]: e.target.value });
  };

  const handleAddExpense = (e) => {
    e.preventDefault();

    api.post("/api/expenses", {
      title: expenseForm.title,
      amount: Number(expenseForm.amount),
      category: expenseForm.category
    })
      .then(res => {
        setExpenses(prev => [...prev, res.data]);
        setExpenseForm({ title: "", amount: "", category: "personal" });
      })
      .catch(err => console.error("Add expense failed", err));
  };

  const handleDeleteExpense = (id) => {
    api.delete(`/api/expenses/${id}`)
      .then(() => {
        setExpenses(prev => prev.filter(exp => exp.id !== id));
      })
      .catch(err => console.error("Delete expense failed", err));
  };

  // Income
  const handleIncomeChange = (e) => {
    setIncomeForm({ ...incomeForm, [e.target.name]: e.target.value });
  };

  const handleAddIncome = (e) => {
    e.preventDefault();

    api.post("/api/incomes", {
      title: incomeForm.title,
      amount: Number(incomeForm.amount),
      source: incomeForm.source
    })
      .then(res => {
        setIncomes(prev => [...prev, res.data]);
        setIncomeForm({ title: "", amount: "", source: "salary" });
      })
      .catch(err => console.error("Add income failed", err));
  };

  const handleDeleteIncome = (id) => {
    api.delete(`/api/incomes/${id}`)
      .then(() => {
        setIncomes(prev => prev.filter(i => i.id !== id));
      })
      .catch(err => console.error("Delete income failed", err));
  };

  /* ===================== STATS ===================== */
  const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const pnl = totalIncome - totalExpense;

  // apply filters and sorting to a dataset
  const applyFiltersAndSort = (data, isExpense) => {
    return [...data]
      .filter(item => {
        // label filter (category/source)
        if (labelFilter !== "all") {
          const label = isExpense ? item.category : item.source;
          if (!label || label !== labelFilter) return false;
        }

        // date range
        if (dateFrom) {
          if (!item.date || new Date(item.date) < new Date(dateFrom)) return false;
        }
        if (dateTo) {
          if (!item.date || new Date(item.date) > new Date(dateTo)) return false;
        }

        // amount range
        if (amountMin !== "" && item.amount < Number(amountMin)) return false;
        if (amountMax !== "" && item.amount > Number(amountMax)) return false;

        return true;
      })
      .sort((a, b) => {
        let res = 0;
        if (sortBy === "label") {
          const la = isExpense ? (a.category || "") : (a.source || "");
          const lb = isExpense ? (b.category || "") : (b.source || "");
          res = la.localeCompare(lb);
        } else if (sortBy === "amount") {
          res = a.amount - b.amount;
        } else {
          // date
          res = new Date(a.date) - new Date(b.date);
        }
        return sortDir === "asc" ? res : -res;
      });
  };

  const displayedExpenses = filterType === "income" ? [] : applyFiltersAndSort(expenses, true);
  const displayedIncomes = filterType === "expense" ? [] : applyFiltersAndSort(incomes, false);

  /* ===================== UI ===================== */
  return (
    <div style={{ minHeight: "100vh", background: "#020617", color: "#e5e7eb" }}>
      {/* Header */}
      <header style={{
        padding: "1rem 2rem",
        borderBottom: "1px solid #1e293b",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h2>Expense Tracker</h2>
        <button
          onClick={handleLogout}
          style={{
            background: "#ef4444",
            border: "none",
            padding: "8px 14px",
            borderRadius: "6px",
            color: "white",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </header>

      <main style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <h1>Dashboard</h1>

        {/* Stats */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1rem",
          marginTop: "1.5rem"
        }}>
          <StatCard title="Total Income" value={totalIncome} color="#22c55e" />
          <StatCard title="Total Expense" value={totalExpense} color="#ef4444" />
          <StatCard title="PnL" value={pnl} color={pnl >= 0 ? "#22c55e" : "#ef4444"} />
        </div>

        {/* Forms Container - Side by Side */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginTop: "2rem" }}>
          {/* Expense Form */}
          <Section title="Add Expense">
            <form onSubmit={handleAddExpense}>
              <Input name="title" value={expenseForm.title} onChange={handleExpenseChange} placeholder="Title" />
              <Input type="number" name="amount" value={expenseForm.amount} onChange={handleExpenseChange} placeholder="Amount" />
              <Select name="category" value={expenseForm.category} onChange={handleExpenseChange}
                options={["personal", "survival", "investment"]} />
              <Button>Add Expense</Button>
            </form>
          </Section>

          {/* Income Form */}
          <Section title="Add Income">
            <form onSubmit={handleAddIncome}>
              <Input name="title" value={incomeForm.title} onChange={handleIncomeChange} placeholder="Title" />
              <Input type="number" name="amount" value={incomeForm.amount} onChange={handleIncomeChange} placeholder="Amount" />
              <Select name="source" value={incomeForm.source} onChange={handleIncomeChange}
                options={["salary", "trading", "investment"]} />
              <Button>Add Income</Button>
            </form>
          </Section>
        </div>

        {/* Filter / Sort Bar */}
        <div style={{ marginTop: "1.5rem", maxWidth: "900px", padding: "1rem", background: "#0b1220", border: "1px solid #1e293b", borderRadius: "8px" }}>
          <h3>Filter & Sort</h3>
          <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
            <select value={filterType} onChange={e => { setFilterType(e.target.value); setLabelFilter("all"); }} style={{ padding: "8px", borderRadius: "6px", background: "#020617", color: "#e5e7eb", border: "1px solid #1e293b" }}>
              <option value="all">All</option>
              <option value="expense">Expenses</option>
              <option value="income">Incomes</option>
            </select>

            <select value={labelFilter} onChange={e => setLabelFilter(e.target.value)} style={{ padding: "8px", borderRadius: "6px", background: "#020617", color: "#e5e7eb", border: "1px solid #1e293b" }}>
              <option value="all">All Categories / Sources</option>
              {filterType !== "income" && (
                // expense categories
                <>
                  <option value="personal">personal</option>
                  <option value="survival">survival</option>
                  <option value="investment">investment</option>
                </>
              )}
              {filterType !== "expense" && (
                // income sources
                <>
                  <option value="salary">salary</option>
                  <option value="trading">trading</option>
                  <option value="investment">investment</option>
                </>
              )}
            </select>

            <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
              <label style={{ color: "#94a3b8" }}>From</label>
              <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} style={{ padding: "8px", borderRadius: "6px", background: "#020617", color: "#e5e7eb", border: "1px solid #1e293b" }} />
              <label style={{ color: "#94a3b8" }}>To</label>
              <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} style={{ padding: "8px", borderRadius: "6px", background: "#020617", color: "#e5e7eb", border: "1px solid #1e293b" }} />
            </div>

            <input type="number" placeholder="Min amount" value={amountMin} onChange={e => setAmountMin(e.target.value)} style={{ padding: "8px", borderRadius: "6px", background: "#020617", color: "#e5e7eb", border: "1px solid #1e293b" }} />
            <input type="number" placeholder="Max amount" value={amountMax} onChange={e => setAmountMax(e.target.value)} style={{ padding: "8px", borderRadius: "6px", background: "#020617", color: "#e5e7eb", border: "1px solid #1e293b" }} />

            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ padding: "8px", borderRadius: "6px", background: "#020617", color: "#e5e7eb", border: "1px solid #1e293b" }}>
              <option value="date">Date</option>
              <option value="label">Category/Source</option>
              <option value="amount">Amount</option>
            </select>

            <select value={sortDir} onChange={e => setSortDir(e.target.value)} style={{ padding: "8px", borderRadius: "6px", background: "#020617", color: "#e5e7eb", border: "1px solid #1e293b" }}>
              <option value="desc">Desc</option>
              <option value="asc">Asc</option>
            </select>
          </div>
        </div>

        {/* Expense List */}
        <List
          title="Expenses"
          data={displayedExpenses}
          onDelete={handleDeleteExpense}
          labelKey="category"
        />

        {/* Income List */}
        <List
          title="Incomes"
          data={displayedIncomes}
          onDelete={handleDeleteIncome}
          labelKey="source"
        />
      </main>
    </div>
  );
}

/* ===================== REUSABLE UI ===================== */

const StatCard = ({ title, value, color }) => (
  <div style={{
    padding: "1.5rem",
    border: "1px solid #1e293b",
    borderRadius: "8px",
    background: "#0f172a"
  }}>
    <h4 style={{ color: "#94a3b8" }}>{title}</h4>
    <p style={{ fontSize: "1.6rem", fontWeight: "bold", color }}>
      ₹{value}
    </p>
  </div>
);

const Section = ({ title, children }) => (
  <div style={{
    marginTop: "2rem",
    padding: "1.5rem",
    border: "1px solid #1e293b",
    borderRadius: "8px",
    background: "#0f172a"
  }}>
    <h3>{title}</h3>
    {children}
  </div>
);

const Input = (props) => (
  <input
    {...props}
    required
    style={{
      width: "100%",
      marginBottom: "0.8rem",
      padding: "10px",
      background: "#020617",
      border: "1px solid #1e293b",
      borderRadius: "6px",
      color: "#e5e7eb"
    }}
  />
);

const Select = ({ options, ...props }) => (
  <select
    {...props}
    style={{
      width: "100%",
      marginBottom: "0.8rem",
      padding: "10px",
      background: "#020617",
      border: "1px solid #1e293b",
      borderRadius: "6px",
      color: "#e5e7eb"
    }}
  >
    {options.map(o => (
      <option key={o} value={o}>{o}</option>
    ))}
  </select>
);

const Button = ({ children }) => (
  <button
    type="submit"
    style={{
      width: "100%",
      padding: "10px",
      background: "#38bdf8",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      color: "white",
      fontWeight: "600"
    }}
  >
    {children}
  </button>
);

const List = ({ title, data, onDelete, labelKey }) => (
  <div style={{ marginTop: "2rem" }}>
    <h3>{title}</h3>
    {data.length === 0 && <p style={{ color: "#94a3b8" }}>No data</p>}
    {data.map(item => (
      <div key={item.id} style={{
        marginTop: "0.6rem",
        padding: "1rem",
        border: "1px solid #1e293b",
        borderRadius: "6px",
        background: "#0f172a",
        display: "flex",
        justifyContent: "space-between"
      }}>
        <div>
          <strong>{item.title}</strong> — ₹{item.amount} ({item[labelKey]})
        </div>
        <button
          onClick={() => onDelete(item.id)}
          style={{
            background: "#ef4444",
            border: "none",
            padding: "6px 10px",
            borderRadius: "4px",
            color: "white",
            cursor: "pointer"
          }}
        >
          Delete
        </button>
      </div>
    ))}
  </div>
);

export default Dashboard;
