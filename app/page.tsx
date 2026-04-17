import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Gallery } from "./components/Gallery";
import { ContactCTA } from "./components/ContactCTA";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col w-full">
      <Header />
      <Hero />
      <Services />
      <Gallery />
      <ContactCTA />
      <Footer />
    </main>
  );
}
