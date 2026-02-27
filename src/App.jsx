import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Common Layout Components
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

// Page Components
import Home from './components/home/index';
import Portfolio from './components/portfolio/Index';
import ContactMe from './components/contactme/index';
import Bookmark from './components/Bookmark/index';
import Fylo from './components/Fylo/index';
import Insure from './components/Insure/index';

const App = () => {
  return (
    <Router>
      <div className="app-container">
        {/* Navbar stays at the top of every page */}
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<ContactMe />} />
            
            {/* Individual Project Detail Pages */}
            <Route path="/portfolio/bookmark" element={<Bookmark />} />
            <Route path="/portfolio/fylo" element={<Fylo />} />
            <Route path="/portfolio/insure" element={<Insure />} />
          </Routes>
        </main>

        {/* Footer stays at the bottom of every page */}
        <Footer />
      </div>
    </Router>
  );
};

export default App;