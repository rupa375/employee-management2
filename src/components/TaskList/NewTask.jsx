import React from "react";

const NewTask = ({ data }) => {
  // Safety check: if no data, don't crash
  if (!data) return null;

  return (
    <div className="flex-shrink-0 h-full w-[300px] p-5 bg-green-400 rounded-xl">
      {/* Header: Priority and Date */}
      <div className="flex justify-between items-center">
        <span className="bg-blue-600 text-sm px-3 py-1 rounded">
          {data.category }
        </span>
        <span className="text-sm">{data.date }</span>
      </div>

      {/* Task Title */}
      <h2 className="mt-5 text-2xl font-semibold">
        {data.title }
      </h2>

      {/* Task Description */}
      <p className="text-sm mt-2">
        {data.description }
      </p>

      {/* Accept Button */}
      <div className="mt-4">
        <button className="bg-green-600 text-white py-1 px-3 rounded hover:bg-green-700 transition">
          Accept Task
        </button>
      </div>
    </div>
  );
};

export default NewTask;
