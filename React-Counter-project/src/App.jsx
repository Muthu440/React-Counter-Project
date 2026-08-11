// Week-08 Project 01 — Counter Application (useState)
// Drop this file into src/ and render <Counter /> from App.jsx.
// No external CSS or UI library needed.

import { useState } from "react";

export default function Counter() {
  // 1. Counter value is initialised with the useState hook
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);

  // 2. Guard so the value never drops below zero
  const decrement = () => setCount(count > 0 ? count - 1 : 0);

  const reset = () => setCount(0);

  const atMinimum = count === 0;

  return (
    <div style={styles.page}>
      <style>{css}</style>

      <div style={styles.card}>
        <p style={styles.label}>Current count</p>

        {/* Counter value re-renders instantly whenever state changes */}
        <p style={styles.value}>{count}</p>

        <div style={styles.buttonRow}>
          <button className="btn btn-secondary" onClick={decrement} disabled={atMinimum}>
            Decrement
          </button>
          <button className="btn btn-primary" onClick={increment}>
            Increment
          </button>
          <button className="btn btn-secondary" onClick={reset} disabled={atMinimum}>
            Reset
          </button>
        </div>

        {/* 3. Conditional rendering — message shows only when count is zero */}
        {atMinimum && <p style={styles.message}>Minimum limit reached</p>}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    background: "#f1f5f9",
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "380px",
    background: "#e30909",
    borderRadius: "16px",
    padding: "32px 28px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
  },
  label: {
    margin: 0,
    fontSize: "13px",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#64748b",
  },
  value: {
    margin: "8px 0 24px",
    fontSize: "72px",
    fontWeight: 700,
    lineHeight: 1,
    color: "#f8fafc",
    fontVariantNumeric: "tabular-nums",
  },
  buttonRow: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "10px",
  },
  message: {
    margin: "20px 0 0",
    fontSize: "14px",
    fontWeight: 500,
    color: "#b45309",
  },
};

const css = `
  .btn {
    flex: 1 1 100px;
    padding: 10px 16px;
    font-size: 14px;
    font-weight: 600;
    font-family: inherit;
    border-radius: 10px;
    border: 1px solid transparent;
    cursor: pointer;
    transition: background 0.15s ease, opacity 0.15s ease;
  }
  .btn-primary {
    background: #2563eb;
    color: #ffffff;
  }
  .btn-primary:hover {
    background: #1d4ed8;
  }
  .btn-secondary {
    background: #ffffff;
    color: #334155;
    border-color: #cbd5e1;
  }
  .btn-secondary:hover:not(:disabled) {
    background: #f8fafc;
  }
  .btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  .btn:focus-visible {
    outline: 2px solid #2563eb;
    outline-offset: 2px;
  }
`;
