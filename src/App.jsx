import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Science from './components/Science';
import DualActionWidget from './components/DualActionWidget';
import Ingredients from './components/Ingredients';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-midnight min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Science />
        <DualActionWidget />
        <Ingredients />
      </main>
      <Footer />
    </div>
  );
}

export default App;
