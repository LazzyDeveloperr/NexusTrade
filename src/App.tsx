/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarketPreview from './components/MarketPreview';
import Features from './components/Features';
import Stats from './components/Stats';
import PlatformPreview from './components/PlatformPreview';
import Security from './components/Security';
import Testimonials from './components/Testimonials';
import MobileApp from './components/MobileApp';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen selection:bg-blue-500/30 selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <MarketPreview />
        <Features />
        <Stats />
        <PlatformPreview />
        <Security />
        <Testimonials />
        <MobileApp />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
