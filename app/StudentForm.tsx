"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function StudentForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage(`Étudiant ajouté : ${data.name}`);
      setName("");
      setEmail("");
      router.refresh();
    } else {
      setMessage(data.error);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
      <input placeholder="Nom" value={name} onChange={(e) => setName(e.target.value)} required />
      <input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <button type="submit">Ajouter</button>
      {message && <p style={{ width: "100%" }}>{message}</p>}
    </form>
  );
}
