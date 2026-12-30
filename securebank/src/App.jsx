import { useState } from "react";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [balance, setBalance] = useState(50000);
  const [amount, setAmount] = useState("");

  const [transactions, setTransactions] = useState([
    { name: "Salary Credit", amount: 25000, type: "deposit" },
    { name: "Shopping", amount: 2000, type: "withdraw" },
    { name: "Electricity Bill", amount: 1500, type: "withdraw" }
  ]);

  const formatMoney = (value) =>
    "₹" + value.toLocaleString("en-IN");

  function handleLogin(e) {
    e.preventDefault();
    setLoggedIn(true);
  }

  function handleTransaction(type) {
    const value = Number(amount);

    if (!Number.isFinite(value) || value <= 0 || value > 1000000) {
      alert("Please enter a valid amount.");
      return;
    }

    if (type === "withdraw" && value > balance) {
      alert("Insufficient demo balance!");
      return;
    }

    setBalance((old) =>
      type === "deposit" ? old + value : old - value
    );

    setTransactions((old) => [
      { name: type === "deposit" ? "Cash Deposit" : "Cash Withdrawal",
        amount: value,
        type
      },
      ...old
    ]);

    setAmount("");
    alert("Demo transaction successful!");
  }

  function logout() {
    setLoggedIn(false);
    setPassword("");
  }

  // LOGIN AND SIGNUP PAGE
  if (!loggedIn) {
    return (
      <div className="bank-container">
        <nav className="navbar">
          <h2>🏦 SecureBank</h2>
          <span>Digital Banking</span>
        </nav>

        <div className="login-card">
          <div className="bank-icon">🏦</div>

          <h1>{isSignup ? "Create Account" : "Welcome Back"}</h1>

          <p>
            {isSignup
              ? "Create your demo banking account"
              : "Login to your banking account"}
          </p>

          <form onSubmit={handleLogin}>
            {isSignup && (
              <>
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <br /><br />
              </>
            )}

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <br /><br />

            <label>Password</label>

            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength="6"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <button className="login-button" type="submit">
              {isSignup ? "Create Account" : "Login"}
            </button>
          </form>

          <p className="switch-text">
            {isSignup
              ? "Already have an account?"
              : "Don't have an account?"}

            <button onClick={() => setIsSignup(!isSignup)}>
              {isSignup ? "Login" : "Sign Up"}
            </button>
          </p>

          <small>🔒 SecureBank Educational Demo</small>
        </div>
      </div>
    );
  }

  // BANKING DASHBOARD
  return (
    <div className="bank-container">
      <nav className="navbar">
        <h2>🏦 SecureBank</h2>
        <button className="logout-button" onClick={logout}>
          Logout
        </button>
      </nav>

      <main className="dashboard">
        <h1>Welcome, {name || "Customer"}!</h1>
        <p>Welcome to your SecureBank dashboard.</p>

        <div className="balance-card">
          <p>Total Account Balance</p>
          <h1>{formatMoney(balance)}</h1>
          <span>Demo Account •••• 4829</span>
        </div>

        <div className="stats-grid">
          <div className="dashboard-card">
            <h3>Account Status</h3>
            <h2>Active</h2>
            <p>Demo Account</p>
          </div>

          <div className="dashboard-card">
            <h3>Total Transactions</h3>
            <h2>{transactions.length}</h2>
            <p>Recent activity</p>
          </div>
        </div>

        <div className="dashboard-card transaction-box">
          <h2>Quick Transactions</h2>

          <label>Enter Amount (₹)</label>

          <input
            type="number"
            min="1"
            max="1000000"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <div className="action-buttons">
            <button
              className="deposit-button"
              onClick={() => handleTransaction("deposit")}
            >
              + Deposit
            </button>

            <button
              className="withdraw-button"
              onClick={() => handleTransaction("withdraw")}
            >
              - Withdraw
            </button>
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Recent Transactions</h2>

          {transactions.map((item, index) => (
            <div className="transaction" key={index}>
              <div>
                <strong>{item.name}</strong>
                <p>Demo transaction</p>
              </div>

              <strong className={item.type}>
                {item.type === "deposit" ? "+" : "-"}
                {formatMoney(item.amount)}
              </strong>
            </div>
          ))}
        </div>

        <p className="demo-warning">
          This is an educational demo. No real money or bank accounts
          are involved.
        </p>
      </main>
    </div>
  );
}

export default App;