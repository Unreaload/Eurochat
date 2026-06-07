import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import TrustSystem from "./components/TrustSystem";
import Communities from "./components/Communities";
import Pricing from "./components/Pricing";
import Waitlist from "./components/Waitlist";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <TrustSystem />
        <Communities />
        <Pricing />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
