"use client";

import { ArrowLeft, ArrowRight, Check, Layers3, RotateCcw, Shuffle, X } from "lucide-react";
import { useState } from "react";

const decks = [
  {
    name: "Biology · Cell structure",
    subject: "Biology",
    cards: [
      ["What is the function of the mitochondria?", "Mitochondria generate most of the cell’s ATP through cellular respiration."],
      ["What does the nucleus contain?", "The nucleus contains the cell’s DNA and helps regulate gene expression."],
      ["What is the role of a ribosome?", "Ribosomes synthesize proteins by translating messenger RNA."],
      ["What does the cell membrane do?", "It selectively controls the movement of substances into and out of the cell."],
      ["Where does photosynthesis take place?", "Photosynthesis takes place in chloroplasts, which contain chlorophyll."],
    ],
  },
  {
    name: "Mathematics · Algebra",
    subject: "Mathematics",
    cards: [
      ["What is the quadratic formula?", "For ax² + bx + c = 0: x = (-b ± √(b² - 4ac)) / 2a."],
      ["What does the slope of a line represent?", "The slope represents the rate of change: rise divided by run."],
      ["What is the identity for (a + b)²?", "(a + b)² = a² + 2ab + b²."],
    ],
  },
];

export default function FlashcardsPage() {
  const [deckIndex, setDeckIndex] = useState(0);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewed, setReviewed] = useState(0);
  const [known, setKnown] = useState(0);
  const deck = decks[deckIndex];
  const [front, back] = deck.cards[cardIndex];

  const move = (offset: number) => {
    setCardIndex((current) => (current + offset + deck.cards.length) % deck.cards.length);
    setFlipped(false);
  };
  const review = (remembered: boolean) => {
    setReviewed((count) => count + 1);
    if (remembered) setKnown((count) => count + 1);
    move(1);
  };

  return (
    <div className="mx-auto max-w-[1050px] px-5 py-7 sm:px-6 lg:px-9 lg:py-9">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1 text-sm font-medium text-[#999aa4]">Practice and remember</p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">Flashcards</h1>
          <p className="mt-2 text-sm text-[#888994]">Review a deck at your own pace.</p>
        </div>
        <label className="text-sm font-semibold">Deck
          <select className="ml-2 max-w-[210px] rounded-xl border border-[#e7e7ef] bg-white px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => { setDeckIndex(Number(event.target.value)); setCardIndex(0); setFlipped(false); }} value={deckIndex}>
            {decks.map((item, index) => <option key={item.name} value={index}>{item.name}</option>)}
          </select>
        </label>
      </div>

      <section className="mx-auto max-w-[720px]">
        <div className="mb-4 flex items-center justify-between text-sm">
          <span className="flex items-center gap-2 font-semibold text-[#6e6f79]"><Layers3 size={17} /> {deck.subject} deck</span>
          <span className="text-[#92939d]">Card {cardIndex + 1} of {deck.cards.length}</span>
        </div>
        <div className="mb-6 h-2 overflow-hidden rounded-full bg-[#eaeaf2]">
          <div className="h-full rounded-full bg-[#655cf5] transition-all" style={{ width: `${((cardIndex + 1) / deck.cards.length) * 100}%` }} />
        </div>

        <button aria-label={flipped ? "Show question" : "Show answer"} className="flex min-h-[330px] w-full flex-col items-center justify-center rounded-3xl border border-[#e9e7ff] bg-white p-8 text-center shadow-[0_12px_40px_rgba(54,48,120,.08)] transition hover:border-[#c9c5ff] sm:min-h-[380px]" onClick={() => setFlipped((value) => !value)} type="button">
          <span className="mb-5 rounded-full bg-[#efefff] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#655cf5]">{flipped ? "Answer" : "Question"}</span>
          <span className="max-w-[530px] text-xl font-bold leading-relaxed sm:text-2xl">{flipped ? back : front}</span>
          <span className="mt-7 text-sm text-[#999aa4]">Click card to {flipped ? "see question" : "reveal answer"}</span>
        </button>

        <div className="mt-5 flex items-center justify-between">
          <button aria-label="Previous card" className="flex size-11 items-center justify-center rounded-xl border border-[#e7e7ef] bg-white text-[#777984] hover:bg-[#f7f7fb]" onClick={() => move(-1)} type="button"><ArrowLeft size={19} /></button>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 rounded-xl border border-[#f1d8d8] bg-white px-4 py-3 text-sm font-bold text-[#ce6868] hover:bg-[#fff6f6]" onClick={() => review(false)} type="button"><X size={17} /> Still learning</button>
            <button className="flex items-center gap-2 rounded-xl bg-[#e8f7f0] px-4 py-3 text-sm font-bold text-[#398e66] hover:bg-[#d9f1e5]" onClick={() => review(true)} type="button"><Check size={17} /> Got it</button>
          </div>
          <button aria-label="Next card" className="flex size-11 items-center justify-center rounded-xl border border-[#e7e7ef] bg-white text-[#777984] hover:bg-[#f7f7fb]" onClick={() => move(1)} type="button"><ArrowRight size={19} /></button>
        </div>

        <div className="mt-7 flex items-center justify-between rounded-2xl border border-[#ededf3] bg-white p-4">
          <div>
            <p className="text-sm font-bold">Your session</p>
            <p className="mt-1 text-xs text-[#999aa4]">{reviewed} reviewed · {known} remembered</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-[#655cf5] hover:bg-[#f5f4ff]" onClick={() => { setCardIndex(0); setFlipped(false); setReviewed(0); setKnown(0); }} type="button"><RotateCcw size={15} /> Reset session</button>
        </div>
        <div className="mt-3 flex justify-end">
          <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#777984] hover:bg-white" onClick={() => { setCardIndex((current) => (current + 2) % deck.cards.length); setFlipped(false); }} type="button"><Shuffle size={15} /> Skip ahead</button>
        </div>
      </section>
    </div>
  );
}
