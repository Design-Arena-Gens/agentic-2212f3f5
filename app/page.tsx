import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="container">
          <Skills />
          <div className="hr" />
          <Projects />
          <div className="hr" />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
