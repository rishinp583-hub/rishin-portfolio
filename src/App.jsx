import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Showcase from './pages/Showcase';
import Contact from './pages/Contact';

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} />;
      case 'about':
        return <About />;
      case 'showcase':
        return <Showcase />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-obsidian-950 text-slate-100 flex flex-col relative">
      {/* Dynamic Grid Overlay */}
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none z-0" />
      
      {/* Floating Space Background Light Points */}
      <div className="absolute top-[20%] left-[15%] w-96 h-96 bg-glow-cyan opacity-15 pointer-events-none blur-3xl z-0" />
      <div className="absolute top-[60%] right-[10%] w-96 h-96 bg-glow-purple opacity-10 pointer-events-none blur-3xl z-0" />

      {/* Navigation Header */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* Main Pages Content */}
      <main className="flex-grow flex flex-col justify-start relative z-10 w-full pt-20 md:pt-28">
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}

export default App;
