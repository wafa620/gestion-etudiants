import { sql } from "@/lib/db";
import StudentForm from "./StudentForm";

export const dynamic = "force-dynamic";

type Student = { id: number; name: string; email: string };

export default async function Home() {
  const students = (await sql`SELECT id, name, email FROM students ORDER BY id`) as Student[];

  return (
    <main>
      <h1>Plateforme de gestion des étudiants</h1>
      <StudentForm />
      <table border={1} cellPadding={8} style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr><th>ID</th><th>Nom</th><th>Email</th></tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.email}</td></tr>
          ))}
        </tbody>
      </table>
      <p>API : <a href="/api/students">/api/students</a></p>
    </main>
  );
}
