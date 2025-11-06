import { useLocation } from "react-router-dom";
import { Outlet } from "react-router";
import { TaskPageHeading } from "../components/TaskPageHeading";
import { TaskTable } from "../components/TaskTable";

import "./taskPage.css";

export const TasksPage = ({ tasks, setTasks, originalData }) => {
  //////////// // Render only the child component via Outlet///////

  const location = useLocation();
  if (location.pathname.startsWith("/tasks/new")) {
    return <Outlet />;
  }
  return (
    <div className="page-container">
      <TaskPageHeading />
      <TaskTable
        tasks={tasks}
        setTasks={setTasks}
        originalData={originalData}
      />
    </div>
  );
};
