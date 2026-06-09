function HistoryCard({ day, onOpen }) {

  return (

    <div className="relative w-28 h-36 border border-[#9d7b52] rounded-lg p-2 flex flex-col justify-between text-center">

      <div>

        <p className="text-sm font-bold text-[#3b2414]">
          {day.date}
        </p>

      </div>

      <div className="flex-1 flex items-center justify-center">

        <p className="text-[11px] text-[#4b2e1e] line-clamp-4 px-1">
          {day.wisdom || "No wisdom saved"}
        </p>

      </div>

      <button
        onClick={() => onOpen(day)}
        className="absolute bottom-1 right-1 text-lg cursor-pointer hover:scale-125 transition"
      >
        🪶
      </button>

    </div>

  );
}

export default HistoryCard;