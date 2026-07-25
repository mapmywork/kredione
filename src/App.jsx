import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import FloatingActions from './components/common/FloatingActions';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <div className="font-sans antialiased text-dark bg-light flex flex-col min-h-screen selection:bg-accent/30 selection:text-dark">
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Add more routes here in the future if needed */}
          </Routes>
        </main>
        
        <Footer />
        <FloatingActions />
      </div>
    </Router>
  );
}

export default App;
