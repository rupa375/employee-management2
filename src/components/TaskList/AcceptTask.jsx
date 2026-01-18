import React from "react";

const AcceptTask = ({data}) => {
  // console.log(data.title); 
  return (
    <div className="flex-shrink-0 h-full w-[300px] p-5 bg-red-400 rounded-xl">
      {/* Header: Priority and Date */}
      <div className="flex justify-between items-center">
        <span className="bg-purple-600 text-sm px-3 py-1 rounded">{data.category}</span>
        <span className="text-sm">{data.date}</span>
      </div>

      {/* Task Title */}
      <h2 className="mt-5 text-2xl font-semibold">{data.title}</h2>

      {/* Task Description */}
      <p className="text-sm mt-2">
       {data.description}
      </p>

      {/* Action Buttons */}
      <div className="flex justify-between mt-4">
        <button className="bg-green-500 py-1 px-2 text-sm rounded hover:bg-green-600 transition">
          Mark as Completed
        </button>
        <button className="bg-red-500 py-1 px-2 text-sm rounded hover:bg-red-600 transition">
          Mark as Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
