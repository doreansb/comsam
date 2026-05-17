import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Mission from './components/Mission';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Target from './components/Target';
import Objectives from './components/Objectives';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Mission />
      <Services />
      <WhyUs />
      <Target />
      <Objectives />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
