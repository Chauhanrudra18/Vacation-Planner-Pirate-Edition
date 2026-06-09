import { useEffect, useState } from "react";

import FullscreenLayout from "../layouts/FullscreenLayout";

import Navbar from "../components/navbar/Navbar";
import QuoteSection from "../components/shared/QuoteSection";
import Footer from "../components/footer/Footer";

import ProfileModal from "../components/modals/ProfileModal";

import dashboardBg from "../assets/backgrounds/dashboard.png";

function DashboardPage() {

  const [showProfile, setShowProfile] = useState(false);

  const [wisdom, setWisdom] = useState("");

  useEffect(() => {

    const savedWisdom =
      localStorage.getItem("dailyWisdom");

    if (savedWisdom) {
      setWisdom(savedWisdom);
    }

  }, []);

  return (

    <FullscreenLayout backgroundImage={dashboardBg}>

      <Navbar
        setShowProfile={setShowProfile}
      />

      <QuoteSection wisdom={wisdom} />

      <Footer />

      {
        showProfile && (
          <ProfileModal
            setShowProfile={setShowProfile}
          />
        )
      }

    </FullscreenLayout>

  );
}

export default DashboardPage;