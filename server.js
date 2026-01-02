const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());

let students = [
  { id: 1, name: "Arun", department: "CSE" }
];

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/students", (req, res) => {
  res.json(students);
});

app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    department: req.body.department
  };
  students.push(newStudent);
  res.json(newStudent);
});

app.listen(PORT, () => {
  console.log("Server started on port 5000");
});
