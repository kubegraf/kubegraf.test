import Nav from "./components/Nav";
import AuroraHero from "./components/AuroraHero";
import LogoMarquee from "./components/LogoMarquee";
import LoopReveal from "./components/LoopReveal";
import BentoFeatures from "./components/BentoFeatures";
import NumberCanvas from "./components/NumberCanvas";
import LiveProductCut from "./components/LiveProductCut";
import Comparison from "./components/Comparison";
import Voices from "./components/Voices";
import PricingClean from "./components/PricingClean";
import Manifesto from "./components/Manifesto";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Nav />
      <main>
        <AuroraHero />
        <LogoMarquee />
        <LoopReveal />
        <BentoFeatures />
        <LiveProductCut />
        <NumberCanvas />
        <Comparison />
        <Voices />
        <PricingClean />
        <Manifesto />
      </main>
      <Footer />
    </div>
  );
}
