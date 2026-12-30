import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";

export function StudentListApi() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/api/students")
      .then((response) => {
        if (!response.ok) throw new Error("Server replied " + response.status);
        return response.json();
      })
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <section className="bg-slate-900 px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-extrabold text-white">Registered Students</h2>
        {loading && <div className="mt-10 flex items-center justify-center gap-3 font-bold text-white"><RefreshCw className="animate-spin" size={22} />Loading students...</div>}
        {error && <div className="mt-10 rounded-2xl border border-red-400/30 bg-red-950 px-5 py-4 font-bold text-red-200">Could not reach student API: {error}</div>}
        {!loading && !error && (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {students.map((student) => (
              <article className="rounded-2xl border border-white/10 bg-white/10 p-5 text-white" key={student.id}>
                <h3 className="text-lg font-bold">{student.name}</h3>
                <p className="mt-2 text-sm text-slate-300">Roll No: {student.rollNo}</p>
                <p className="mt-1 text-sm text-slate-300">Department: {student.department}</p>
                <p className="mt-1 text-sm text-slate-300">Semester {student.semester}</p>
                <p className="mt-3 text-sm font-medium text-yellow-300">{student.email}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
