import './App.css';
import Home from './components/Home';
import Navbar from './components/Navbar';
import About from './components/About';
import HowItWorks from './components/HowItWorks';

function App() {
  
  return (
    <div className="App">
      <Navbar />
      <Home />
      <About />
      <HowItWorks />
    </div>
  );
}

export default App;

