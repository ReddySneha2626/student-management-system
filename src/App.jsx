import * as XLSX from "xlsx";
import { useState, useEffect } from "react";
import StudentTable from "./components/StudentTable";
import StudentForm from "./components/StudentForm";

function App() {

  const [students, setStudents] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", age: 21 },
    { id: 2, name: "Jane Smith", email: "jane@example.com", age: 22 }
  ]);

  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  const handleAdd = (student) => {
    setStudents([...students, student]);
  };

  const handleUpdate = (updatedStudent) => {
    setStudents(
      students.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    );
    setEditingStudent(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setStudents(students.filter((student) => student.id !== id));
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    XLSX.writeFile(workbook, "students.xlsx");
  };

  if (loading) {
    return <h2>Loading students...</h2>;
  }

  return (
    <div>
      <h1>Students Management System</h1>

      <StudentForm
        onAdd={handleAdd}
        editingStudent={editingStudent}
        onUpdate={handleUpdate}
      />

      <button onClick={downloadExcel}>Download Excel</button>

      <StudentTable
        students={students}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;