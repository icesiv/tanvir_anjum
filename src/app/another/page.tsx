'use client';

import React, { useEffect } from 'react';
import Navbar from '@/app/another/components/Navbar';
import HeroSection from '@/app/another/components/HeroSection';
import AboutSection from '@/app/another/components/AboutSection';
import InsightsSection from '@/app/another/components/InsightsSection';
import QuoteSection from '@/app/another/components/QuoteSection';
import ExperienceSection from '@/app/another/components/ExperienceSection';
import EducationSection from '@/app/another/components/EducationSection';
import SkillsSection from '@/app/another/components/SkillsSection';
import ContactSection from '@/app/another/components/ContactSection';
import Footer from '@/app/another/components/Footer';

export default function Home() {
  useEffect(() => {
    // Fade-in animation on scroll via IntersectionObserver
    const fadeElements = document.querySelectorAll('.fade-in');
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    fadeElements.forEach((el) => observer.observe(el));

    return () => {
      fadeElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <InsightsSection />
      <QuoteSection />
      <ExperienceSection />
      <EducationSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </>
  );
}
