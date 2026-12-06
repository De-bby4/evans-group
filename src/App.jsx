
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import HowItWorks from "./components/HowItWorks";
import WhyUs from "./components/WhyUs";
// import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <WhyUs />
        {/* <CTA /> */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
