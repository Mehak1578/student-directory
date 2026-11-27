
import { useState, useEffect } from "react";

import Dashboard from "./components/Dashboard";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import Filters from "./components/Filters";

import "./App.css";

const initialStudents = [
  { id: 1, name: "Aarav Sharma", email: "aarav@gmail.com", marks: 85, status: "Active" },
  { id: 2, name: "Priya Patel", email: "priya@gmail.com", marks: 92, status: "Active" },
  { id: 3, name: "Rahul Verma", email: "rahul@gmail.com", marks: 65, status: "Inactive" },
  { id: 4, name: "Sneha Gupta", email: "sneha@gmail.com", marks: 78, status: "Active" },
  { id: 5, name: "Aditya Singh", email: "aditya@gmail.com", marks: 55, status: "Inactive" },
  { id: 6, name: "Neha Kumari", email: "neha@gmail.com", marks: 88, status: "Active" }
];

function App() {

  // Student data
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");

    if (saved) {
      return JSON.parse(saved);
    } else {
      return initialStudents;
    }
  });

  // Search
  const [search, setSearch] = useState("");

  // Status filter
  const [statusFilter, setStatusFilter] = useState("All");

  // Sorting
  const [sortOrder, setSortOrder] = useState("");

  // Save data in Local Storage
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Add student
  function addStudent(newStudent) {

    const existingStudent = students.find(
      (student) => student.email === newStudent.email
    );

    if (existingStudent) {
      alert("Student already exists!");
      return;
    }

    const student = {
      id: Date.now(),
      name: newStudent.name,
      email: newStudent.email,
      marks: newStudent.marks,
      status: "Active"
    };

    setStudents([...students, student]);

    alert("Student added successfully!");
  }

  // Search and filter
  let filteredStudents = students.filter((student) => {

    const searchMatch = student.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const statusMatch =
      statusFilter === "All" ||
      student.status === statusFilter;

    return searchMatch && statusMatch;
  });

  // Sort students
  if (sortOrder === "low") {
    filteredStudents.sort((a, b) => a.marks - b.marks);
  }

  if (sortOrder === "high") {
    filteredStudents.sort((a, b) => b.marks - a.marks);
  }

  // Dashboard
  const totalStudents = students.length;

  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  // Reset filters
  function resetFilters() {
    setSearch("");
    setStatusFilter("All");
    setSortOrder("");
  }

  return (
    <div className="container">

      <h1>Student Directory</h1>

      <Dashboard
        totalStudents={totalStudents}
        activeStudents={activeStudents}
      />

      <StudentForm addStudent={addStudent} />

      <Filters
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        resetFilters={resetFilters}
      />

      <StudentList students={filteredStudents} />

    </div>
  );
}

export default App;
