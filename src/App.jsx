import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

// Pages
import Home from './components/home';
import Portfolio from './components/portfolio/Index'; // Mind your Capital I here
import ContactMe from './components/contactme';
import Bookmark from './components/Bookmark';
import Fylo from './components/Fylo';
import Insure from './components/Insure';

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<ContactMe />} />
        <Route path="/portfolio/bookmark" element={<Bookmark />} />
        <Route path="/portfolio/fylo" element={<Fylo />} />
        <Route path="/portfolio/insure" element={<Insure />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;