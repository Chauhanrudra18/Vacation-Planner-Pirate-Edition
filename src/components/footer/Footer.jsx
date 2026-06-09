import { useNavigate } from "react-router-dom";

function Footer() {

  const navigate = useNavigate();

  return (
    <div className="absolute bottom-14 left-50">

      <button
        onClick={() => navigate("/tasks")}
        className="text-[#ebae52] px-8 py-4 rounded-full text-4xl font-['Cinzel'] hover:scale-105 transition "
      >
        Keep Sailing!!
      </button>

    </div>
  );
}

export default Footer;