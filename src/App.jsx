
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import HowItWorks from "./components/HowItWorks";
import WhyUs from "./components/WhyUs";
// import CTA from "./components/CTA";
import Founder from "./components/Founder";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import VisionMission from "./components/VisionMission";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <WhyUs />
        <Founder />
        {/* <CTA /> */}
        <Contact />
        <VisionMission />
      </main>
      <Footer />
    </>
  );
}

export default App;
