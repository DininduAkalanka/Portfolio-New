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
import ErrorBoundary from '../components/ErrorBoundary';

function Portfolio() {
  return (
    <>
      <ErrorBoundary><Navbar /></ErrorBoundary>
      <main id="main-content" tabIndex={-1}>
        <ErrorBoundary><Hero /></ErrorBoundary>
        <hr className="section-divider" />
        <ErrorBoundary><About /></ErrorBoundary>
        <ErrorBoundary><Skills /></ErrorBoundary>
        <hr className="section-divider" />
        <ErrorBoundary><Projects /></ErrorBoundary>
        <ErrorBoundary><Experience /></ErrorBoundary>
        <hr className="section-divider" />
        <ErrorBoundary><Certifications /></ErrorBoundary>
        <hr className="section-divider" />
        <ErrorBoundary><Services /></ErrorBoundary>
        <ErrorBoundary><Testimonials /></ErrorBoundary>
        <hr className="section-divider" />
        <ErrorBoundary><Contact /></ErrorBoundary>
      </main>
      <ErrorBoundary><Footer /></ErrorBoundary>
    </>
  );
}

export default Portfolio;

