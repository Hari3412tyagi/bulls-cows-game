import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export default function BullsAndCows() {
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
    let bulls = 0,
      cows = 0;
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
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600 p-4">
      <Card className="w-full max-w-md shadow-2xl rounded-2xl">
        <CardContent className="p-6">
          <h1 className="text-2xl font-bold text-center mb-2">🎯 Bulls & Cows</h1>

          <div className="flex justify-between text-sm mb-3">
            <span>Attempts: {attempts}/{maxAttempts}</span>
            <span>⏱ {timer}s</span>
          </div>

          <Input
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder={`Enter ${length}-digit guess`}
            className="mb-3 text-center text-lg"
          />

          <Button onClick={handleGuess} className="w-full mb-2">
            Submit Guess
          </Button>

          <div className="grid grid-cols-2 gap-2 mb-2">
            <Button onClick={startGame}>🔄 Restart</Button>
            <Button onClick={toggleDifficulty}>🎚 Mode</Button>
          </div>

          <div className="text-center font-semibold mb-3">{result}</div>

          <div>
            <h2 className="font-semibold">History</h2>
            <div className="max-h-40 overflow-y-auto text-sm mt-2">
              {history.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  #{i + 1} → {h.guess} : {h.hint}
                </motion.div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
