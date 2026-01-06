import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./Home";
import About from "./pages/About";
import HowItWorks from "./common/HowItWorks";
import Terms from "./pages/Terms";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import EthicalGuidelines from "./pages/EthicalGuidelines";
import FAQ from "./pages/FAQ";
import Register from "./auth/Register";
import Login from "./auth/Login";

import DonorRegister from "./donor/DonorRegister";
import DonorProfile from "./donor/DonorProfile";

import RecipientRegister from "./recipient/RecipientRegister";
import RecipientProfile from "./recipient/RecipientProfile";
import OrganGallery from "./common/OrganGallery";

import Notifications from "./common/Notifications";
import AdminDashboard from "./admin/AdminDashboard";
import Dashboard from "./common/DashBoard";
//import HowItWorks from "./HowItWorks";
import KidneyPage from "./pages/organs/KidneyPage";
import HeartPage from "./pages/organs/HeartPage";
import LiverPage from "./pages/organs/LiverPage";
import LungsPage from "./pages/organs/LungsPage";
import CorneaPage from "./pages/organs/CorneaPage";
import PancreasPage from "./pages/organs/PancreasPage";
function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route path="/about" element={<About />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/ethical-guidelines" element={<EthicalGuidelines />} />
        <Route path="/faq" element={<FAQ />} />

        <Route path="/donor/register" element={<DonorRegister />} />
        <Route path="/donor" element={<DonorProfile />} />

        <Route path="/recipient/register" element={<RecipientRegister />} />
        <Route path="/recipient" element={<RecipientProfile />} />

        <Route path="/organ-gallery" element={<OrganGallery />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/admin" element={<AdminDashboard />} />
<Route path="/dashboard" element={<Dashboard />} />
       <Route path="/organs/kidney" element={<KidneyPage />} />
        <Route path="/organs/heart" element={<HeartPage />} />
        <Route path="/organs/liver" element={<LiverPage />} />
        <Route path="/organs/lungs" element={<LungsPage />} />
        <Route path="/organs/cornea" element={<CorneaPage />} />
        <Route path="/organs/pancreas" element={<PancreasPage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
