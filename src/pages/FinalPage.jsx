import finalBg from "../assets/backgrounds/endPage.png";
import FinalButton from "../components/final/FinalButton";

function FinalPage() {

  return (

    <div className="relative w-full h-screen overflow-hidden">

      <img
        src={finalBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      <FinalButton />

    </div>

  );
}

export default FinalPage;