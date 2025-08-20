import React from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import FeaturesSection from './FeaturesSection';
import AboutSection from './AboutSection';
import ContactSection from './ContactSection';
import Footer from './Footer';

const LandingPage: React.FC = () => {
  const handleNavigate = (path: string) => {
    console.log("Navigate to:", path);
  };

  const handleScroll = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen w-full">
      <Navbar onNavigate={handleNavigate} onScroll={handleScroll} />
      <main className="w-full">
        <HeroSection onNavigate={handleNavigate} />
        <FeaturesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
