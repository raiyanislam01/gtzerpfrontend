"use client";

import { useState, type FormEvent } from "react";
import { ChevronRight, Sparkles } from "lucide-react";

type Props = {
  onLogin: (email: string, password: string) => Promise<void>;
  onRegister: (name: string, email: string, password: string) => Promise<void>;
  onForgotPassword: (email: string) => Promise<string | undefined>;
};

export function LoginPage({ onLogin, onRegister, onForgotPassword }: Props) {
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const email = String(values.get("email") || "").trim().toLowerCase();
    setBusy(true); setError(""); setMessage("");
    try {
      if (mode === "login") await onLogin(email, String(values.get("password") || ""));
      else if (mode === "register") {
        await onRegister(String(values.get("name") || "").trim(), email, String(values.get("password") || ""));
        setMode("login"); setMessage("Account created. You can now sign in.");
      } else {
        const token = await onForgotPassword(email);
        setMessage(token ? `Development reset token: ${token}` : "If the account exists, reset instructions were created.");
      }
    } catch (failure) { setError(failure instanceof Error ? failure.message : "Request failed. Please try again."); }
    finally { setBusy(false); }
  }

  const title = mode === "login" ? "Sign in to your workspace" : mode === "register" ? "Create your account" : "Reset your password";

  return (
    <main className="login">
      <div className="login-side">
        <div className="brand"><div className="brand-mark"><Sparkles size={20} /></div><div>greentech<span>zone</span></div></div>
        <div className="login-message"><span className="eyebrow">BUSINESS MANAGEMENT WORKSPACE</span><h1>One clear view<br />of your business.</h1><p>Sales, inventory, finance and people in one secure workspace.</p><div className="login-decoration"><div className="sun" /><div className="hills" /></div></div>
        <div className="login-foot">© 2026 GreenTech Zone</div>
      </div>
      <div className="login-main">
        <form className="login-form" onSubmit={handleSubmit}>
          <span className="eyebrow green">{mode === "login" ? "WELCOME BACK" : "ACCOUNT ACCESS"}</span><h2>{title}</h2>
          {mode === "register" && <label>Full name <span>*</span><input name="name" required maxLength={100} autoComplete="name" /></label>}
          <label>Email address <span>*</span><input type="email" name="email" required maxLength={254} autoComplete="email" /></label>
          {mode !== "forgot" && <label>Password <span>*</span><input type="password" name="password" required minLength={12} autoComplete={mode === "login" ? "current-password" : "new-password"} /></label>}
          {mode === "register" && <small className="muted">Use at least 12 characters with uppercase, lowercase, number and symbol.</small>}
          {error && <div className="error-msg" role="alert">{error}</div>}
          {message && <div className="success-msg" role="status">{message}</div>}
          <button className="primary full" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Sign in" : mode === "register" ? "Create account" : "Send reset instructions"} <ChevronRight size={17} /></button>
          <div className="auth-links">
            {mode === "login" && <><button type="button" onClick={() => setMode("register")}>Create account</button><button type="button" onClick={() => setMode("forgot")}>Forgot password?</button></>}
            {mode !== "login" && <button type="button" onClick={() => setMode("login")}>Back to sign in</button>}
          </div>
        </form>
      </div>
    </main>
  );
}
