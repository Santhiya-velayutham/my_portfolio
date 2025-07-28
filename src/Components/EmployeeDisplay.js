import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function EmployeeDisplay() {
  const location = useLocation();
  const navigate = useNavigate();
  const employees = location.state?.selectedEmployees || [];

  const getCurrentDate = () => new Date().toISOString().split("T")[0];

  const getTimePlusHour = (addHour = 0) => {
    const now = new Date();
    now.setHours(now.getHours() + addHour);
    return now.toTimeString().slice(0, 5); // "HH:MM"
  };

  const [employeeData, setEmployeeData] = useState([]);

  useEffect(() => {
    const today = getCurrentDate();
    const startTime = getTimePlusHour(0);
    const endTime = getTimePlusHour(8); // 1 hour later

    const initialized = employees.map((emp) => {
      const totalHours = 8;
      const totalSalary = (totalHours * parseFloat(emp.hourlySalary)).toFixed(2);
      return {
        ...emp,
        startDate: today,
        startTime,
        endDate: today,
        endTime,
        totalHours: totalHours.toFixed(2),
        totalSalary
      };
    });

    setEmployeeData(initialized);
  }, [employees]);

  const handleDateTimeChange = (index) => {
    const updated = [...employeeData];
    const { startDate, startTime, endDate, endTime, hourlySalary } = updated[index];

    if (startDate && startTime && endDate && endTime) {
      const start = new Date(`${startDate}T${startTime}:00`);
      const end = new Date(`${endDate}T${endTime}:00`);

      if (end <= start) {
        Swal.fire({
          icon: "warning",
          title: "Invalid Time Range",
          text: "End time must be after start time!",
          confirmButtonColor: "#f59e0b",
        });
        return;
      }

      const hours = Math.abs((end - start) / (1000 * 60 * 60));
      updated[index].totalHours = hours.toFixed(2);
      updated[index].totalSalary = (hours * hourlySalary).toFixed(2);
      setEmployeeData(updated);
    }
  };

  const handleBoxPackerNavigation = () => {
    const isValid = employeeData.every(emp => emp.totalHours !== "0.00" && emp.totalSalary !== "0.00");

    if (!isValid) {
      Swal.fire({
        icon: "error",
        title: "Incomplete Data",
        text: "Please fill in all required fields before proceeding!",
        confirmButtonColor: "#d33",
      });
      return;
    }

    const manpower = employeeData.length;
    const totalCost = employeeData.reduce((sum, emp) => sum + parseFloat(emp.totalSalary), 0).toFixed(2);

    navigate("/boxpacker", {
      state: {
        updatedEmployees: employeeData,
        manpower,
        totalCost,
        selectedEmployeeDetails: employeeData
      }
    });
  };

  return (
    <div className="pt-28 px-4 bg-gray-100 rounded-lg shadow-lg text-[14px] overflow-x-hidden">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">Selected Employees</h1>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 shadow text-[13.5px] md:text-[14.5px]">
          <thead>
            <tr className="bg-blue-600 text-white text-center">
              {[
                "Emp ID", "Name", "Dept", "Desig", "Hourly ($)",
                "Start Date", "Start Time", "End Date", "End Time",
                "Hours", "Total ($)"
              ].map((header) => (
                <th key={header} className="border px-2 py-2 whitespace-nowrap">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {employeeData.map((emp, index) => (
              <tr key={emp.empId} className="bg-white hover:bg-gray-100 text-center">
                {[emp.empId, emp.empName, emp.department, emp.designation, emp.hourlySalary]
                  .map((value, i) => (
                    <td key={i} className="border px-2 py-2 whitespace-nowrap">{value}</td>
                  ))}
                {["startDate", "startTime", "endDate", "endTime"].map((key) => (
                  <td key={key} className="border px-2 py-2">
                    <input
                      type={key.includes("Time") ? "time" : "date"}
                      value={emp[key]}
                      onChange={(e) => {
                        const updated = [...employeeData];
                        updated[index][key] = e.target.value;
                        setEmployeeData(updated);
                        handleDateTimeChange(index);
                      }}
                      className="border px-2 py-1 rounded-md w-full text-center focus:ring-2 focus:ring-blue-400 text-sm"
                    />
                  </td>
                ))}
                <td className="border px-2 py-2 font-bold text-blue-700">{emp.totalHours}</td>
                <td className="border px-2 py-2 font-bold text-green-700">{emp.totalSalary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mt-6 sm:justify-between sm:flex-nowrap">
        <button
          onClick={() => navigate("/emplist")}
          className="flex items-center justify-center bg-gray-800 hover:bg-gray-900 text-white text-sm px-3 py-2 rounded-md shadow transition-all w-40"
        >
          🔙 Go Back
        </button>

        <button
          onClick={handleBoxPackerNavigation}
          className="flex items-center justify-center bg-blue-600 hover:bg-blue-800 text-white text-sm px-3 py-2 rounded-md shadow transition-all w-40"
        >
          📦 View Selected
        </button>
      </div>
    </div>
  );
}

export default EmployeeDisplay;
