import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Services from '../components/Services';
import Certifications from '../components/Certifications';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

function Portfolio() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <hr className="section-divider" />
        <About />
        <Skills />
        <hr className="section-divider" />
        <Projects />
        <Experience />
        <hr className="section-divider" />
        <Certifications />
        <hr className="section-divider" />
        <Services />
        <Testimonials />
        <hr className="section-divider" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default Portfolio;
