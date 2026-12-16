export function StudentInformationUpdated({
  studentName,
  studentId,
  studentDepartment,
  studentDescription,
  studentCourses,
}) {
  return (
    <section
      aria-labelledby="student-information-title"
      className="bg-white px-5 py-14 sm:px-8 sm:py-16"
      id="student-information"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">
            Student profile
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight text-teal-950"
            id="student-information-title"
          >
            Student Information
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            {studentDescription}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-2xl border border-teal-950/10 bg-[#f5f8f6] p-5">
            <h3 className="text-sm font-semibold text-slate-500">Student Name</h3>
            <p className="mt-2 text-lg font-bold text-teal-950">{studentName}</p>
          </article>
          <article className="rounded-2xl border border-teal-950/10 bg-[#f5f8f6] p-5">
            <h3 className="text-sm font-semibold text-slate-500">Student ID</h3>
            <p className="mt-2 text-lg font-bold text-teal-950">{studentId}</p>
          </article>
          <article className="rounded-2xl border border-teal-950/10 bg-[#f5f8f6] p-5">
            <h3 className="text-sm font-semibold text-slate-500">Department</h3>
            <p className="mt-2 text-lg font-bold text-teal-950">
              {studentDepartment}
            </p>
          </article>
          <article className="rounded-2xl border border-teal-950/10 bg-[#f5f8f6] p-5 sm:col-span-2 lg:col-span-3">
            <h3 className="text-sm font-semibold text-slate-500">Courses</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {studentCourses.map((course) => (
                <li
                  className="rounded-full bg-teal-800 px-4 py-2 text-sm font-medium text-white"
                  key={course}
                >
                  {course}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}