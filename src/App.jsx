import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const API = "http://localhost:4000/api/students";

  const [students, setStudents] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    age: ""
  });

  const [editId, setEditId] = useState(null);

  // GET ALL STUDENTS
  const getStudents = async () => {
    try {
      const response = await fetch(API);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.log("Error fetching students:", error);
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // ADD / UPDATE STUDENT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editId
        ? `${API}/${editId}`
        : API;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...form,
          age: Number(form.age)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert(data.message);

      setForm({
        name: "",
        email: "",
        course: "",
        age: ""
      });

      setEditId(null);
      getStudents();

    } catch (error) {
      console.log(error);
    }
  };

  // EDIT STUDENT
  const editStudent = (student) => {
    setEditId(student.id);

    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      age: student.age
    });
  };

  // DELETE STUDENT
  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      alert(data.message);
      getStudents();

    } catch (error) {
      console.log(error);
    }
  };

  // CANCEL EDIT
  const cancelEdit = () => {
    setEditId(null);

    setForm({
      name: "",
      email: "",
      course: "",
      age: ""
    });
  };

  return (
    <div className="container">

      <h1>Student Management System</h1>

      <div className="form-container">

        <h2>{editId ? "Update Student" : "Add New Student"}</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Enter Student Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="course"
            placeholder="Enter Course"
            value={form.course}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="age"
            placeholder="Enter Age"
            value={form.age}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editId ? "Update Student" : "Add Student"}
          </button>

          {editId && (
            <button type="button" onClick={cancelEdit}>
              Cancel
            </button>
          )}

        </form>
      </div>

      <div className="table-container">

        <h2>Student Records</h2>

        <button onClick={getStudents}>
          Refresh Students
        </button>

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Age</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {students.length > 0 ? (

              students.map((student) => (

                <tr key={student.id}>

                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>{student.age}</td>

                  <td>
                    <button
                      onClick={() => editStudent(student)}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteStudent(student.id)}
                    >
                      Delete
                    </button>
                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="6">No Students Found</td>
              </tr>

            )}

          </tbody>

        </table>
      </div>

    </div>
  );
}

export default App;