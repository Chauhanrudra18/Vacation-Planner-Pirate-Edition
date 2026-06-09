import { useNavigate } from "react-router-dom";
import openPearl from "../../assets/backgrounds/openPearl.png";
import closedPearl from "../../assets/backgrounds/closedPearl.png";

function TaskTable({ tasks, setTasks }) {

  const navigate = useNavigate();

  const updateTask = (id, value) => {

    const updated = tasks.map(task =>
      task.id === id
        ? { ...task, status: value }
        : task
    );

    setTasks(updated);

    localStorage.setItem(
      "tasks",
      JSON.stringify(updated)
    );

  };
  const allMarked = tasks.every(task => task.status !== null);
  const allCompleted = tasks.every(task => task.status === true);
  const pendingTasks = tasks.filter(task => task.status === false);

  return (

    <div className="absolute top-4 left-52 w-160 text-[#3b2414] font-['Cinzel']">

      {/* HEADER */}

      <div className="flex items-center text-lg font-bold mb-2 border border-[#3b2414] pb-2">

        <div className="w-16 text-center ">
          Task No.
        </div>

        <div className="w-72 ml-6 ">
          Task Name
        </div>

        <div className="w-56 " >
          Task Time
        </div>

        <div className="ml-6 ">
          Status
        </div>

      </div>

      {/* TASKS */}

      <div className="border border-[#3b2414] pb-2">

        {
          tasks.map(task => (

            <div
              key={task.id}
              className={`flex items-center h-12  transition-all border-b border-[#3b2414] duration-500 ${task.status === true ? "bg-green-500/15" : ""} ${task.status === false ? "bg-red-500/15" : ""}`}
            >

              <div className="w-16 text-center">
                {task.id}
              </div>

              <div className="w-72 ml-6 text-[15px] font-semibold">
                {task.task}
              </div>

              <div className="w-56 text-[15px]">
                {task.time}
              </div>

              <div className="flex gap-4 ml-6">

                <button
                  onClick={() => updateTask(task.id, true)}
                  className="cursor-pointer hover:scale-110 transition"
                >
                  <img
                    src={openPearl}
                    alt=""
                    className="w-7 h-7"
                  />
                </button>

                <button
                  onClick={() => updateTask(task.id, false)}
                  className="cursor-pointer hover:scale-110 transition"
                >
                  <img
                    src={closedPearl}
                    alt=""
                    className="w-7 h-7"
                  />
                </button>

              </div>

            </div>

          ))
        }

      </div>

      {/* RESULT */}

      {
        allMarked && (

          <div className="absolute top-135 left-20 w-125 text-center">

            {
              allCompleted ? (

                <>
                  <h2 className="text-3xl font-bold text-green-600">
                    All Tasks Completed
                  </h2>

                </>

              ) : (

                <>
                  <h2 className="text-3xl font-bold text-red-600">
                    All Tasks Not Completed
                  </h2>


                </>

              )
            }

          </div>

        )
      }

      {/* INVISIBLE SAIL BUTTON */}

      <button
        onClick={() => navigate("/wisdom")}
        className="absolute top-155 left-[250px] w-[260px] h-[80px] cursor-pointer"
      >
      </button>

    </div>

  );
}

export default TaskTable;