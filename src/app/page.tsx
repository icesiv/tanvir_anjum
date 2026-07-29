import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedCounters from '@/components/AnimatedCounters';
import HeroSection from '@/components/HeroSection';
import MarqueeSection from '@/components/MarqueeSection';
import PhilosophySection from '@/components/PhilosophySection';
import PillarsSection from '@/components/PillarsSection';
import InsightsSection from '@/components/InsightsSection';
import ResumeSection from '@/components/ResumeSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Tanvir Anjum — Leadership, Growth & Strategic Insight',
  description:
    'Senior Executive Director at Walton Hi-Tech Industries PLC. Sharing practical insights on strategic leadership, scaling enterprises (100 Cr to 600 Cr BDT), corporate governance, and lifelong learning.',
  keywords: [
    'Tanvir Anjum',
    'Tanvir Anjum Walton',
    'Senior Executive Director',
    'Walton Hi-Tech Industries PLC',
    'Strategic Leadership',
    'Business Scaling Bangladesh',
    'EHS Management',
    'Maritime Engineering',
    'Sembcorp Marine UK',
    'Anglia Ruskin MBA',
    'IUT Mechanical Engineering',
    'Better Bangladesh Tomorrow',
    'UN SDG Leadership',
  ],
  alternates: {
    canonical: 'https://tanviranjum.com',
  },
  openGraph: {
    title: 'Tanvir Anjum — Leadership, Growth & Strategic Insight',
    description:
      'Senior Executive Director at Walton Hi-Tech Industries PLC. 13+ years across maritime engineering, EHS management, and corporate strategy.',
    url: 'https://tanviranjum.com',
    siteName: 'Tanvir Anjum',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tanvir Anjum — Leadership, Growth & Strategic Insight',
    description:
      'Senior Executive Director at Walton Hi-Tech Industries PLC. Practical insights on strategic leadership, business scaling, and lifelong learning.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Tanvir Anjum',
  jobTitle: 'Senior Executive Director',
  worksFor: {
    '@type': 'Organization',
    name: 'Walton Hi-Tech Industries PLC.',
  },
  url: 'https://tanviranjum.com',
  email: 'tanviranjum071423@yahoo.com',
  telephone: '+8801316449437',
  sameAs: ['https://www.linkedin.com/in/tanvir-anjum-27b5842a9/'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dhaka',
    addressCountry: 'Bangladesh',
  },
  alumniOf: [
    {
      '@type': 'EducationalOrganization',
      name: 'Anglia Ruskin University',
    },
    {
      '@type': 'EducationalOrganization',
      name: 'Islamic University of Technology',
    },
  ],
};

export default function HomePage() {
  return (
    <>
      {/* Structured JSON-LD Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Client-side animations controller */}
      <ScrollReveal />
      <AnimatedCounters />

      {/* SECTIONS */}
      <Navbar />
      <HeroSection />
      <MarqueeSection />
      <PhilosophySection />
      <PillarsSection />
      <InsightsSection />
      <ResumeSection />
      <ContactSection />
      <Footer />
    </>
  );
}
