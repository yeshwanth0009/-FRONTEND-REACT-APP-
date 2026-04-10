import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ContentPage from "./pages/ContentPage";
import DiscussionPage from "./pages/DiscussionPage";
import QuizPage from "./pages/QuizPage";
import LegalInsightsPage from "./pages/LegalInsightsPage";
import AIChatPage from "./pages/AIChatPage";

import AdminDashboard from "./pages/admin/AdminDashboard";
import CitizenDashboard from "./pages/citizen/CitizenDashboard";
import Educatordashboard from "./pages/educator/Educatordashboard";
import legalDashboard from "./pages/legal/legalDashboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/content" element={<ContentPage />} />
          <Route path="/discussions" element={<DiscussionPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/legal-insights" element={<LegalInsightsPage />} />
          <Route path="/ai-chat" element={<AIChatPage />} />

          <Route path="/citizen" element={<CitizenDashboard />} />
          <Route path="/educator" element={<Educatordashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/legal" element={<legalDashboard />} />
        </Routes>
      </div>

      <Footer />
    </BrowserRouter>
  );
}

export default App;