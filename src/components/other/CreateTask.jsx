import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  const { userData, setUserData } = useContext(AuthContext);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    const newTask = {
      taskTitle,
      taskDescription,
      taskDate,
      category,
      active: false,
      newTask: true,
      completed: false,
      failed: false,
    };

    const updatedEmployees = userData.employees.map((emp) => {
      if (emp.firstName.toLowerCase() === assignTo.trim().toLowerCase()) {
        return {
          ...emp,
          tasks: [...emp.tasks, newTask],
          taskCount: {
            ...emp.taskCount,
            newTask: emp.taskCount.newTask + 1,
          },
        };
      }
      return emp;
    });

    setUserData({ ...userData, employees: updatedEmployees });

    // reset form
    setTaskTitle("");
    setTaskDescription("");
    setTaskDate("");
    setAssignTo("");
    setCategory("");
  };

  return (
    <div className="mt-7 rounded-lg bg-[#1c1c1c] p-6">
      <form onSubmit={submitHandler} className="flex w-full gap-10">
        <div className="flex w-1/2 flex-col gap-4">
          <div>
            <h3 className="mb-1 text-sm text-gray-300">Task Title</h3>
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="w-full rounded border border-gray-600 bg-transparent px-3 py-2 outline-none"
              required
            />
          </div>

          <div>
            <h3 className="mb-1 text-sm text-gray-300">Date</h3>
            <input
              type="date"
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
              className="w-full rounded border border-gray-600 bg-transparent px-3 py-2 text-gray-400 outline-none"
              required
            />
          </div>

          <div>
            <h3 className="mb-1 text-sm text-gray-300">Assign to</h3>
            <input
              type="text"
              value={assignTo}
              onChange={(e) => setAssignTo(e.target.value)}
              className="w-full rounded border border-gray-600 bg-transparent px-3 py-2 outline-none"
              required
            />
          </div>

          <div>
            <h3 className="mb-1 text-sm text-gray-300">Category</h3>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded border border-gray-600 bg-transparent px-3 py-2 outline-none"
              required
            />
          </div>
        </div>

        <div className="flex w-1/2 flex-col justify-between">
          <div>
            <h3 className="mb-1 text-sm text-gray-300">Description</h3>
            <textarea
              rows="10"
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
              className="w-full resize-none rounded border border-gray-600 bg-transparent px-3 py-2 outline-none"
              required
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
