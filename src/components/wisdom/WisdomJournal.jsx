import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DropAnchorButton from "./DropAnchorButton";

function WisdomJournal() {

  const navigate = useNavigate();

  const [wisdom, setWisdom] = useState("");

  const saveWisdom = () => {

    localStorage.setItem(
      "dailyWisdom",
      wisdom
    );

    navigate("/dashboard");
    
  };

  return (

    <div className="absolute top-52 left-52.5">

      <textarea

        value={wisdom}

        onChange={(e) =>
          setWisdom(e.target.value)
        }

        placeholder="Write today's wisdom..."

        className="w-95 h-105 bg-transparent resize-none outline-none text-[#3b2414] text-xl font-semibold p-4"

      />

      <DropAnchorButton wisdom={wisdom} />

    </div>

  );
}

export default WisdomJournal;