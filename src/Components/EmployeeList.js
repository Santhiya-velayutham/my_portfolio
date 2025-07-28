import React, { useState } from "react";
import Swal from "sweetalert2";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaEdit,
  FaTrash,
  FaSearch,
  FaSave,
  FaChevronLeft,
  FaChevronRight,
  FaEye,
  FaArrowLeft,
} from "react-icons/fa";

function EmployeeList() {
  const location = useLocation();
  const navigate = useNavigate();

  const employees =
    location.state?.employees ||
    JSON.parse(localStorage.getItem("employees")) ||
    [];

  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const employeesPerPage = 5;
  const [editingIndex, setEditingIndex] = useState(null);
  const [editData, setEditData] = useState({});

  const departments = ["Production", "Packing", "Assembly", "Sales"];
  const designations = ["Operator", "Helper"];

  const filteredEmployees = employees.filter((emp) =>
    emp.empName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastEmployee = currentPage * employeesPerPage;
  const indexOfFirstEmployee = indexOfLastEmployee - employeesPerPage;
  const currentEmployees = filteredEmployees.slice(
    indexOfFirstEmployee,
    indexOfLastEmployee
  );
  const totalPages = Math.ceil(filteredEmployees.length / employeesPerPage);

  const handleSelect = (empId) => {
    setSelectedEmployees((prevSelected) =>
      prevSelected.includes(empId)
        ? prevSelected.filter((id) => id !== empId)
        : [...prevSelected, empId]
    );
  };

  const handleNavigate = () => {
    const selectedData = employees.filter((employee) =>
      selectedEmployees.includes(employee.empId)
    );
    navigate("/employee-display", { state: { selectedEmployees: selectedData } });
  };

  const handleDelete = (empId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to recover this employee!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedEmployees = employees.filter(
          (emp) => emp.empId !== empId
        );
        localStorage.setItem("employees", JSON.stringify(updatedEmployees));
        navigate(0);
      }
    });
  };

  const handleEdit = (index, employee) => {
    setEditingIndex(index);
    setEditData({ ...employee });
  };

  const handleUpdate = () => {
    if (!editData.salary || isNaN(editData.salary) || editData.salary <= 0) {
      Swal.fire("Error", "Salary must be a valid number!", "error");
      return;
    }

    const perDaySalary = (editData.salary / 26).toFixed(2);
    const perHourSalary = (perDaySalary / 8).toFixed(2);

    const updatedEmployees = [...employees];
    updatedEmployees[editingIndex] = {
      ...editData,
      perDaySalary,
      perHourSalary,
    };
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
    setEditingIndex(null);
  };

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-r from-blue-200 to-blue-400">
      <div className="max-w-6xl mx-auto  rounded-lg  p-4 md:p-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center text-blue-700">
          Employee List
        </h1>

        {/* Button Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          {/* View Selected */}
          <div className="order-1">
            <button
              className={`flex items-center gap-1 bg-green-500 text-white text-sm px-3 py-1.5 rounded shadow-md hover:bg-green-600 transition disabled:opacity-50`}
              onClick={handleNavigate}
              disabled={selectedEmployees.length === 0}
            >
              <FaEye /> View
            </button>
          </div>

          {/* Search */}
          <div className="order-3 md:order-2 w-full md:w-1/3">
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-1.5 bg-white">
              <FaSearch className="text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Search Employee"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="outline-none w-full text-sm"
              />
            </div>
          </div>

          {/* Go Back */}
          <div className="order-2 md:order-3 ml-auto">
            <button
              className="flex items-center gap-1 bg-gray-600 text-white text-sm px-3 py-1.5 rounded shadow-md hover:bg-gray-700 transition"
              onClick={() => navigate("/empmaster")}
            >
              <FaArrowLeft /> Back
            </button>
          </div>
        </div>

        {/* Employee Table */}
        {employees.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="table-auto w-full text-left border border-gray-300 text-sm md:text-base">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="px-2 md:px-4 py-2">Select</th>
                  <th className="px-2 md:px-4 py-2">Emp ID</th>
                  <th className="px-2 md:px-4 py-2">Name</th>
                  <th className="px-2 md:px-4 py-2">Department</th>
                  <th className="px-2 md:px-4 py-2">Designation</th>
                  <th className="px-2 md:px-4 py-2">Salary</th>
                  <th className="px-2 md:px-4 py-2">Per Day</th>
                  <th className="px-2 md:px-4 py-2">Per Hour</th>
                  <th className="px-2 md:px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentEmployees.map((employee, index) => (
                  <tr
                    key={employee.empId}
                    className={`${
                      index % 2 === 0 ? "bg-blue-100" : "bg-white"
                    } hover:bg-blue-200 transition duration-200`}
                  >
                    <td className="border px-2 md:px-4 py-2 text-center">
                      <input
                        type="checkbox"
                        checked={selectedEmployees.includes(employee.empId)}
                        onChange={() => handleSelect(employee.empId)}
                      />
                    </td>
                    <td className="border px-2 md:px-4 py-2">{employee.empId}</td>
                    <td className="border px-2 md:px-4 py-2">{employee.empName}</td>
                    <td className="border px-2 md:px-4 py-2">
                      {editingIndex === index ? (
                        <select
                          value={editData.department}
                          onChange={(e) =>
                            setEditData({ ...editData, department: e.target.value })
                          }
                          className="border rounded px-2 py-1 text-sm"
                        >
                          {departments.map((dept) => (
                            <option key={dept} value={dept}>
                              {dept}
                            </option>
                          ))}
                        </select>
                      ) : (
                        employee.department
                      )}
                    </td>
                    <td className="border px-2 md:px-4 py-2">
                      {editingIndex === index ? (
                        <select
                          value={editData.designation}
                          onChange={(e) =>
                            setEditData({ ...editData, designation: e.target.value })
                          }
                          className="border rounded px-2 py-1 text-sm"
                        >
                          {designations.map((des) => (
                            <option key={des} value={des}>
                              {des}
                            </option>
                          ))}
                        </select>
                      ) : (
                        employee.designation
                      )}
                    </td>
                    <td className="border px-2 md:px-4 py-2">
                      ${employee.salary}
                    </td>
                    <td className="border px-2 md:px-4 py-2">
                      ${employee.perDaySalary || (employee.salary / 26).toFixed(2)}
                    </td>
                    <td className="border px-2 md:px-4 py-2">
                      $
                      {employee.perHourSalary ||
                        ((employee.salary / 26 / 8).toFixed(2))}
                    </td>
                    <td className="border px-2 md:px-4 py-2 flex justify-center gap-3">
                      {editingIndex === index ? (
                        <FaSave
                          className="text-green-600 cursor-pointer"
                          onClick={handleUpdate}
                        />
                      ) : (
                        <FaEdit
                          className="text-blue-600 cursor-pointer"
                          onClick={() => handleEdit(index, employee)}
                        />
                      )}
                      <FaTrash
                        className="text-red-600 cursor-pointer"
                        onClick={() => handleDelete(employee.empId)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex justify-between mt-4 items-center">
              <button
                className="flex items-center gap-1 bg-blue-500 text-white text-sm px-3 py-1.5 rounded shadow disabled:opacity-50"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                <FaChevronLeft /> Prev
              </button>
              <span className="font-bold">
                {currentPage} / {totalPages}
              </span>
              <button
                className="flex items-center gap-1 bg-blue-500 text-white text-sm px-3 py-1.5 rounded shadow disabled:opacity-50"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next <FaChevronRight />
              </button>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-600 mt-4">No employees found.</p>
        )}
      </div>
    </div>
  );
}

export default EmployeeList;
