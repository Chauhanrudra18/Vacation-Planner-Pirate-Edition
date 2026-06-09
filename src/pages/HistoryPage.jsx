import { useNavigate } from "react-router-dom";
import HistoryBook from "../components/history/HistoryBook";
import historyBg from "../assets/backgrounds/historyPage.png";

function HistoryPage() {

  const navigate = useNavigate();

  return (

    <div className="relative w-full h-screen overflow-hidden">

      <img
        src={historyBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      <button
        onClick={() => navigate("/dashboard")}
        className="absolute top-4 right-4 z-50 w-14 h-14 rounded-full bg-[#4b2e1e] text-[#f4d28d] text-4xl cursor-pointer hover:scale-110 transition"
      >
        ×
      </button>

      <HistoryBook />

    </div>

  );
}

export default HistoryPage;