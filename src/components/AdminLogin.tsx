"use client";
import { useState } from "react";
export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const r = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const d = await r.json();
    setBusy(false);
    if (!r.ok) {
      setError(d.error);
      return;
    }
    location.href = location.pathname.replace(/\/login\/?$/, "");
  }
  return (
    <form
      className="card"
      style={{ width: "min(420px,100%)" }}
      onSubmit={submit}
    >
      <div className="brand">
        <span className="brand-mark">SK</span>Admin access
      </div>
      <h1>Sign in</h1>
      <p className="muted">Private administration area.</p>
      <div className="field">
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="username"
        />
      </div>
      <div className="field" style={{ marginTop: 14 }}>
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />
      </div>
      <button
        className="btn btn-primary"
        style={{ width: "100%", marginTop: 20 }}
        disabled={busy}
      >
        {busy ? "Signing in..." : "Sign in"}
      </button>
      {error && (
        <p role="alert" style={{ color: "#b42318" }}>
          {error}
        </p>
      )}
    </form>
  );
}
