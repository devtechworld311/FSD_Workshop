import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

const FILE = "./students.json";

// Read JSON Data
const readData = () => {
  return JSON.parse(fs.readFileSync(FILE, "utf-8"));
};

// Write JSON Data
const writeData = (data) => {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
};

// HOME
app.get("/", (req, res) => {
  res.send("Student Management API Running");
});

// CREATE STUDENT
app.post("/api/students", (req, res) => {
  const students = readData();

  const newStudent = {
    id: Date.now(),
    name: req.body.name,
    email: req.body.email,
    course: req.body.course,
    age: req.body.age
  };

  students.push(newStudent);
  writeData(students);

  res.status(201).json({
    message: "Student Added Successfully",
    student: newStudent
  });
});

// GET ALL STUDENTS
app.get("/api/students", (req, res) => {
  res.json(readData());
});

// GET STUDENT BY ID
app.get("/api/students/:id", (req, res) => {
  const students = readData();

  const student = students.find(
    s => s.id === Number(req.params.id)
  );

  if (!student) {
    return res.status(404).json({
      message: "Student Not Found"
    });
  }

  res.json(student);
});

// UPDATE STUDENT
app.put("/api/students/:id", (req, res) => {
  const students = readData();

  const index = students.findIndex(
    s => s.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Student Not Found"
    });
  }

  students[index] = {
    ...students[index],
    ...req.body,
    id: students[index].id
  };

  writeData(students);

  res.json({
    message: "Student Updated Successfully",
    student: students[index]
  });
});

// DELETE STUDENT
app.delete("/api/students/:id", (req, res) => {
  const students = readData();

  const filtered = students.filter(
    s => s.id !== Number(req.params.id)
  );

  if (filtered.length === students.length) {
    return res.status(404).json({
      message: "Student Not Found"
    });
  }

  writeData(filtered);

  res.json({
    message: "Student Deleted Successfully"
  });
});

// SERVER
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});