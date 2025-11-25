import React from 'react';
import Header from "./components/Header.tsx";
import Hero from './components/Hero.tsx';
import Features from './components/Features.tsx';
import Process from './components/Process.tsx';
import WhyChooseUs from './components/WhyChooseUs.tsx';
import Services from './components/Services.tsx';
import ContactForm from './components/ContactForm.tsx';
import Footer from './components/Footer.tsx';

const App: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Features />
        <Process />
        <WhyChooseUs />
        <Services />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;