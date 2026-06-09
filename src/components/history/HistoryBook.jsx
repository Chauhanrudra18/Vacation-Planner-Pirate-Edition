import { useState } from "react";

import HistoryDetailModal from "./HistoryDetailModal";

function HistoryBook() {

  const [history, setHistory] = useState(

    JSON.parse(
      localStorage.getItem("history")
    ) || []

  );

  const [selectedDay, setSelectedDay] =
    useState(null);

  const [filter, setFilter] =
    useState("all");

  return (

    <>

      {/* FILTER BUTTONS */}

      <div className="absolute left-[55px] top-[375px] flex flex-col gap-[18px] z-20">

        <button
          onClick={() => setFilter("all")}
          className="w-[245px] h-[70px] opacity-0 cursor-pointer"
        >
        </button>

        <button
          onClick={() => setFilter("initial")}
          className="w-[245px] h-[70px] opacity-0 cursor-pointer"
        >
        </button>

        <button
          onClick={() => setFilter("momentum")}
          className="w-[245px] h-[70px] opacity-0 cursor-pointer"
        >
        </button>

        <button
          onClick={() => setFilter("conquer")}
          className="w-[245px] h-[70px] opacity-0 cursor-pointer"
        >
        </button>

      </div>
{/* ================================= */}
{/* DAY 1 - 7 BUTTONS */}
{/* ================================= */}

<button onClick={() => setSelectedDay(history[0])} className="absolute top-42 left-160 w-4.5 h-4.5  cursor-pointer z-30 "></button>
<button onClick={() => setSelectedDay(history[1])} className="absolute top-42 left-190 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[2])} className="absolute top-42 left-220 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[3])} className="absolute top-42 left-250 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[4])} className="absolute top-42 left-282 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[5])} className="absolute top-42 left-313 w-4.5 h-4.5 opacity-0 cursor-pointer z-30 "></button>
<button onClick={() => setSelectedDay(history[6])} className="absolute top-42 left-344 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>


{/* ================================= */}
{/* DAY 8 - 14 BUTTONS */}
{/* ================================= */}

<button onClick={() => setSelectedDay(history[7])} className="absolute top-72 left-160 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[8])} className="absolute top-72 left-190 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[9])} className="absolute top-72 left-220 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[10])} className="absolute top-72 left-250 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[11])} className="absolute top-72 left-282 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[12])} className="absolute top-72 left-313 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[13])} className="absolute top-72 left-344 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>


{/* ================================= */}
{/* DAY 15 - 21 BUTTONS */}
{/* ================================= */}

<button onClick={() => setSelectedDay(history[14])} className="absolute top-105 left-160 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[15])} className="absolute top-105 left-190 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[16])} className="absolute top-105 left-220 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[17])} className="absolute top-105 left-250 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[18])} className="absolute top-105 left-282 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[19])} className="absolute top-105 left-313 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[20])} className="absolute top-105 left-344 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>


{/* ================================= */}
{/* DAY 22 - 28 BUTTONS */}
{/* ================================= */}

<button onClick={() => setSelectedDay(history[21])} className="absolute top-137 left-160 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[22])} className="absolute top-137 left-190 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[23])} className="absolute top-137 left-220 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[24])} className="absolute top-137 left-250 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[25])} className="absolute top-137 left-282 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[26])} className="absolute top-137 left-313 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[27])} className="absolute top-137 left-344 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>


{/* ================================= */}
{/* DAY 29 - 30 BUTTONS */}
{/* ================================= */}

<div className="absolute top-0 left-179 text-[#4b2e1e] font-['Cinzel'] font-bold  ">

  <p className="text-2xl mt-1">
    Captain, Click the 🪶  pen to revisit a day's voyage.
  </p>

</div>

<button onClick={() => setSelectedDay(history[28])} className="absolute top-169 left-160 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>
<button onClick={() => setSelectedDay(history[29])} className="absolute top-169 left-190 w-4.5 h-4.5 opacity-0 cursor-pointer z-30"></button>     

      <HistoryDetailModal
        selectedDay={selectedDay}
        setSelectedDay={setSelectedDay}
        history={history}
        setHistory={setHistory}
      />

    </>

  );
}

export default HistoryBook;