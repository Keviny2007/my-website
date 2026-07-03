import Nav from "./components/Nav";
import Hero from "./components/sections/Hero";
import About from "./components/sections/Header";
import News from "./components/sections/News";
import Publications from "./components/sections/Publications";
import Projects from "./components/sections/Projects";
import Footer from "./components/layout/Footer";

export default function App() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <News />
        <Publications />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
