import React, { useState } from "react";

const CreateTask = () => {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");
const submitHandler = (e) => {
  e.preventDefault();

  const newTask = {
    title: taskTitle,
    description: taskDescription,
    date: taskDate,
    category,
    active: false,
    newTask: true,
    completed: false,
    failed: false,
  };

  // ✅ SAFE PARSE
  const data = JSON.parse(localStorage.getItem("employees")) || [];

  console.log("Before adding task:", data);

  data.forEach((emp) => {
    if (assignTo === emp.firstName) {
      emp.tasks.push(newTask);
    }
  });

  console.log("After adding task:", data);

  localStorage.setItem("employees", JSON.stringify(data));

  setTaskTitle("");
  setTaskDescription("");
  setTaskDate("");
  setAssignTo("");
  setCategory("");
};


  return (
    <div className="mt-7 rounded-lg bg-[#1c1c1c] p-6">
      <form onSubmit={submitHandler} className="flex w-full gap-10">
        
        {/* Left Section */}
        <div className="flex w-1/2 flex-col gap-4">
          <div>
            <h3 className="mb-1 text-sm text-gray-300">Task Title</h3>
            <input
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              type="text"
              placeholder="Make a UI design"
              className="w-full rounded border border-gray-600 bg-transparent px-3 py-2 outline-none"
            />
          </div>

          <div>
            <h3 className="mb-1 text-sm text-gray-300">Date</h3>
            <input
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
              type="date"
              className="w-full rounded border border-gray-600 bg-transparent px-3 py-2 text-gray-400 outline-none"
            />
          </div>

          <div>
            <h3 className="mb-1 text-sm text-gray-300">Assign to</h3>
            <input
              value={assignTo}
              onChange={(e) => setAssignTo(e.target.value)}
              type="text"
              placeholder="Employee name"
              className="w-full rounded border border-gray-600 bg-transparent px-3 py-2 outline-none"
            />
          </div>

          <div>
            <h3 className="mb-1 text-sm text-gray-300">Category</h3>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              type="text"
              placeholder="Design, Dev, etc"
              className="w-full rounded border border-gray-600 bg-transparent px-3 py-2 outline-none"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex w-1/2 flex-col justify-between">
          <div>
            <h3 className="mb-1 text-sm text-gray-300">Description</h3>
            <textarea
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
              rows="10"
              className="w-full resize-none rounded border border-gray-600 bg-transparent px-3 py-2 outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="mt-4 rounded bg-green-500 py-3 font-semibold text-black"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
