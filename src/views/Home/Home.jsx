import React from 'react';
import './Home.css';
import Hero from '../../components/Hero/Hero';
import About from '../../components/About/About';
import Features from '../../components/Features/Features';
import StatesSection from '../../components/StatesSection/StatesSection';
import Testimonials from '../../components/Testimonials/Testimonials';
import CTASection from '../../components/CTASection/CTASection';

const Home = () => {
  return (
    <div className="homemain">
      <Hero />
      <About />
      <Features />
      <StatesSection />
      <Testimonials />
      <CTASection />
    </div>
  );
};

export default Home;
