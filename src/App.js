import React, { useState } from 'react';
import './App.css';

function App() {
  // Expanded choices including Lizard and Spock
  const choices = [
    { id: 'rock', name: 'Rock', emoji: '✊', beats: ['scissors', 'lizard'] },
    { id: 'paper', name: 'Paper', emoji: '✋', beats: ['rock', 'spock'] },
    { id: 'scissors', name: 'Scissors', emoji: '✌️', beats: ['paper', 'lizard'] },
    { id: 'lizard', name: 'Lizard', emoji: '🦎', beats: ['paper', 'spock'] },
    { id: 'spock', name: 'Spock', emoji: '🖖', beats: ['rock', 'scissors'] }
  ];

  // State variables
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState({ user: 0, computer: 0, ties: 0 });
  const [gameHistory, setGameHistory] = useState([]);

  // Handle user choice
  const handleUserChoice = (choice) => {
    const userSelection = choices.find(c => c.id === choice);
    setUserChoice(userSelection);
    
    // Computer random choice
    const computerRandom = choices[Math.floor(Math.random() * choices.length)];
    setComputerChoice(computerRandom);
    
    // Determine winner
    determineWinner(userSelection, computerRandom);
  };

  // Determine winner with expanded rules
  const determineWinner = (user, computer) => {
    if (user.id === computer.id) {
      setResult('tie');
      setScore(prev => ({ ...prev, ties: prev.ties + 1 }));
    } else if (user.beats.includes(computer.id)) {
      setResult('win');
      setScore(prev => ({ ...prev, user: prev.user + 1 }));
    } else {
      setResult('lose');
      setScore(prev => ({ ...prev, computer: prev.computer + 1 }));
    }

    // Add to game history
    setGameHistory(prev => [{
      user: user,
      computer: computer,
      result: result,
      timestamp: new Date().toLocaleTimeString()
    }, ...prev.slice(0, 4)]); // Keep last 5 games
  };

  // Reset game
  const resetGame = () => {
    setUserChoice(null);
    setComputerChoice(null);
    setResult(null);
  };

  // Reset everything including score
  const resetAll = () => {
    resetGame();
    setScore({ user: 0, computer: 0, ties: 0 });
    setGameHistory([]);
  };

  // Get result message
  const getResultMessage = () => {
    if (!userChoice || !computerChoice) return 'Choose your weapon!';
    if (result === 'tie') return "It's a Tie! 🤝";
    if (result === 'win') return `You Win! ${userChoice.name} beats ${computerChoice.name} 🎉`;
    if (result === 'lose') return `You Lose! ${computerChoice.name} beats ${userChoice.name} 😞`;
  };

  // Get result explanation
  const getResultExplanation = () => {
    if (!userChoice || !computerChoice || result === 'tie') return '';
    
    if (result === 'win') {
      return `${userChoice.name} ${getAction(userChoice.id, computerChoice.id)} ${computerChoice.name}`;
    } else {
      return `${computerChoice.name} ${getAction(computerChoice.id, userChoice.id)} ${userChoice.name}`;
    }
  };

  // Get action description
  const getAction = (winner, loser) => {
    const actions = {
      'rock-scissors': 'crushes',
      'rock-lizard': 'crushes',
      'paper-rock': 'covers',
      'paper-spock': 'disproves',
      'scissors-paper': 'cuts',
      'scissors-lizard': 'decapitates',
      'lizard-paper': 'eats',
      'lizard-spock': 'poisons',
      'spock-rock': 'vaporizes',
      'spock-scissors': 'smashes'
    };
    return actions[`${winner}-${loser}`] || 'beats';
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Rock Paper Scissors Lizard Spock</h1>
        <p className="subtitle">The Big Bang Theory Edition</p>
        
        {/* Score Board */}
        <div className="score-board">
          <div className="score-item">
            <h3>Player</h3>
            <div className="score-number">{score.user}</div>
          </div>
          <div className="score-item">
            <h3>Ties</h3>
            <div className="score-number">{score.ties}</div>
          </div>
          <div className="score-item">
            <h3>Computer</h3>
            <div className="score-number">{score.computer}</div>
          </div>
        </div>

        {/* Game Result */}
        <div className="result-section">
          <h2 className="result-message">{getResultMessage()}</h2>
          {getResultExplanation() && (
            <p className="result-explanation">{getResultExplanation()}</p>
          )}
        </div>

        {/* Choices Display */}
        <div className="battle-arena">
          <div className="player-section">
            <h3>Your Choice</h3>
            <div className="choice-display">
              {userChoice ? (
                <>
                  <div className="choice-emoji-large">{userChoice.emoji}</div>
                  <p>{userChoice.name}</p>
                </>
              ) : (
                <div className="choice-placeholder">?</div>
              )}
            </div>
          </div>

          <div className="vs">VS</div>

          <div className="computer-section">
            <h3>Computer's Choice</h3>
            <div className="choice-display">
              {computerChoice ? (
                <>
                  <div className="choice-emoji-large">{computerChoice.emoji}</div>
                  <p>{computerChoice.name}</p>
                </>
              ) : (
                <div className="choice-placeholder">?</div>
              )}
            </div>
          </div>
        </div>

        {/* Choice Buttons */}
        <div className="weapons-grid">
          {choices.map(choice => (
            <button
              key={choice.id}
              className={`weapon-btn ${choice.id} ${userChoice?.id === choice.id ? 'selected' : ''}`}
              onClick={() => handleUserChoice(choice.id)}
            >
              <span className="weapon-emoji">{choice.emoji}</span>
              <span className="weapon-name">{choice.name}</span>
            </button>
          ))}
        </div>

        {/* Game History */}
        {gameHistory.length > 0 && (
          <div className="history-section">
            <h3>Recent Games</h3>
            <div className="history-list">
              {gameHistory.map((game, index) => (
                <div key={index} className="history-item">
                  <span className="time">{game.timestamp}</span>
                  <span className="vs-small">VS</span>
                  <span className={`result-badge ${game.result}`}>
                    {game.result === 'win' ? 'W' : game.result === 'lose' ? 'L' : 'T'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="action-buttons">
          <button className="reset-btn" onClick={resetGame}>
            Next Round
          </button>
          <button className="reset-all-btn" onClick={resetAll}>
            Reset All
          </button>
        </div>

        {/* Rules */}
        <details className="rules">
          <summary>Game Rules</summary>
          <div className="rules-content">
            <p>✊ Rock crushes ✌️ Scissors</p>
            <p>✊ Rock crushes 🦎 Lizard</p>
            <p>✋ Paper covers ✊ Rock</p>
            <p>✋ Paper disproves 🖖 Spock</p>
            <p>✌️ Scissors cuts ✋ Paper</p>
            <p>✌️ Scissors decapitates 🦎 Lizard</p>
            <p>🦎 Lizard eats ✋ Paper</p>
            <p>🦎 Lizard poisons 🖖 Spock</p>
            <p>🖖 Spock vaporizes ✊ Rock</p>
            <p>🖖 Spock smashes ✌️ Scissors</p>
          </div>
        </details>
      </header>
    </div>
  );
}

export default App;
