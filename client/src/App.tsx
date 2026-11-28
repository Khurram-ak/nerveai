import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Solutions from './sections/Solutions';
import AgentsInAction from './sections/AgentsInAction';
import Industries from './sections/Industries';
import Approach from './sections/Approach';
import TechStack from './sections/TechStack';
import WhyUs from './sections/WhyUs';
import About from './sections/About';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Solutions />
        <AgentsInAction />
        <Industries />
        <Approach />
        <TechStack />
        <WhyUs />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
