import React, { useState, useRef } from 'react';
import LandingPage from './components/LandingPage';
import MessagePage from './components/MessagePage';
import QuestionPage from './components/QuestionPage';
import FinalPage from './components/FinalPage';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const audioRef = useRef(null);

  const handlePageChange = (page) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      setIsTransitioning(false);
    }, 300);
  };

  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.8;
      audioRef.current.play().catch(err => {
        console.log('Audio play failed:', err);
      });
    }
  };

  return (
    <div className="app">
      <audio ref={audioRef} loop>
        <source src="/Love.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
      
      <div className={`page-container ${isTransitioning ? 'fade-out' : 'fade-in'}`}>
        {currentPage === 'landing' && (
          <LandingPage 
            onNext={() => {
              startMusic();
              handlePageChange('message');
            }} 
          />
        )}
        {currentPage === 'message' && (
          <MessagePage onNext={() => handlePageChange('question')} />
        )}
        {currentPage === 'question' && (
          <QuestionPage onNext={() => handlePageChange('final')} />
        )}
        {currentPage === 'final' && <FinalPage />}
      </div>
    </div>
  );
}

export default App;

