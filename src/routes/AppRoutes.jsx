import { BrowserRouter, Routes, Route } from "react-router-dom";

import WelcomePage from "../pages/WelcomePage";
import DashboardPage from "../pages/DashboardPage";
import HistoryPage from "../pages/HistoryPage";
import TasksPage from "../pages/TasksPage";
import WisdomPage from "../pages/WisdomPage";
import FinalPage from "../pages/FinalPage";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/wisdom" element={<WisdomPage />} />
        <Route path="/final" element={<FinalPage />} />       
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
