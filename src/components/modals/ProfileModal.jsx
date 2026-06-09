import profileBg from "../../assets/backgrounds/profile.png";
import profileImg from "../../assets/backgrounds/me.png";

function ProfileModal({ setShowProfile }) {
  return (

    <div className="fixed inset-0 flex items-center justify-center z-50">

      {/* Main Container */}

      <div className="relative w-[90%] max-w-6xl h-[320px] rounded-3xl overflow-hidden shadow-2xl">

        {/* Background Image */}

        <img
          src={profileBg}
          alt="Profile Background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark Overlay */}

        <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]"></div>

        {/* Main Content */}

        <div className="relative z-10 flex h-full">

          {/* LEFT PANEL */}

          <div className="w-[430px] bg-[#ead2b0]/88 backdrop-blur-md border-r border-[#8b5e3c]/40 flex flex-col items-center px-8 py-6">

            {/* Profile Image */}

            <img
              src={profileImg}
              alt="Rudra Chauhan"
              className="w-34 h-34 rounded-full border-4 border-black object-cover shadow-2xl"
            />

            {/* Name */}

            <h2 className="mt-4 text-4xl font-['Cinzel'] text-[#4b2e1e] font-semibold text-center top-20">
              Rudra Chauhan
            </h2>
            <br/>

            {/* Details */}

            <div className="mt-6 w-full space-y-4 text-[#3b2414] font-['Playfair_Display'] text-xl">

              <div className="grid grid-cols-2 items-center">
                <span className="font-semibold text-center">Age</span>
                <span className="text-center">20</span>
              </div>

              <div className="grid grid-cols-2 items-center">
                <span className="font-semibold text-center">Phone</span>
                <span className="text-center">+91 63525 11429</span>
              </div>

              <div className="grid grid-cols-2 items-center">
                <span className="font-semibold text-center">Email</span>
                <span className="text-center break-words text-base">
                  chauhanrudra0018@gmail.com
                </span>
              </div>

              <div className="grid grid-cols-2 items-center">
                <span className="font-semibold text-center">Ethos</span>
                <span className="text-center">
                  Hidden Strategic Serene
                </span>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="flex-1"></div>

        </div>

        {/* CLOSE BUTTON */}

        <button
          onClick={() => setShowProfile(false)}
          className="absolute top-4 right-4 z-50 w-14 h-14 rounded-full bg-[#f0d7b2] text-[#4b2e1e] text-4xl font-bold shadow-2xl hover:scale-110 transition cursor-pointer"
        >
          ×
        </button>

      </div>

    </div>
  );
}

export default ProfileModal;