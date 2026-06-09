import { useNavigate } from "react-router-dom";

function FinalButton() {

  const navigate = useNavigate();

  const startNewJourney = () => {
    localStorage.removeItem("tasks");
    navigate("/");
  };

  return (

    <>

      {/* BOOK BUTTON */}

      <button
        onClick={startNewJourney}
        className="absolute top-[430px] left-[720px] w-[170px] h-[130px] cursor-pointer opacity-0"
      >
      </button>

      {/* BROWN SLATE TEXT */}

      <div className="absolute top-175  left-1/2 -translate-x-1/2 text-center">

        <p className="font-['Cinzel'] text-xl font-bold text-[#f4d28d]">

          Click the book to start a New Journey!

        </p>

      </div>

    </>

  );
}

export default FinalButton;