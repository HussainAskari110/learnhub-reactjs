const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const students = [
  { id: 1, name: "Ahmed Ali", rollNo: "CS-101", department: "Computer Science", semester: 7 },
  { id: 2, name: "Sajid Ali", rollNo: "CS-102", department: "Software Engineering", semester: 6 },
  { id: 3, name: "Fatima Noor", rollNo: "CS-103", department: "Artificial Intelligence", semester: 5 },
  { id: 4, name: "Hamza Raza", rollNo: "CS-104", department: "Information Systems", semester: 7 },
  { id: 5, name: "Zara Siddiqui", rollNo: "CS-105", department: "Computer Science", semester: 6 },
];

app.get("/api/students", (req, res) => {
  res.json(students);
});

app.listen(8000, () => {
  console.log("Student API running at http://localhost:8000");
});
