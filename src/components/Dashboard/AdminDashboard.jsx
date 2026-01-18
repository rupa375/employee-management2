import React from "react";
import Header from "../other/Header";
import CreateTask  from "../other/CreateTask";
import AllTask from "../other/AllTask";

const AdminDashboard = (props) => {
  return (
    <div className="min-h-screen w-full bg-black p-10 text-white">
      <Header changeUser={props.changeUser} />
      <CreateTask/>
      <AllTask/>
      
    </div>
  );
};

export default AdminDashboard;
