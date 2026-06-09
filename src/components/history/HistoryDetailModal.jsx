import historyCardBg from "../../assets/backgrounds/historyCard.png";

function HistoryDetailModal({
  selectedDay,
  setSelectedDay,
  history,
  setHistory
}) {

  if (!selectedDay) return null;

  const deleteDay = () => {

    const updated =
      history.filter(
        item => item.id !== selectedDay.id
      );

    setHistory(updated);

    localStorage.setItem(
      "history",
      JSON.stringify(updated)
    );

    setSelectedDay(null);

  };

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

      <div className="relative w-[1200px] h-[700px]">

        <img
          src={historyCardBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Wisdom */}

        <div className="absolute top-46 left-48 w-[800px] text-center text-[#3b2414]">

          <h2 className="font-['Cinzel'] text-2xl font-bold leading-relaxed">

            {
              selectedDay.wisdom
                ? selectedDay.wisdom
                : (
                  <>
                    कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।
                    <br />
                    मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥
                  </>
                )
            }

          </h2>



        </div>

        {/* Tasks */}

        <div className="absolute top-94 left-[230px] w-[720px] h-[150px] overflow-auto text-[#3b2414]">

          {
            selectedDay.allCompleted
              ? (
                <div className="flex items-center justify-center h-full">

                  <h2 className="text-3xl font-bold text-green-600">

                    All Tasks Completed

                  </h2>

                </div>
              )
              : (
                <div className="flex items-center justify-center h-full">

                  <h2 className="text-3xl font-bold text-red-600">

                    All Tasks Not Completed

                  </h2>

                </div>
              )
          }
        </div>

        {/* Delete Button */}

        <button
          onClick={deleteDay}
          className="absolute bottom-[72px] left-[190px] w-[310px] h-[70px] opacity-0 cursor-pointer"
        >
        </button>

        {/* Close Button */}

        <button
          onClick={() => setSelectedDay(null)}
          className="absolute bottom-[72px] right-[185px] w-[310px] h-[70px] opacity-0 cursor-pointer"
        >
        </button>

      </div>

    </div>

  );
}

export default HistoryDetailModal;