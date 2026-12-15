import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Documents } from "./components/Documents";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Reviews } from "./components/Reviews";
import { Services } from "./components/Services";

export const App = () => (
  <>
    <Header />
    <main>
      <Hero />
      <About />
      <Services />
      <Documents />
      <Reviews />
      <Contact />
    </main>
    <Footer />
  </>
);
