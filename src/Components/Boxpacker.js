import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  FaClock,
  FaBox,
  FaRupeeSign,
  FaChartLine,
  FaUsers,
  FaFileExport,
  FaArrowLeft,
} from "react-icons/fa";

function Boxpacker() {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedEmployees = location.state?.updatedEmployees || [];

  const [manpower, setManpower] = useState(selectedEmployees.length);
  const [startTime, setStartTime] = useState("08:00");
  const [endTime, setEndTime] = useState("20:00");
  const [boxesPacked, setBoxesPacked] = useState(500);
  const [targetBoxes, setTargetBoxes] = useState(500);
  const [currentDate] = useState(new Date().toLocaleDateString());

  useEffect(() => {
    setManpower(selectedEmployees.length);
  }, [selectedEmployees]);

  const calculateTotalEmployeeSalary = () => {
    return selectedEmployees
      .reduce((sum, emp) => sum + (parseFloat(emp.totalSalary) || 0), 0)
      .toFixed(2);
  };

  const calculatePerBoxCost = () => {
    const totalSalary = calculateTotalEmployeeSalary();
    return boxesPacked > 0
      ? (totalSalary / boxesPacked).toFixed(2)
      : "0.00";
  };

  const calculateEfficiency = () => {
    return ((boxesPacked / targetBoxes) * 100).toFixed(2);
  };

  const navigateBack = () => {
    navigate("/employee-display", { state: { selectedEmployees } });
  };

  const exportData = () => {
    const data = `Date: ${currentDate}\nManpower: ${manpower}\nTotal Cost: ₹${calculateTotalEmployeeSalary()}\nBoxes Packed: ${boxesPacked}\nTarget Boxes: ${targetBoxes}\nEfficiency: ${calculateEfficiency()}%\nPer Box Cost: ₹${calculatePerBoxCost()}`;
    const blob = new Blob([data], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Boxpacker_Summary.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    Swal.fire("Success", "Data exported successfully!", "success");
  };

  return (
    <div className="mt-[100px] p-4 min-h-screen bg-gray-100 flex flex-col items-center text-base md:text-lg">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center text-blue-800">
        Boxpacker Summary
      </h1>

      {/* Input Fields */}
      <div className="bg-white p-4 md:p-6 rounded-lg shadow-lg w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block font-semibold mb-1">
            <FaClock className="inline mr-2" />
            Start Time:
          </label>
          <input
            type="time"
            className="w-full p-2 border border-gray-300 rounded-lg"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />
        </div>
        <div>
          <label className="block font-semibold mb-1">
            <FaClock className="inline mr-2" />
            End Time:
          </label>
          <input
            type="time"
            className="w-full p-2 border border-gray-300 rounded-lg"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
        </div>
        <div>
          <label className="block font-semibold mb-1">
            <FaChartLine className="inline mr-2" />
            Target Boxes:
          </label>
          <input
            type="number"
            className="w-full p-2 border border-gray-300 rounded-lg"
            value={targetBoxes}
            onChange={(e) => setTargetBoxes(parseInt(e.target.value) || 0)}
          />
        </div>
      </div>

      {/* Summary Section */}
      <div className="bg-white p-4 md:p-6 mt-6 rounded-lg shadow-lg w-full max-w-5xl grid grid-cols-2 md:grid-cols-3 gap-4 font-semibold">
        <p>
          <FaUsers className="inline mr-2 text-blue-500" />
          Manpower: {manpower}
        </p>
        <p>
          <FaRupeeSign className="inline mr-2 text-green-500" />
          Total Cost: ₹{calculateTotalEmployeeSalary()}
        </p>
        <div>
          <label className="block font-semibold mb-1">
            <FaBox className="inline mr-2 text-yellow-500" />
            Boxes Packed:
          </label>
          <input
            type="number"
            className="w-full p-2 border border-gray-300 rounded-lg"
            value={boxesPacked}
            onChange={(e) => setBoxesPacked(parseInt(e.target.value) || 0)}
          />
        </div>

        <p className="bg-green-100 text-green-800 px-4 py-2 rounded-lg flex items-center">
          <FaBox className="inline mr-2 text-red-500" />
          Target Boxes: {targetBoxes}
        </p>

        <p
          className={`px-4 py-2 rounded-lg flex items-center ${
            calculateEfficiency() >= 100
              ? "bg-lime-100 text-lime-800 font-bold animate-pulse"
              : "text-gray-800"
          }`}
        >
          <FaChartLine className="inline mr-2 text-purple-500" />
          Efficiency: {calculateEfficiency()}%
        </p>

        <p
          className={`px-4 py-2 rounded-lg flex items-center ${
            calculatePerBoxCost() < 5
              ? "bg-yellow-100 text-yellow-900 font-bold"
              : "text-gray-800"
          }`}
        >
          <FaRupeeSign className="inline mr-2 text-gray-700" />
          Per Box Cost: ₹{calculatePerBoxCost()}
        </p>
      </div>

      {/* Table */}
      <div className="bg-white p-4 md:p-6 mt-6 rounded-lg shadow-lg w-full max-w-5xl">
        <h2 className="text-xl md:text-2xl font-semibold mb-4">
          Selected Employees
        </h2>
        <div className="overflow-x-auto text-sm md:text-base">
          <table className="table-auto w-full border-collapse">
            <thead>
              <tr className="bg-blue-500 text-white">
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Hours</th>
                <th className="px-4 py-2">Hourly Salary</th>
                <th className="px-4 py-2">Total Salary</th>
              </tr>
            </thead>
            <tbody>
              {selectedEmployees.map((emp, index) => (
                <tr
                  key={index}
                  className={`${index % 2 === 0 ? "bg-gray-100" : "bg-white"}`}
                >
                  <td className="border px-4 py-2">{emp.empId}</td>
                  <td className="border px-4 py-2">{emp.empName}</td>
                  <td className="border px-4 py-2">{emp.totalHours}</td>
                  <td className="border px-4 py-2">₹{emp.hourlySalary}</td>
                  <td className="border px-4 py-2">₹{emp.totalSalary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex flex-wrap gap-4 justify-center sm:justify-between items-center w-full max-w-5xl px-2">
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center justify-center w-auto"
          onClick={exportData}
        >
          <FaFileExport className="mr-2" /> Export
        </button>
        <button
          className="bg-gray-600 text-white px-4 py-2 rounded-lg flex items-center justify-center w-auto"
          onClick={navigateBack}
        >
          <FaArrowLeft className="mr-2" /> Back
        </button>
      </div>
    </div>
  );
}

export default Boxpacker;
