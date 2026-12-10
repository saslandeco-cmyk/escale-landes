"use server";

import { redirect } from "next/navigation";
import { prisma } from "./db";
import { createSession, clearSession, hashPassword, verifyPassword } from "./auth";

export type AuthFormState = { error?: string } | null;

function sanitizeNext(next: string | null | undefined) {
  if (!next || !next.startsWith("/") || next.startsWith("//")) return null;
  return next;
}

export async function signup(_prevState: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const role = formData.get("role") === "HOST" ? "HOST" : "TRAVELER";
  const next = sanitizeNext(String(formData.get("next") || ""));

  if (!name || !email || !password) return { error: "Merci de remplir tous les champs." };
  if (password.length < 8) return { error: "Le mot de passe doit contenir au moins 8 caractères." };

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return { error: "Un compte existe déjà avec cet email." };

  const user = await prisma.user.create({
    data: { name, email, role, passwordHash: await hashPassword(password) },
  });

  await createSession({ id: user.id, email: user.email, name: user.name, role: user.role });
  redirect(next || (role === "HOST" ? "/hote" : "/compte"));
}

export async function login(_prevState: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const next = sanitizeNext(String(formData.get("next") || ""));

  if (!email || !password) return { error: "Merci de remplir tous les champs." };

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return { error: "Email ou mot de passe incorrect." };
  }
  if (user.suspended) return { error: "Ce compte a été suspendu. Contactez l'administrateur." };

  await createSession({ id: user.id, email: user.email, name: user.name, role: user.role });
  redirect(next || (user.role === "HOST" ? "/hote" : user.role === "ADMIN" ? "/admin" : "/compte"));
}

export async function logout() {
  await clearSession();
  redirect("/");
}
