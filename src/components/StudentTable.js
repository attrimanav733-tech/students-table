import React from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function StudentTable({ students, deleteStudent, handleEdit }) {

  const downloadExcel = () => {

    const sheet = XLSX.utils.json_to_sheet(students);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, sheet, "Students");

    const file = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    const blob = new Blob([file], {
      type: "application/octet-stream"
    });

    saveAs(blob, "students.xlsx");

  };

  return (

    <div>

      <button onClick={downloadExcel}>Download Excel</button>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {students.map((item) => (

            <tr key={item.id}>

              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.age}</td>

              <td>

                <button className="edit-btn" onClick={() => handleEdit(item)}>Edit</button>

                <button className="delete-btn" onClick={() => deleteStudent(item.id)}>Delete</button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default StudentTable;