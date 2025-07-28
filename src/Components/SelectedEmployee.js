import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function SelectedEmployee() {
  const location = useLocation();
  const navigate = useNavigate();
  const employee = location.state?.employee;

  if (!employee) {
    return <p className="text-center text-red-500 mt-20">No employee selected.</p>;
  }

  return (
    <div className="mx-auto pt-20 min-h-screen bg-gradient-to-r from-blue-200 to-blue-400 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-md">
        <h2 className="text-2xl font-bold text-center mb-4">Selected Employee List</h2>
        <div className="space-y-2">
          <p><strong>ID:</strong> {employee.empId}</p>
          <p><strong>Name:</strong> {employee.empName}</p>
          <p><strong>Department:</strong> {employee.department}</p>
          <p><strong>Designation:</strong> {employee.designation}</p>
          <p><strong>Monthly Salary:</strong> ${employee.salary}</p>
          <p><strong>Per Hour Salary:</strong> ${employee.hourlySalary}/hr</p>
          <p><strong>Per Day Salary:</strong> ${employee.dailySalary}/day</p>
        </div>
        <button
          className="mt-4 bg-gray-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600"
          onClick={() => navigate(-1)}
        >
          Go Back
        </button>
      </div>
    </div>
  );
}

export default SelectedEmployee;
