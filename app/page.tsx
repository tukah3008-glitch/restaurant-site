import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Menu } from "./components/Menu";
import { Reviews } from "./components/Reviews";
import { Visit } from "./components/Visit";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Gallery />
        <About />
        <Menu />
        <Reviews />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
