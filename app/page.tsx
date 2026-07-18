import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import Work from '@/components/sections/Work';
import Experience from '@/components/sections/Experience';
import Stack from '@/components/sections/Stack';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import SmoothScroll from '@/components/SmoothScroll';
import CommandPalette from '@/components/CommandPalette';

export default function Home() {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <Navbar />
      <CommandPalette />
      <main id="main" className="relative space-y-16 sm:space-y-24 lg:space-y-28">
        <Hero />
        <Work />
        <Experience />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}