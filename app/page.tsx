import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Process from "./components/Process";
import Gallery from "./components/Gallery";
import EmotionBand from "./components/EmotionBand";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Packages from "./components/Packages";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import { MotionProvider } from "./components/motion";

export default function Home() {
  return (
    <MotionProvider>
      <main>
        <Navbar />
        <Hero />
        <Services />
        <Process />
        <Gallery />
        <EmotionBand />
        <Stats />
        <Testimonials />
        <Packages />
        <ContactForm />
        <Footer />
        <WhatsAppFloat />
      </main>
    </MotionProvider>
  );
}
