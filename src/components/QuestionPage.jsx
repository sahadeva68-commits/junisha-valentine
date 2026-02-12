import React, { useState, useRef, useEffect } from 'react';

const ESCAPE_LIMIT = 20;

function QuestionPage({ onNext }) {
  const [showModal, setShowModal] = useState(false);
  const [, setEscapeCount] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [wrongAnswer, setWrongAnswer] = useState(false);
  const [canEscape, setCanEscape] = useState(true);
  const [isEscaping, setIsEscaping] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showButtons, setShowButtons] = useState(false);
  const [selectedButton, setSelectedButton] = useState(null);
  const yesButtonRef = useRef(null);
  const containerRef = useRef(null);
  const cooldownTimeoutRef = useRef(null);

  // Smart escape movement - moves 120px to 200px away from current position
  const escapeButton = () => {
    // Don't escape if unlocked
    if (isUnlocked) return;
    
    // Don't escape if cooldown is active
    if (!canEscape) return;
    
    if (!yesButtonRef.current || !containerRef.current) return;
    
    const button = yesButtonRef.current;
    const container = containerRef.current;
    
    // Get container dimensions
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;
    
    // Get button dimensions
    const buttonWidth = button.offsetWidth;
    const buttonHeight = button.offsetHeight;
    
    // On first escape, set isEscaping to true and get initial position
    let currentX, currentY;
    if (!isEscaping) {
      setIsEscaping(true);
      // Get button's current position relative to container from flexbox layout
      const buttonRect = button.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      currentX = buttonRect.left - containerRect.left;
      currentY = buttonRect.top - containerRect.top;
      // Apply absolute positioning immediately
      button.style.position = 'absolute';
      button.style.left = `${currentX}px`;
      button.style.top = `${currentY}px`;
      button.style.transform = 'none';
    } else {
      // Already escaping, use current absolute position
      currentX = parseInt(button.style.left) || (containerWidth / 2 - buttonWidth / 2);
      currentY = parseInt(button.style.top) || (containerHeight / 2 - buttonHeight / 2);
    }
    
    // Calculate escape movement: 120px to 200px away from current position
    const minDistance = 120;
    const maxDistance = 200;
    const distance = minDistance + Math.random() * (maxDistance - minDistance);
    const angle = Math.random() * Math.PI * 2; // Random direction
    
    const deltaX = Math.cos(angle) * distance;
    const deltaY = Math.sin(angle) * distance;
    
    // Calculate new position
    let newX = currentX + deltaX;
    let newY = currentY + deltaY;
    
    // Clamp values to stay within container bounds
    const minX = 0;
    const maxX = containerWidth - buttonWidth;
    const minY = 0;
    const maxY = containerHeight - buttonHeight;
    
    newX = Math.max(minX, Math.min(maxX, newX));
    newY = Math.max(minY, Math.min(maxY, newY));
    
    // Apply new position
    button.style.left = `${newX}px`;
    button.style.top = `${newY}px`;
    button.style.transform = 'none';
    
    // Set cooldown to prevent rapid triggers
    setCanEscape(false);
    
    // Clear any existing timeout
    if (cooldownTimeoutRef.current) {
      clearTimeout(cooldownTimeoutRef.current);
    }
    
    // Reset cooldown after 300ms
    cooldownTimeoutRef.current = setTimeout(() => {
      setCanEscape(true);
    }, 300);
    
    // Increment escape count (ONLY increments here)
    setEscapeCount(prevCount => {
      const newCount = prevCount + 1;
      console.log("Escape count:", newCount);
      
      // After ESCAPE_LIMIT escapes, show challenge modal
      if (newCount >= ESCAPE_LIMIT && !showChallengeModal) {
        setShowChallengeModal(true);
      }
      
      return newCount;
    });
  };

  // Proximity detection - checks if mouse/touch is within 120px of button center
  const checkProximity = (clientX, clientY) => {
    if (!yesButtonRef.current || !containerRef.current) return false;
    
    const button = yesButtonRef.current;
    const container = containerRef.current;
    
    // Get container position relative to viewport
    const containerRect = container.getBoundingClientRect();
    
    // Get mouse position relative to container
    const mouseX = clientX - containerRect.left;
    const mouseY = clientY - containerRect.top;
    
    // Get button position and dimensions
    const buttonWidth = button.offsetWidth;
    const buttonHeight = button.offsetHeight;
    
    // Get current button position
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;
    let buttonX = parseInt(button.style.left) || (containerWidth / 2 - buttonWidth / 2);
    let buttonY = parseInt(button.style.top) || (containerHeight / 2 - buttonHeight / 2);
    
    // Calculate button center
    const buttonCenterX = buttonX + buttonWidth / 2;
    const buttonCenterY = buttonY + buttonHeight / 2;
    
    // Calculate distance between mouse and button center
    const distance = Math.sqrt(
      Math.pow(mouseX - buttonCenterX, 2) + 
      Math.pow(mouseY - buttonCenterY, 2)
    );
    
    // Return true if within 120px proximity
    return distance < 120;
  };

  // Handle mouse movement in container
  const handleMouseMove = (e) => {
    if (!showButtons || isUnlocked) return;
    if (checkProximity(e.clientX, e.clientY)) {
      escapeButton();
    }
  };

  // Handle touch movement in container
  const handleTouchMove = (e) => {
    if (!showButtons || isUnlocked) return;
    if (e.touches && e.touches.length > 0) {
      const touch = e.touches[0];
      if (checkProximity(touch.clientX, touch.clientY)) {
        escapeButton();
      }
    }
  };

  // YES button click handler - only works if unlocked
  const handleYesClick = (e) => {
    if (!showButtons) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // Set selected state for visual feedback
    setSelectedButton('yes');

    if (isUnlocked) {
      // Button is unlocked, allow transition
      onNext();
    } else {
      // Still locked, prevent click and escape
      e.preventDefault();
      e.stopPropagation();
      escapeButton();
    }
  };

  // Legacy handlers for hover/touch start (still trigger escape if locked)
  const handleMouseEnter = () => {
    if (!showButtons || isUnlocked) return;
    if (!isUnlocked) {
      escapeButton();
    }
  };

  const handleTouchStart = () => {
    if (!showButtons || isUnlocked) return;
    if (!isUnlocked) {
      escapeButton();
    }
  };

  // Show buttons after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowButtons(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (cooldownTimeoutRef.current) {
        clearTimeout(cooldownTimeoutRef.current);
      }
    };
  }, []);

  // Handle challenge answer
  const handleAnswer = (answer) => {
    if (answer === 'C') {
      // Correct answer - unlock button
      setIsUnlocked(true);
      setShowChallengeModal(false);
      setErrorMessage(''); // Clear any error message
    } else {
      // Wrong answer - show shake animation and error message
      setWrongAnswer(true);
      setErrorMessage('Wrong answer 😜 Try again');
      
      // Clear shake animation after 500ms
      setTimeout(() => {
        setWrongAnswer(false);
      }, 500);
      
      // Clear error message after 2000ms
      setTimeout(() => {
        setErrorMessage('');
      }, 2000);
    }
  };

  const handleNoClick = () => {
    setSelectedButton('no');
    setShowModal(true);
    setTimeout(() => {
      onNext();
    }, 1500);
  };

  return (
    <div className="page question-page">
      <div className="floating-hearts">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="heart" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 5}s` }}>💖</div>
        ))}
      </div>
      <div className="content">
        <h2 className="question-text">Will you be my forever Valentine, Junisha? 💍💘</h2>
        {showButtons && (
          <div 
            className={`button-container ${isEscaping ? 'escaping' : ''}`}
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            style={{ animation: 'fadeIn 0.5s ease-in' }}
          >
            <button 
              ref={yesButtonRef}
              className={`glow-button yes-button ${isEscaping ? 'escaping' : ''} ${selectedButton === 'yes' ? 'selected' : ''}`}
              onClick={handleYesClick}
              onMouseEnter={handleMouseEnter}
              onTouchStart={handleTouchStart}
            >
              YES 💖
            </button>
            <button 
              className={`glow-button no-button ${selectedButton === 'no' ? 'selected' : ''}`}
              onClick={handleNoClick}
            >
              NO 😜
            </button>
          </div>
        )}
      </div>
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <p>I knew you couldn't resist me 😎💖</p>
          </div>
        </div>
      )}
      {showChallengeModal && (
        <div className="modal-overlay">
          <div className={`challenge-modal ${wrongAnswer ? 'shake' : ''}`}>
            <h3 className="challenge-title">Answer this to unlock my heart 🔐💖</h3>
            <p className="challenge-question">Where did we first meet?</p>
            <div className="challenge-options">
              <button 
                className="challenge-option" 
                onClick={() => handleAnswer('A')}
              >
                A) Photo
              </button>
              <button 
                className="challenge-option" 
                onClick={() => handleAnswer('B')}
              >
                B) Home
              </button>
              <button 
                className="challenge-option" 
                onClick={() => handleAnswer('C')}
              >
                C) Uvari Beach
              </button>
              <button 
                className="challenge-option" 
                onClick={() => handleAnswer('D')}
              >
                D) Shop
              </button>
            </div>
            {errorMessage && (
              <p className="wrong-answer-message">{errorMessage}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default QuestionPage;

