import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './components/Home';
import Cuisine from './components/Cuisine'; // Acts as Menu Page
import History from './components/History'; // Acts as Story Page
import PrivateDining from './components/PrivateDining'; // Acts as Events Page
import Wine from './components/Wine';
import Careers from './components/Careers';
import Reservations from './components/Reservations';

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-canlis-dark flex flex-col">
        <Navbar />
        <main className="flex-grow">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<div className="pt-20"><Cuisine /></div>} />
                <Route path="/story" element={<div className="pt-20"><History /></div>} />
                <Route path="/events" element={<div className="pt-20"><PrivateDining /></div>} />
                <Route path="/wine" element={<Wine />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/reservations" element={<Reservations />} />
            </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;