"use client";
import { useActionState } from "react";
import Link from "next/link";
import { login } from "@/lib/auth-actions";

export default function LoginForm({ next }: { next: string }) {
  const [state, formAction, isPending] = useActionState(login, null);
  return (
    <form action={formAction} className="auth-card">
      <input type="hidden" name="next" value={next} />
      <label className="auth-field"><span>Email</span><input type="email" name="email" required autoComplete="email" /></label>
      <label className="auth-field"><span>Mot de passe</span><input type="password" name="password" required autoComplete="current-password" /></label>
      {state?.error && <p className="booking-hint auth-error">{state.error}</p>}
      <button type="submit" className="dark-button auth-submit" disabled={isPending}>{isPending ? "Connexion…" : "Se connecter"}</button>
      <p className="auth-switch">Pas encore de compte ? <Link href={`/inscription${next ? `?next=${encodeURIComponent(next)}` : ""}`}>Inscrivez-vous</Link></p>
    </form>
  );
}
