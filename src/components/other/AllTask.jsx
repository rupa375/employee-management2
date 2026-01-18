import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const authData = useContext(AuthContext);

  if (!authData?.employees?.length) {
    return <p className="text-white">No employees found</p>;
  }

  return (
    <div className="bg-[#1c1c1c] p-5 rounded mt-5">
      {/* Header */}
      <div className="bg-red-400 mb-2 py-2 px-4 flex justify-between rounded">
        <h2 className="text-lg font-medium w-1/5">Employee Name</h2>
        <h3 className="text-lg font-medium w-1/5">New Task</h3>
        <h5 className="text-lg font-medium w-1/5">Active Task</h5>
        <h5 className="text-lg font-medium w-1/5">Completed</h5>
        <h5 className="text-lg font-medium w-1/5">Failed</h5>
      </div>

      {/* Employee Rows */}
      {authData.employees.map((emp) => (
        <div
          key={emp.id}
          className="border-2 border-emerald-500 mb-2 py-2 px-4 flex justify-between rounded"
        >
          <h2 className="text-lg font-medium w-1/5 text-white">
            {emp.firstName}
          </h2>

          <h3 className="text-lg font-medium w-1/5 text-blue-400">
            {emp.taskCount.newTask}
          </h3>

          <h5 className="text-lg font-medium w-1/5 text-yellow-400">
            {emp.taskCount.active}
          </h5>

          <h5 className="text-lg font-medium w-1/5 text-green-400">
            {emp.taskCount.completed}
          </h5>

          <h5 className="text-lg font-medium w-1/5 text-red-600">
            {emp.taskCount.failed}
          </h5>
        </div>
      ))}
    </div>
  );
};

export default AllTask;
