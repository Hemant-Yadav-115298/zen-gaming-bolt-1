import { useState } from 'react';
import Navigation from './components/Navigation';
import BackgroundAnimation from './components/BackgroundAnimation';
import CursorEffect from './components/CursorEffect';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import GamesPage from './pages/GamesPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="min-h-screen relative overflow-x-hidden" style={{ cursor: 'none' }}>
      <BackgroundAnimation />
      <CursorEffect />
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />

      <main>
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'games' && <GamesPage />}
      </main>
    </div>
  );
}

export default App;
