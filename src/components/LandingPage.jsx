import React, { useState, useEffect } from 'react';

function LandingPage({ onNext }) {
  const [displayText, setDisplayText] = useState('');
  const fullText = "Warning ⚠️ This website contains extreme levels of love, cuteness and one slightly obsessed boyfriend.";
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.substring(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => setShowButton(true), 500);
      }
    }, 50);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <div className="page landing-page">
      <div className="content">
        <p className="typed-text">{displayText}<span className="cursor">|</span></p>
        {showButton && (
          <button className="glow-button" onClick={onNext}>
            Enter If You Love Me 😌
          </button>
        )}
      </div>
    </div>
  );
}

export default LandingPage;

