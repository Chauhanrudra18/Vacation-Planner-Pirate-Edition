import { useNavigate } from "react-router-dom";
import profileImg from "../../assets/backgrounds/me.png";

function Navbar({ setShowProfile }) {

  const navigate = useNavigate();

  const currentDate = new Date();

  const formattedDate = currentDate.toLocaleDateString(
    "en-GB",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (

    <div className="w-full h-20 flex items-center justify-between px-10 border-b border-black text-[#4b2e1e] font-['Cinzel'] absolute top-0 left-0 z-50">

      {/* Profile */}

      <button
        onClick={() => setShowProfile(true)}
        className="flex items-center gap-4 cursor-pointer hover:scale-105 transition"
      >

        <img
          src={profileImg}
          alt="Rudra Chauhan"
          className="w-16 h-16 rounded-full border-2 border-[#4b2e1e] object-cover shadow-xl"
        />

        <span className="text-3xl font-semibold">
          Profile
        </span>

      </button>

      {/* Date */}

      <div className="text-2xl font-semibold">
        {formattedDate}
      </div>

      {/* History */}

      <button
        onClick={() => navigate("/history")}
        className="text-3xl font-semibold hover:scale-105 transition cursor-pointer"
      >
        History
      </button>

    </div>

  );
}

export default Navbar;