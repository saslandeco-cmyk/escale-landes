"use client";
import { useActionState, useState } from "react";
import Link from "next/link";
import { signup } from "@/lib/auth-actions";

export default function SignupForm({ next, initialRole }: { next: string; initialRole: "TRAVELER" | "HOST" }) {
  const [state, formAction, isPending] = useActionState(signup, null);
  const [role, setRole] = useState<"TRAVELER" | "HOST">(initialRole);
  return (
    <form action={formAction} className="auth-card">
      <input type="hidden" name="next" value={next} />
      <input type="hidden" name="role" value={role} />
      <div className="auth-role-switch">
        <button type="button" className={role === "TRAVELER" ? "active" : ""} onClick={() => setRole("TRAVELER")}>Je voyage</button>
        <button type="button" className={role === "HOST" ? "active" : ""} onClick={() => setRole("HOST")}>Je loue mon bien</button>
      </div>
      <label className="auth-field"><span>Nom</span><input type="text" name="name" required autoComplete="name" /></label>
      <label className="auth-field"><span>Email</span><input type="email" name="email" required autoComplete="email" /></label>
      <label className="auth-field"><span>Mot de passe</span><input type="password" name="password" required minLength={8} autoComplete="new-password" /></label>
      {state?.error && <p className="booking-hint auth-error">{state.error}</p>}
      <button type="submit" className="dark-button auth-submit" disabled={isPending}>{isPending ? "Création…" : "Créer mon compte"}</button>
      <p className="auth-switch">Déjà un compte ? <Link href={`/connexion${next ? `?next=${encodeURIComponent(next)}` : ""}`}>Connectez-vous</Link></p>
    </form>
  );
}
