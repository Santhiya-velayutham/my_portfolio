import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { FaSave, FaListUl } from "react-icons/fa";

function EmployeeMaster() {
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("employees");
    return savedEmployees ? JSON.parse(savedEmployees) : [];
  });

  const [empId, setEmpId] = useState("");
  const [empName, setEmpName] = useState("");
  const [department, setDepartment] = useState(null);
  const [designation, setDesignation] = useState(null);
  const [salary, setSalary] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const [departmentOptions, setDepartmentOptions] = useState([]);
  const [designationOptions, setDesignationOptions] = useState([]);

  useEffect(() => {
    setDepartmentOptions([
      { value: "Production", label: "Production" },
      { value: "Packing", label: "Packing" },
      { value: "Assembly", label: "Assembly" },
      { value: "Sales", label: "Sales" },
    ]);
    setDesignationOptions([
      { value: "Operator", label: "Operator" },
      { value: "Helper", label: "Helper" },
    ]);
  }, []);

  const validateFields = () => {
    const newErrors = {};
    if (!empId) newErrors.empId = "Employee ID is required";
    else if (employees.some((e, index) => e.empId === empId && index !== editIndex)) {
      newErrors.empId = "Employee ID already exists";
    }

    if (!empName) newErrors.empName = "Employee Name is required";
    if (!department) newErrors.department = "Department is required";
    if (!designation) newErrors.designation = "Designation is required";
    if (!salary || isNaN(salary)) newErrors.salary = "Valid salary is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const addOrUpdateEmployee = () => {
    if (!validateFields()) return;

    const dailySalary = (parseFloat(salary) / 26).toFixed(2);
    const hourlySalary = (dailySalary / 8).toFixed(2);

    const newEmployee = {
      empId,
      empName,
      department: department.value,
      designation: designation.value,
      salary: parseFloat(salary),
      hourlySalary,
      dailySalary,
    };

    const updatedEmployees = [...employees];
    if (editIndex !== null) {
      updatedEmployees[editIndex] = newEmployee;
    } else {
      updatedEmployees.push(newEmployee);
    }

    setEmployees(updatedEmployees);
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    setEmpId("");
    setEmpName("");
    setDepartment(null);
    setDesignation(null);
    setSalary("");
    setEditIndex(null);
    setErrors({});

    navigate("/emplist", { state: { newEmployee } });
  };

  return (
    <div className="pt-24 min-h-screen overflow-x-hidden px-4 sm:px-6 md:px-8 ">
      <button
            onClick={() => {
              localStorage.clear();
              navigate("/costlogin");
            }}
            className="bg-red-500 float-right hover:bg-red-600 text-white font-medium px-2 py-2 rounded-md transition-all duration-200 text-sm"
          >
            🔒 Logout
          </button>
      
      <div className="max-w-4xl mx-auto rounded-xl p-6 animate-fade-in">
        {/* Title & Logout */}
        

        <div className="flex items-center justify-center mb-6 flex-wrap gap-3">
          
          <h1 className="text-4xl font-bold text-purple-800">Employee Master</h1>
         
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-lg font-semibold mb-1">Employee ID</label>
            <input
              type="text"
              value={empId}
              onChange={(e) => setEmpId(e.target.value)}
              className={`w-full p-3 border rounded-md focus:outline-none ${errors.empId ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-purple-500`}
            />
            {errors.empId && <p className="text-red-500 text-sm mt-1">{errors.empId}</p>}
          </div>

          <div>
            <label className="block text-lg font-semibold mb-1">Employee Name</label>
            <input
              type="text"
              value={empName}
              onChange={(e) => setEmpName(e.target.value)}
              className={`w-full p-3 border rounded-md focus:outline-none ${errors.empName ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-purple-500`}
            />
            {errors.empName && <p className="text-red-500 text-sm mt-1">{errors.empName}</p>}
          </div>

          <div>
            <label className="block text-lg font-semibold mb-1">Department</label>
            <Select
              value={department}
              onChange={setDepartment}
              options={departmentOptions}
              className="text-sm"
            />
            {errors.department && <p className="text-red-500 text-sm mt-1">{errors.department}</p>}
          </div>

          <div>
            <label className="block text-lg font-semibold mb-1">Designation</label>
            <Select
              value={designation}
              onChange={setDesignation}
              options={designationOptions}
              className="text-sm"
            />
            {errors.designation && <p className="text-red-500 text-sm mt-1">{errors.designation}</p>}
          </div>

          <div>
            <label className="block text-lg font-semibold mb-1">Monthly Salary</label>
            <input
              type="number"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className={`w-full p-3 border rounded-md focus:outline-none ${errors.salary ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-purple-500`}
            />
            {errors.salary && <p className="text-red-500 text-sm mt-1">{errors.salary}</p>}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mt-6">
          <button
            onClick={addOrUpdateEmployee}
            className="bg-green-500 hover:bg-green-600 text-white font-medium px-4 py-2 rounded-md transition-all duration-200"
          >
            <FaSave className="inline mr-2" /> {editIndex !== null ? "Update" : "Add"}
          </button>

          <button
            onClick={() => navigate("/emplist")}
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-4 py-2 rounded-md transition-all duration-200"
          >
            <FaListUl className="inline mr-2" /> View List
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeMaster;
