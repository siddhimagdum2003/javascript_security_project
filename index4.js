
const express = require("express");
const app = express();

app.use(express.json()); // to read JSON body

// In-memory array (acts like DB)
let students = [
  { id: 1, name: "A",mobileno:8781369083,address:'ABC' ,age: 25 },
  { id: 2, name: "B",mobileno:2398475097, address:'BCD',age: 22 }
];


// ================= CREATE =================
// POST /users
app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    monileno:req.body.mobileno,
    address:req.body.address,
    age: req.body.age
  };

  students.push(newStudent);
  res.send(newStudent);
});


// ================= READ =================
// GET /users
app.get("/students", (req, res) => {
  res.send(students);
});

// GET /users/:id
app.get("/students/:id", (req, res) => {
  const student = students.find(u => u.id == req.params.id);

  if (!student) return res.status(404).send("student not found");

  res.send(student);
});


// ================= UPDATE =================
// PUT /users/:id
app.put("/students/:id", (req, res) => {
  const student = students.find(u => u.id == req.params.id);

  if (!student) return res.status(404).send("student not found");

  student.name = req.body.name;
  student.age = req.body.age;

  res.send(student);
});


// ================= DELETE =================
// DELETE /users/:id
app.delete("/students/:id", (req, res) => {
  students = students.filter(u => u.id != req.params.id);
  res.send("student deleted");
});


app.listen(4000, () => {
  console.log("Server running on port 4000");
});
