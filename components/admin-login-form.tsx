"use client";

import { useActionState } from "react";
import { loginAdmin, type LoginState } from "@/app/admin/login/actions";

const initialState: LoginState = {};

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(loginAdmin, initialState);
  return (
    <form action={action} className="admin-login-form">
      <div className="field"><label htmlFor="admin-email">Email</label><input id="admin-email" name="email" type="email" autoComplete="username" required /></div>
      <div className="field"><label htmlFor="admin-password">Password</label><input id="admin-password" name="password" type="password" autoComplete="current-password" required /></div>
      <button className="button button-dark" type="submit" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
      {state.error ? <p className="form-status form-status-error" role="alert">{state.error}</p> : null}
    </form>
  );
}
