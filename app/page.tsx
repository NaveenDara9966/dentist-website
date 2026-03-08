import TopBar from '@/components/TopBar';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import Map from '@/components/Map';
import Footer from '@/components/Footer';
import StickyBottomBar from '@/components/StickyBottomBar';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <TopBar />
      <Navigation />
      <Hero />
      <Services />
      <Pricing />
      <Testimonials />
      <Map />
      <Footer />
      <StickyBottomBar />
    </main>
  );
}
