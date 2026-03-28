import { useState, useEffect } from "react";

export default function App() {
  const [secret, setSecret] = useState("");
  const [guess, setGuess] = useState("");
  const [history, setHistory] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const [maxAttempts, setMaxAttempts] = useState(10);
  const [length, setLength] = useState(4);
  const [result, setResult] = useState("");
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    startGame();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((t) => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [secret]);

  function generateSecret(len) {
    let s = "";
    for (let i = 0; i < len; i++) {
      s += Math.floor(Math.random() * 10);
    }
    return s;
  }

  function startGame() {
    setSecret(generateSecret(length));
    setHistory([]);
    setAttempts(0);
    setTimer(0);
    setResult("");
  }

  function getHint(secret, guess) {
    let bulls = 0, cows = 0;
    let sCount = Array(10).fill(0);
    let gCount = Array(10).fill(0);

    for (let i = 0; i < length; i++) {
      if (secret[i] === guess[i]) bulls++;
      else {
        sCount[secret[i]]++;
        gCount[guess[i]]++;
      }
    }

    for (let i = 0; i < 10; i++) {
      cows += Math.min(sCount[i], gCount[i]);
    }

    return `${bulls}A${cows}B`;
  }

  function handleGuess() {
    if (guess.length !== length || isNaN(guess)) {
      alert(`Enter ${length}-digit number`);
      return;
    }

    if (attempts >= maxAttempts) return;

    const hint = getHint(secret, guess);
    const newAttempts = attempts + 1;

    setAttempts(newAttempts);
    setHistory([...history, { guess, hint }]);
    setGuess("");

    if (hint === `${length}A0B`) {
      setResult(`🎉 You won in ${newAttempts} attempts & ${timer}s`);
      return;
    }

    if (newAttempts === maxAttempts) {
      setResult(`❌ Game Over! Number was ${secret}`);
    }
  }

  function toggleDifficulty() {
    if (length === 4) {
      setLength(5);
      setMaxAttempts(12);
    } else {
      setLength(4);
      setMaxAttempts(10);
    }
    startGame();
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🎯 Bulls & Cows</h1>

      <p>Attempts: {attempts}/{maxAttempts}</p>
      <p>⏱ Time: {timer}s</p>

      <input
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        placeholder={`Enter ${length}-digit number`}
      />
      <br /><br />

      <button onClick={handleGuess}>Submit</button>
      <button onClick={toggleDifficulty}>Change Mode</button>
      <button onClick={startGame}>Restart</button>

      <h2>{result}</h2>

      <h3>History</h3>
      <ul>
        {history.map((h, i) => (
          <li key={i}>
            {h.guess} → {h.hint}
          </li>
        ))}
      </ul>
    </div>
  );
}