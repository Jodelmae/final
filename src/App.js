import React, { useState } from 'react';
import './index.css';

import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const [darkMode, setDarkMode] = useState(false); 
  return (
   <div className={darkMode ? "bg-gray-900 text-white min-h-screen" : "bg-gray-50 text-gray-900 min-h-screen"}>
      <header className="text-center py-8 bg-blue-500 text-white">
        <h1 className="text-4xl font-bold">My Portfolio</h1>
        <p className="mt-2">Bandao, Jodel Mae T.</p>
      <button 
    onClick={() => setDarkMode(!darkMode)}
    className="mt-4 bg-white text-blue-500 px-4 py-2 rounded"
  >
    Toggle Dark Mode
  </button>  
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <AboutMe />
        <Education />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;
