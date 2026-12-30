const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const courses = [
  { id: 1, code: "CS-301", title: "Web Engineering", creditHours: 3, instructor: "Ms. Bushra Waheed", seats: 40, room: "CC-101" },
  { id: 2, code: "CS-302", title: "Database Systems", creditHours: 4, instructor: "Dr. Imran Qureshi", seats: 35, room: "CC-204" },
  { id: 3, code: "CS-303", title: "Compiler Construction", creditHours: 3, instructor: "Dr. Salman Ahmed", seats: 30, room: "CC-302" },
  { id: 4, code: "CS-304", title: "Operating Systems", creditHours: 4, instructor: "Ms. Hira Siddiqui", seats: 32, room: "CC-201" },
  { id: 5, code: "CS-305", title: "Artificial Intelligence", creditHours: 3, instructor: "Dr. Omar Farooq", seats: 45, room: "CC-305" },
  { id: 6, code: "CS-306", title: "Software Engineering", creditHours: 3, instructor: "Mr. Adeel Raza", seats: 38, room: "CC-210" },
  { id: 7, code: "CS-307", title: "Computer Networks", creditHours: 3, instructor: "Dr. Nadia Kamal", seats: 36, room: "CC-307" },
];

const departments = [
  { id: 1, name: "Computer Science", head: "Dr. Farhan Ahmed", building: "Computing Block A" },
  { id: 2, name: "Software Engineering", head: "Ms. Rabia Saeed", building: "Computing Block B" },
  { id: 3, name: "Artificial Intelligence", head: "Dr. Omar Farooq", building: "Innovation Wing" },
  { id: 4, name: "Information Systems", head: "Mr. Salman Tariq", building: "Management Block" },
];

const students = [
  { id: 1, name: "Ahmed Ali", rollNo: "CS-101", department: "Computer Science", semester: 7, email: "ahmed.ali@learnhub.edu" },
  { id: 2, name: "Ayesha Khan", rollNo: "CS-102", department: "Software Engineering", semester: 6, email: "ayesha.khan@learnhub.edu" },
  { id: 3, name: "Fatima Noor", rollNo: "CS-103", department: "Artificial Intelligence", semester: 5, email: "fatima.noor@learnhub.edu" },
  { id: 4, name: "Hamza Raza", rollNo: "CS-104", department: "Information Systems", semester: 7, email: "hamza.raza@learnhub.edu" },
  { id: 5, name: "Zara Siddiqui", rollNo: "CS-105", department: "Computer Science", semester: 6, email: "zara.siddiqui@learnhub.edu" },
];

const messages = [];

app.get("/api/courses", (req, res) => {
  res.json(courses);
});

app.get("/api/courses/:id", (req, res) => {
  const course = courses.find((item) => item.id === Number(req.params.id));
  if (!course) return res.status(404).json({ error: "No such course" });
  res.json(course);
});

app.get("/api/departments", (req, res) => {
  res.json(departments);
});

app.get("/api/students", (req, res) => {
  res.json(students);
});

app.get("/api/messages", (req, res) => {
  res.json(messages);
});

app.post("/api/messages", (req, res) => {
  const { name, email, subject, message } = req.body ?? {};
  if ([name, email, subject, message].some((value) => typeof value !== "string" || !value.trim())) {
    return res.status(400).json({ error: "Name, email, subject, and message are required." });
  }

  const newMessage = {
    id: messages.length + 1,
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
  };
  messages.push(newMessage);
  res.status(201).json(newMessage);
});

app.listen(4000, () => {
  console.log("LearnHub API running at http://localhost:4000");
});
