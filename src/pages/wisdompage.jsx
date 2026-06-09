import WisdomJournal from "../components/wisdom/WisdomJournal";
import wisdomBg from "../assets/backgrounds/wisdom.png";

function WisdomPage() {

  return (

    <div className="relative w-full h-screen overflow-hidden">

      <img
        src={wisdomBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      <WisdomJournal />

    </div>

  );
}

export default WisdomPage;