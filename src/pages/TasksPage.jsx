import { useState } from "react";
import tasksBg from "../assets/backgrounds/tasks.png";
import tasksData from "../data/tasksData";
import TaskTable from "../components/tasks/TaskTable";

function TasksPage() {

  const [tasks, setTasks] = useState(() => {

    const savedTasks =
      localStorage.getItem("tasks");

    return savedTasks
      ? JSON.parse(savedTasks)
      : tasksData;

  });
  return (
    <div className="relative w-full min-h-screen">

      <img
        src={tasksBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="relative z-10 flex justify-start">

        <TaskTable
          tasks={tasks}
          setTasks={setTasks}
        />

      </div>

    </div>
  );
}

export default TasksPage;
