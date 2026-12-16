import { Mail } from "lucide-react";

export function Footer({
  name,
  studentId,
  classId,
  course,
  labTask,
  email,
}) {
  return (
    <footer className="bg-teal-950 px-5 py-10 text-white sm:px-8" id="contact">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <a className="text-xl font-bold tracking-tight" href="#home">
            {name}
            <span className="text-yellow-400">.</span>
          </a>
          <p className="mt-2 text-sm text-teal-100/70">
            Student ID: {studentId} <span className="px-1">·</span> Class ID:{" "}
            {classId} <span className="px-1">·</span> {course}{" "}
            <span className="px-1">·</span> Lab Task {labTask}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-teal-100/80">
            <Mail aria-hidden="true" size={16} />
            {email}
          </p>
        </div>
        <p className="text-sm text-teal-100/60">
          © {new Date().getFullYear()} {name}. Portfolio for academic use.
        </p>
      </div>
    </footer>
  );
}
