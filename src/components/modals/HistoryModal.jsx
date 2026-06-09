

import historyData from "../../data/historyData";

function HistoryModal({ setShowHistory }) {

  return (

    <div className="fixed inset-0 flex items-center justify-center z-50">

      {/* MAIN CONTAINER */}

      <div className="relative w-[95%] max-w-7xl h-[500px] rounded-3xl overflow-hidden shadow-2xl">

        {/* Background */}

        <img
          src={historyBg}
          alt="History Background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-black/10"></div>

        {/* CONTENT */}

        <div className="relative z-10 flex h-full">

          {/* LEFT PANEL */}

          <div className="w-[320px] bg-[#e8cfaa]/88 border-r border-[#8b5e3c]/40 px-6 py-6">

            <h2 className="text-4xl font-['Cinzel'] text-[#4b2e1e] text-center mb-8">
              History
            </h2>

            {/* TABLE HEADER */}

            <div className="grid grid-cols-3 text-lg font-semibold text-[#4b2e1e] mb-4 border-b border-[#8b5e3c]/40 pb-2">

              <span>Day</span>
              <span>Date</span>
              <span>Status</span>

            </div>

            {/* HISTORY ITEMS */}

            <div className="space-y-4">

              {
                historyData.map((item) => (

                  <div
                    key={item.id}
                    className="
                      grid
                      grid-cols-3

                      items-center

                      bg-[#f3e2c7]/70

                      rounded-lg

                      px-3
                      py-3

                      text-[#3b2414]

                      font-['Playfair_Display']

                      hover:scale-[1.02]
                      transition

                      cursor-pointer
                    "
                  >

                    <span>{item.day}</span>

                    <span>{item.date}</span>

                    <span>{item.status}</span>

                  </div>

                ))
              }

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="flex-1 flex flex-col items-center justify-center text-[#4b2e1e]">

            <h2 className="text-6xl font-['Cinzel'] mb-6">
              Day 2
            </h2>

            <p className="text-3xl font-['Playfair_Display']">
              All Tasks Completed!
            </p>

            <p className="mt-6 text-2xl italic">
              "Every step forward makes the captain stronger."
            </p>

          </div>

        </div>

        {/* CLOSE BUTTON */}

        <button
          onClick={() => setShowHistory(false)}
          className="absolute top-4 right-4 z-50 w-14 h-14 rounded-full bg-[#f0d7b2] text-[#4b2e1e] text-4xl font-bold shadow-2xl hover:scale-110 transition cursor-pointer"
        >
          ×
        </button>

      </div>

    </div>
  );
}

export default HistoryModal;
