import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { RotateCcw, Trophy, Timer, Medal } from "lucide-react";

const symbols = ["🖥️", "🎨", "📱", "🚀", "🤖", "📈", "💡", "🔒"];

function shuffledCards() {
  return [...symbols, ...symbols]
    .sort(() => Math.random() - 0.5)
    .map((symbol, id) => ({ id, symbol, matched: false }));
}

export default function Play() {
  const [cards, setCards] = useState(shuffledCards);
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium");

  const bestKey = `tech-memory-best-${difficulty}`;
  const [best, setBest] = useState(() => Number(localStorage.getItem(bestKey) ?? 0));

  useEffect(() => {
    if (!started || won) return;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [started, won]);

  useEffect(() => {
    if (selected.length !== 2) return;
    const [first, second] = selected;
    setMoves((value) => value + 1);

    if (cards[first].symbol === cards[second].symbol) {
      setCards((current) => current.map((card, index) =>
        index === first || index === second ? { ...card, matched: true } : card
      ));
      setSelected([]);
    } else {
      const timeout = window.setTimeout(() => setSelected([]), 650);
      return () => window.clearTimeout(timeout);
    }
  }, [selected, cards]);

  useEffect(() => {
    if (cards.length > 0 && cards.every((card) => card.matched)) {
      setWon(true);
      setStarted(false);
      const previous = Number(localStorage.getItem(bestKey) ?? 0);
      if (!previous || seconds < previous) {
        localStorage.setItem(bestKey, String(seconds));
        setBest(seconds);
      }
    }
  }, [cards, bestKey, seconds]);

  const chooseCard = (index: number) => {
    if (selected.length === 2 || cards[index].matched || selected.includes(index)) return;
    setStarted(true);
    setSelected((current) => [...current, index]);
  };

  const restart = () => {
    setCards(shuffledCards());
    setSelected([]);
    setMoves(0);
    setWon(false);
    setSeconds(0);
    setStarted(false);
  };

  return (
    <div className="min-h-screen bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Tech Memory</p>
          <h1 className="mt-4 font-serif text-4xl font-bold text-dark sm:text-5xl">Match the tech icons</h1>
          <p className="mx-auto mt-4 max-w-xl text-dark/65">Find every matching pair. Take your time and sharpen your memory.</p>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/10 bg-beige/40 p-4">
          <div className="flex items-center gap-4">
            <span className="font-bold text-dark">Moves: {moves}</span>
            <span className="flex items-center gap-1.5 font-bold text-dark"><Timer className="h-4 w-4 text-primary" /> {seconds}s</span>
            {best > 0 && <span className="flex items-center gap-1.5 text-sm font-bold text-gold"><Medal className="h-4 w-4" /> Best: {best}s</span>}
          </div>
          <button type="button" onClick={restart} className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-4 py-2 text-sm font-bold text-primary shadow-sm focus:outline-none focus:ring-2 focus:ring-primary">
            <RotateCcw className="h-4 w-4" /> Restart
          </button>
        </div>

        {won ? (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[32px] border border-gold/20 bg-gold/10 p-10 text-center">
            <Trophy className="mx-auto h-12 w-12 text-gold" />
            <h2 className="mt-5 font-serif text-3xl font-bold text-dark">You found every pair!</h2>
            <p className="mt-2 text-dark/65">Completed in {moves} moves.</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-4 gap-3 sm:gap-5">
            {cards.map((card, index) => {
              const visible = selected.includes(index) || card.matched;
              return (
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  key={card.id}
                  type="button"
                  onClick={() => chooseCard(index)}
                  aria-label={visible ? card.symbol : "Hidden card"}
                  className={`aspect-square rounded-2xl border text-4xl shadow-sm transition sm:text-5xl ${
                    card.matched
                      ? "border-gold/30 bg-gold/10"
                      : visible
                        ? "border-primary/20 bg-white"
                        : "border-primary/10 bg-primary text-white"
                  }`}
                >
                  {visible ? card.symbol : "?"}
                </motion.button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
