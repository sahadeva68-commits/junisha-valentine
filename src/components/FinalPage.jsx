import React from 'react';

function FinalPage() {
  return (
    <div className="page final-page">
      <div className="floating-hearts">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="heart" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 5}s` }}>💖</div>
        ))}
      </div>
      <div className="confetti-container">
        {[...Array(50)].map((_, i) => (
          <div 
            key={i} 
            className="confetti" 
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              backgroundColor: ['#ff69b4', '#ff1493', '#ffc0cb', '#ffffff', '#ff6b9d'][Math.floor(Math.random() * 5)]
            }}
          />
        ))}
      </div>
      <div className="content">
        <h1 className="final-heading">Happy Valentine's Day, Junisha!!! 💕</h1>
        <p className="final-message">You are my today, tomorrow and lifetime subscription.</p>
        <div className="pulsing-heart">💕</div>
      </div>
    </div>
  );
}

export default FinalPage;

