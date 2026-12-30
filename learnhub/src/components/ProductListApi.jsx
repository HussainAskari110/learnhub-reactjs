import { useEffect, useState } from "react";
import { Clock3, DoorOpen, RefreshCw, UserRound } from "lucide-react";

function CourseCard({ course }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
          {course.code}
        </span>
        <span className="text-xs font-bold text-slate-400">
          {course.seats} seats
        </span>
      </div>
      <h3 className="mt-4 text-lg font-extrabold text-teal-950">
        {course.title}
      </h3>
      <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
        <UserRound size={15} />
        {course.instructor}
      </p>
      <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
        <Clock3 size={15} />
        {course.creditHours} credit hours
      </p>
      <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
        <DoorOpen size={15} />
        Room {course.room}
      </p>
      <span className="mt-4 inline-block text-sm font-bold text-teal-700">
        Enroll →
      </span>
    </article>
  );
}

export function ProductListApi() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:4000/api/courses")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server replied " + response.status);
        }
        return response.json();
      })
      .then((data) => {
        setCourses(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-center text-sm font-bold tracking-wide text-teal-700">
          SERVED BY OUR OWN BACKEND — localhost:4000
        </p>
        <h2 className="mt-2 text-center text-3xl font-extrabold text-teal-950">
          Fall Semester Courses
        </h2>
        {loading && (
          <div className="mt-10 flex items-center justify-center gap-3 font-bold text-teal-950">
            <RefreshCw className="animate-spin" size={22} />
            Loading courses...
          </div>
        )}
        {error && (
          <div className="mt-10 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 font-bold text-red-600">
            Could not reach our server: {error} — is node server.js running?
          </div>
        )}
        {!loading && !error && (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard course={course} key={course.id} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}