import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import ServiceArea from "./components/ServiceArea";
import Reviews from "./components/Reviews";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import StickyCallBar from "./components/StickyCallBar";

export default function App() {
  return (
    <>
      <Header />
      <main className="pb-24 sm:pb-0">
        <Hero />
        <Services />
        <ServiceArea />
        <Reviews />
        <ContactForm />
      </main>
      <Footer />
      <StickyCallBar />
    </>
  );
}
