import Navbar from '../Navbar/Navbar';
import Hero from '../Hero-Section/Hero';
import About from '../About-Section/About';
import FeaturedProducts from '../Featured-Products-Section/Feature';
import Gallery from '../Gallery-Section/Gallery';
import Testimonials from '../Testimonials-Section/Testimonial';
import Footer from '../Footer/Footer';

const LandingPage = () => {
  return (
    <main className='min-h-screen'>
      <Navbar />
      <Hero />
      <About />
      <FeaturedProducts/>
      <Gallery/>
      <Testimonials/>
      <Footer />
    </main>
  );
};

export default LandingPage;
