import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Works from './components/Works';
import About from './components/About';
import Process from './components/Process';
import Featured from './components/Featured';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <Hero />
      <Stats />
      <Works />
      <About />
      <Process />
      <Featured />
      <Contact />
      <Footer />
    </>
  );
}
