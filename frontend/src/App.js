import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import { CategoryProvider } from "./context/CategoryContext";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import FloatingNexus from "./components/FloatingNexus";

import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import IndustriesPage from "./pages/IndustriesPage";
import ModulesIndexPage from "./pages/ModulesIndexPage";
import ModulePage from "./pages/ModulePage";
import PricingPage from "./pages/PricingPage";
import CaseStudiesPage from "./pages/CaseStudiesPage";
import ContactPage from "./pages/ContactPage";
import DemoPage from "./pages/DemoPage";
import NexusPage from "./pages/NexusPage";
import AdminPage from "./pages/AdminPage";

function App() {
  return (
    <div className="App min-h-screen bg-zinc-950 text-zinc-50">
      <CategoryProvider>
        <BrowserRouter>
          <Navigation />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/modules" element={<ModulesIndexPage />} />
            <Route path="/modules/:id" element={<ModulePage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/demo" element={<DemoPage />} />
            <Route path="/nexus" element={<NexusPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
          <FloatingNexus />
          <Footer />
          <Toaster position="top-right" theme="dark" richColors />
        </BrowserRouter>
      </CategoryProvider>
    </div>
  );
}

export default App;
