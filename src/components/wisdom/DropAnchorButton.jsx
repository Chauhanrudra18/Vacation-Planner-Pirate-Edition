import { useNavigate } from "react-router-dom";

function DropAnchorButton({ wisdom }) {

  const navigate = useNavigate();

  const handleDropAnchor = () => {

    localStorage.setItem(
      "dailyWisdom",
      wisdom
    );

    const history =
      JSON.parse(
        localStorage.getItem("history")
      ) || [];

    const today = new Date();

    const dateString =
      today.toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "long",
          year: "numeric"
        }
      );

    const tasks =
      JSON.parse(
        localStorage.getItem("tasks")
      ) || [];

    const incompleteTasks =
      tasks
        .filter(task => task.status === false)
        .map(task => task.task);

    const allCompleted =
      tasks.length > 0 &&
      tasks.every(
        task => task.status === true
      );

    const existingDay =
      history.find(
        item => item.date === dateString
      );

    if (!existingDay) {

      history.push({

        id: history.length + 1,

        date: dateString,

        wisdom: wisdom,

        allCompleted,

        incompleteTasks

      });

      localStorage.setItem(
        "history",
        JSON.stringify(history)
      );
    }

    navigate("/final");
  };

  return (

    <button
      onClick={handleDropAnchor}
      className="absolute top-40 left-[520px] w-[130px] h-[180px] opacity-0 cursor-pointer"
    >
    </button>

  );
}

export default DropAnchorButton;