import React, { useState, useEffect } from 'react';

function MessagePage({ onNext }) {
  const [currentLine, setCurrentLine] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [showButton, setShowButton] = useState(false);
  
  const messages = [
    "Ever since you came into my life, even my WiFi feels stronger 📶❤️",
    "Life without you? Error 404. Happiness not found."
  ];

  useEffect(() => {
    if (currentLine < messages.length) {
      setDisplayText('');
      let index = 0;
      const fullText = messages[currentLine];
      
      const typingInterval = setInterval(() => {
        if (index < fullText.length) {
          setDisplayText(fullText.substring(0, index + 1));
          index++;
        } else {
          clearInterval(typingInterval);
          setTimeout(() => {
            if (currentLine < messages.length - 1) {
              setCurrentLine(currentLine + 1);
            } else {
              setShowButton(true);
            }
          }, 1000);
        }
      }, 50);

      return () => clearInterval(typingInterval);
    }
  }, [currentLine]);

  return (
    <div className="page message-page">
      <div className="floating-butterflies">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="butterfly"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${8 + Math.random() * 4}s`,
              animationDelay: `${Math.random() * 4}s`,
              transform: `scale(${0.6 + Math.random() * 0.8})`
            }}
          >
            🦋
          </div>
        ))}
      </div>
      <div className="content">
        <div className="message-container">
          {messages.slice(0, currentLine).map((msg, idx) => (
            <p key={idx} className="completed-message">{msg}</p>
          ))}
          <p className="typing-message">{displayText}<span className="cursor">|</span></p>
        </div>
        {showButton && (
          <button className="glow-button" onClick={onNext}>
            Continue to Important Question 😏
          </button>
        )}
      </div>
    </div>
  );
}

export default MessagePage;

