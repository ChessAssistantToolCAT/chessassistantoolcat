export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    id: "what-is-it",
    question: "What is Chess Assistant?",
    answer:
      "Chess Assistant is a study tool that reads a position from two directions at once. Stockfish supplies the strongest continuation. MAIA supplies the move a human of a given strength is likely to choose. You use the pair to review games, train tactics, and see why a natural move and the best move sometimes part ways.",
  },
  {
    id: "what-is-stockfish",
    question: "What is Stockfish?",
    answer:
      "Stockfish is a free, open-source chess engine and one of the strongest players in the world, human or machine. It is developed in public, released under the GPLv3, and used by major chess sites for analysis. Chess Assistant uses Stockfish as its calculation engine. This product is not affiliated with the Stockfish developers.",
  },
  {
    id: "how-stockfish-works",
    question: "How does the Stockfish chess engine work?",
    answer:
      "Stockfish looks ahead. From the position in front of it, the engine builds a tree of legal moves and replies, then prunes branches that cannot change the outcome — alpha-beta search. A compact neural network called NNUE scores the resulting positions and updates quickly as pieces move. Search and evaluation run together until a best move and a principal variation emerge. When the line is a forced mate, Stockfish says so directly instead of hiding it inside a large number.",
  },
  {
    id: "what-is-maia",
    question: "What is MAIA?",
    answer:
      "MAIA comes from the Maia research project: a set of neural networks trained to play like a person, not like an engine. The models learn from millions of real games and predict which legal move a human at a chosen rating is most likely to make. There is not one single MAIA. The idea is a family of models, from club player to master, each matched to a band of human strength.",
  },
  {
    id: "maia-vs-stockfish",
    question: "How does MAIA differ from Stockfish?",
    answer:
      "Stockfish is trying to win. It will choose a quiet, “computer” move when that move is objectively best, even if almost no person would find it. MAIA is trying to imitate. It prefers the move people at a given level actually play, including the mistakes that are typical there. Stockfish answers “what is strongest?” MAIA answers “what would a player like me choose?”",
  },
  {
    id: "together",
    question: "How do Stockfish and MAIA work together?",
    answer:
      "Chess Assistant runs both on the same position. Stockfish returns an evaluation and a best line. MAIA returns the moves a human of the strength you care about is likely to consider, with a sense of how crowded that choice is. Agreement means the best move is also a natural one. Disagreement is the lesson: the engine move you would not have found, or the human move that looks right and is not.",
  },
  {
    id: "who-for",
    question: "Do I need to be an experienced player?",
    answer:
      "No. The board, the mate marker, and the plain-language readout are there so a newer player can follow a conclusion without starting from engine notation. If you already read notation, the principal variation and the human move probabilities stay on the board, unsimplified.",
  },
  {
    id: "during-games",
    question: "Does Chess Assistant play for me during a game?",
    answer:
      "No. It is an analysis companion for study, review, and puzzles after the game. Using an engine while you play a person is cheating on every serious server. Open it when the clock has stopped.",
  },
  {
    id: "sample-board",
    question: "What does the board on the main page show?",
    answer:
      "A finished checkmate, with Black winning. The rook has just moved from e4 to e1. The white king on g1 is attacked along the first rank, and White’s own pawns on f2, g2, and h2 take away every escape square. Gold marks the move that just happened. The seal and the mark on the king square mean checkmate. In this position Stockfish and a strong-human MAIA model agree: the rook move is both forced and natural.",
  },
  {
    id: "download-test",
    question: "Why does the download page say TEST?",
    answer:
      "The installer is not linked yet. TEST is a placeholder in the exact spot the download will occupy, so the rest of the page can stay as it is when a real file is added.",
  },
  {
    id: "cost",
    question: "Is Stockfish free to use?",
    answer:
      "Yes. Stockfish is free software under the GPLv3. You can read the code, run it, and share it under that license. MAIA’s published models come from separate academic research. Chess Assistant is the interface that sets the two readings side by side. Pricing for this product is not announced here.",
  },
  {
    id: "phone",
    question: "Can I use the site on my phone?",
    answer:
      "Yes. The pages are laid out for a phone as well as a wide screen: the navigation collapses, the board stays fully visible, and the questions open with a tap. The downloadable application itself is not available from this site yet.",
  },
];
