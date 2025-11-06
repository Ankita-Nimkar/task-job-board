import { Header } from "./components/Header.jsx";
import { TasksPage } from "./pages/TasksPage.jsx";
import { Routes, Route } from "react-router";
import { JobsPage } from "./pages/JobsPage.jsx";
import { LoginPage } from "./pages/LoginPage";
import { NewTaskPage } from "./pages/NewTaskPage";
import { useState, useEffect } from "react";
import "./App.css";
function App() {
  const initialData = [
    {
      title: "edit the app",
      status: "In progress",
      priority: "Low",
      category: "Work",
      id: crypto.randomUUID(),
    },
    {
      title: "Build this app",
      status: "Done",
      priority: "Medium",
      category: "Personal",
      id: crypto.randomUUID(),
    },
  ];

  const [tasks, setTasks] = useState(() => {
    const storedData = localStorage.getItem("myArrayOfObjects");
    return storedData ? JSON.parse(storedData) : initialData;
  });

  useEffect(() => {
    localStorage.setItem("myArrayOfObjects", JSON.stringify(tasks));
  }, [tasks]); // The effect runs whenever 'data' changes

  const [originalData, setOriginalData] = useState(() => {
    const storedData = localStorage.getItem("myArrayOfObjects");
    return storedData ? JSON.parse(storedData) : initialData;
  });

  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={<TasksPage tasks={tasks} setTasks={setTasks} />}
        />

        <Route
          path="/tasks"
          element={
            <TasksPage
              tasks={tasks}
              setTasks={setTasks}
              originalData={originalData}
            />
          }
        >
          <Route
            path="new"
            element={<NewTaskPage task={tasks} setTasks={setTasks} />}
          />
        </Route>

        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </>
  );
}

export default App;
