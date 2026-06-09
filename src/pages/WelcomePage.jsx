import { useNavigate } from "react-router-dom";

import FullscreenLayout from "../layouts/FullscreenLayout";

import beachBg from "../assets/backgrounds/beach_sunset.jpg";

function WelcomePage() {

  const navigate = useNavigate();

  return (
    <FullscreenLayout backgroundImage={beachBg}>

      {/* Invisible Coconut Button */}
      <button
        onClick={() => navigate("/dashboard")}
        className="font-['Great_Vibes'] absolute bottom-22 left-[38%] -translate-x-1/2 w-60 h-20  text-[#3b2414] rounded-full font-bold text-2xl   cursor-pointer bg-transparent"
      >
         
      </button>

    </FullscreenLayout>
  );
}

export default WelcomePage;