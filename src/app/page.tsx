'use client';

import { useEffect } from "react";
import { restoreLanguage } from '../i18nify';
import HomeSection from "./sections/Home";
import FormationSection from "./sections/Formation";
import ServicesSection from "./sections/Service";
import TimelineSection from "./sections/Timeline";
import Portfolio from "./sections/Portfolio";
import Feedback from "./sections/Feedback";
import Footer from "./sections/Footer";
import Menu from "./sections/Menu";
import WhatsAppButton from "./components/WhatsAppButton";

export default function Home() {
  // After hydration, switch to the language chosen on a previous visit.
  useEffect(() => {
    restoreLanguage();
  }, []);

  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Menu />

        <main className="flex-1">
          <HomeSection />
          <FormationSection />
          <ServicesSection />
          <TimelineSection />
          <Portfolio />
          <Feedback />
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
}
