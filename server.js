const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let nextId = 1;
const students = [];

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/students", (req, res) => {
  res.json(students);
});

app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find(s => s.id === id);
  if (!student) {
    res.status(404).json({ message: "Student not found" });
    return;
  }
  res.json(student);
});

app.post("/students", (req, res) => {
  const { name, branch, year } = req.body;
  if (typeof name !== "string" || name.trim() === "") {
    res.status(400).json({ message: "Invalid name" });
    return;
  }
  if (typeof branch !== "string" || branch.trim() === "") {
    res.status(400).json({ message: "Invalid branch" });
    return;
  }
  if (!Number.isInteger(year) || year <= 0) {
    res.status(400).json({ message: "Invalid student data" });
    return;
  }
  const newStudent = {
    id: nextId,
    name: name.trim(),
    branch: branch.trim(),
    year
  };
  students.push(newStudent);
  nextId += 1;
  res.status(201).json(newStudent);
});

app.patch("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find(s => s.id === id);
  if (!student) {
    res.status(404).json({ message: "Student not found" });
    return;
  }
  const { name, branch, year } = req.body;
  if (name !== undefined) {
    if (typeof name !== "string" || name.trim() === "") {
      res.status(400).json({ message: "Invalid name" });
      return;
    }
    student.name = name.trim();
  }
  if (branch !== undefined) {
    if (typeof branch !== "string" || branch.trim() === "") {
      res.status(400).json({ message: "Invalid branch" });
      return;
    }
    student.branch = branch.trim();
  }
  if (year !== undefined) {
    if (!Number.isInteger(year) || year <= 0) {
      res.status(400).json({ message: "Invalid year" });
      return;
    }
    student.year = year;
  }
  res.json(student);
});

app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = students.findIndex(s => s.id === id);
  if (index === -1) {
    res.status(404).json({ message: "Student not found" });
    return;
  }
  students.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
