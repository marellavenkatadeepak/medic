'use client';

import HeroSection from '@/components/landing/HeroSection';
import VideoSection from '@/components/landing/VideoSection';
import FeatureGrid from '@/components/landing/FeatureGrid';
import HowItWorksSection from '@/components/landing/HowItWorksSection';
import Footer from '@/components/landing/Footer';



export default function LandingPage() {
  return (
    <div className="min-h-screen bg-grid">
      <HeroSection />
      <VideoSection />
      <FeatureGrid />
      <HowItWorksSection />
      <Footer />
    </div>
  );
}
