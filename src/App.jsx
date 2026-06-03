import { useLoader } from "./hooks/useLoader";

import Loader   from "./components/Loader";
import Navbar   from "./components/Navbar";
import Hero     from "./components/Hero";
import Services from "./components/Services";
import Solucoes from "./components/sections/Solucoes";
import Pricing  from "./components/sections/Pricing";
import Sobre    from "./components/sections/Sobre";
import Blog     from "./components/sections/Blog";
import Footer   from "./components/Footer";

import "./styles/global.css";
import "./styles/loader.css";
import "./styles/landing.css";

export default function App() {
  const { progress, loaded, showPage } = useLoader();

  return (
    <>
      <Loader progress={progress} exit={loaded} />

      {/* Navbar fora do .page — evita que transform do .page quebre o position:fixed do menu mobile */}
      <Navbar />

      <div className={`page${showPage ? " visible" : ""}`}>
        <Hero />
        <section id="solucoes"><Solucoes /></section>
        <section id="produtos"><Pricing /></section>
        <section id="sobre"><Sobre /></section>
        <section id="blog"><Blog /></section>
        <Footer />
      </div>
    </>
  );
}
