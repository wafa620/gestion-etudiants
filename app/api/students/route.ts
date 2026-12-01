// app/api/students/route.ts
import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

// GET /api/students : liste des étudiants
export async function GET() {
  try {
    const students = await sql`SELECT id, name, email FROM students ORDER BY id`;
    return NextResponse.json(students);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erreur base de données" }, { status: 500 });
  }
}

// POST /api/students : ajouter un étudiant { name, email }
export async function POST(request: Request) {
  try {
    const { name, email } = await request.json();
    if (!name || !email) {
      return NextResponse.json({ error: "name et email sont obligatoires" }, { status: 400 });
    }
    const rows = await sql`INSERT INTO students (name, email) VALUES (${name}, ${email}) RETURNING id, name, email`;
    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Impossible d'ajouter l'étudiant (email déjà utilisé ?)" }, { status: 500 });
  }
}
