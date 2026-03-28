import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { CategoriesSection } from './components/sections/CategoriesSection';
import { AdvantagesSection } from './components/sections/AdvantagesSection';
import { ReviewsSection } from './components/sections/ReviewsSection';
import { BranchesSection } from './components/sections/BranchesSection';
import { ContactSection } from './components/sections/ContactSection';
import { Seo } from './components/seo/Seo';

export default function App() {
  return (
    <div className="min-h-screen bg-surface font-body text-on-surface selection:bg-tertiary-fixed selection:text-on-tertiary-fixed">
      <Seo />
      <Navbar />
      <main id="top" className="scroll-mt-24 pt-20 sm:pt-24">
        <HeroSection />
        <AboutSection />
        <CategoriesSection />
        <AdvantagesSection />
        <ReviewsSection />
        <BranchesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
