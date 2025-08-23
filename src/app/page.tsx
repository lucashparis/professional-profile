'use client';

import '../i18nify';
import HomeSection from "./sections/Home";
import FormationSection from "./sections/Formation";
import ServicesSection from "./sections/Service";
import TimelineSection from "./sections/Timeline";
import Portfolio from "./sections/Portfolio";
import Feedback from "./sections/Feedback";
import Footer from "./sections/Footer";
import Menu from "./sections/Menu";
import WhatsAppButton from "./components/WhatsAppButton";
import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Meu Projeto</title>
        <meta name="description" content="Descrição breve do meu projeto" />
      </Head>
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
