import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import DynamicNav from './components/DynamicNav';
import About from './components/About';
import Experience from './components/Experience';
import Credentials from './components/Credentials';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { uiTranslations } from './utils/uiTranslations';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

function App() {
  const [lang, setLang] = useState('es');
  const t = uiTranslations[lang];
  return (
    <div className="App">
      <main>
        <DynamicNav lang={lang} />
        <About lang={lang} setLang={setLang} />
        <Experience lang={lang} />
        <Credentials lang={lang} />
        <Projects lang={lang} />
        <Contact lang={lang} />
      </main>

      <footer className="py-4 text-center mono smaller text-secondary" style={{ background: '#050a15', borderTop: '1px solid rgba(0, 242, 255, 0.05)' }}>
        <div className="container">
          &copy; {new Date().getFullYear()} Angel Torija | {t.footer.builtWith} <span className="accent-text">{t.footer.passion}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
