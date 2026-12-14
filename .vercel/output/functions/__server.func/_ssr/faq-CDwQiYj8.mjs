import { a as AccordionTrigger, i as AccordionItem, n as AccordionContent, r as AccordionHeader, s as require_jsx_runtime, t as Accordion } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { r as Plus } from "../_libs/lucide-react.mjs";
import { n as SiteFrame } from "./router-BI-gY_4r.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/faq-CDwQiYj8.js
var import_jsx_runtime = require_jsx_runtime();
var faqItems = [
	{
		id: "what-is-it",
		question: "What is Chess Assistant?",
		answer: "Chess Assistant is a study tool that reads a position from two directions at once. Stockfish supplies the strongest continuation. MAIA supplies the move a human of a given strength is likely to choose. You use the pair to review games, train tactics, and see why a natural move and the best move sometimes part ways."
	},
	{
		id: "what-is-stockfish",
		question: "What is Stockfish?",
		answer: "Stockfish is a free, open-source chess engine and one of the strongest players in the world, human or machine. It is developed in public, released under the GPLv3, and used by major chess sites for analysis. Chess Assistant uses Stockfish as its calculation engine. This product is not affiliated with the Stockfish developers."
	},
	{
		id: "how-stockfish-works",
		question: "How does the Stockfish chess engine work?",
		answer: "Stockfish looks ahead. From the position in front of it, the engine builds a tree of legal moves and replies, then prunes branches that cannot change the outcome — alpha-beta search. A compact neural network called NNUE scores the resulting positions and updates quickly as pieces move. Search and evaluation run together until a best move and a principal variation emerge. When the line is a forced mate, Stockfish says so directly instead of hiding it inside a large number."
	},
	{
		id: "what-is-maia",
		question: "What is MAIA?",
		answer: "MAIA comes from the Maia research project: a set of neural networks trained to play like a person, not like an engine. The models learn from millions of real games and predict which legal move a human at a chosen rating is most likely to make. There is not one single MAIA. The idea is a family of models, from club player to master, each matched to a band of human strength."
	},
	{
		id: "maia-vs-stockfish",
		question: "How does MAIA differ from Stockfish?",
		answer: "Stockfish is trying to win. It will choose a quiet, “computer” move when that move is objectively best, even if almost no person would find it. MAIA is trying to imitate. It prefers the move people at a given level actually play, including the mistakes that are typical there. Stockfish answers “what is strongest?” MAIA answers “what would a player like me choose?”"
	},
	{
		id: "together",
		question: "How do Stockfish and MAIA work together?",
		answer: "Chess Assistant runs both on the same position. Stockfish returns an evaluation and a best line. MAIA returns the moves a human of the strength you care about is likely to consider, with a sense of how crowded that choice is. Agreement means the best move is also a natural one. Disagreement is the lesson: the engine move you would not have found, or the human move that looks right and is not."
	},
	{
		id: "who-for",
		question: "Do I need to be an experienced player?",
		answer: "No. The board, the mate marker, and the plain-language readout are there so a newer player can follow a conclusion without starting from engine notation. If you already read notation, the principal variation and the human move probabilities stay on the board, unsimplified."
	},
	{
		id: "during-games",
		question: "Does Chess Assistant play for me during a game?",
		answer: "The site itself only explains the engines. The iOS package linked on Download is the app: it can show Stockfish and MAIA moves on the Chess app, and it includes an optional auto-play mode. Using either against another person breaks the rules of Chess.com and of rated events."
	},
	{
		id: "sample-board",
		question: "What does the board on the main page show?",
		answer: "A finished checkmate, with Black winning. The rook has just moved from e4 to e1. The white king on g1 is attacked along the first rank, and White’s own pawns on f2, g2, and h2 take away every escape square. Gold marks the move that just happened. The seal and the mark on the king square mean checkmate. In this position Stockfish and a strong-human MAIA model agree: the rook move is both forced and natural."
	},
	{
		id: "download-where",
		question: "Where is the download, and does the GitHub file actually save?",
		answer: "The Download tab links ChessAssistant_v2.5.2_Chess4.10.22_ios17.ipa from the public GitHub release v2.5.2. The button uses GitHub’s release download address, so the browser saves the package instead of opening a web preview. It is the iOS 17 build for Chess 4.10.22, about 262 MB. On a phone, open the page in Safari before you tap it."
	},
	{
		id: "cost",
		question: "Is Stockfish free to use?",
		answer: "Yes. Stockfish is free software under the GPLv3. The iOS package on the Download tab is the free file from the public GitHub release. MAIA’s published models come from separate academic research."
	},
	{
		id: "phone",
		question: "Can I use the site on my phone?",
		answer: "Yes. The pages are laid out for a phone as well as a wide screen: the navigation collapses, the board stays fully visible, and the questions open with a tap. The iOS package is on the Download tab and comes straight from the GitHub release."
	}
];
function FaqList() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
		type: "single",
		collapsible: true,
		className: "border-t border-line",
		children: faqItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
			value: item.id,
			className: "border-b border-line",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionTrigger, {
				className: "group flex w-full items-center justify-between gap-4 py-4 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-lg text-fg sm:text-xl",
					children: item.question
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
					className: "size-4 shrink-0 text-gold transition-transform duration-200 group-data-[state=open]:rotate-45",
					"aria-hidden": "true"
				})]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
				className: "faq-content",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-2xl pb-5 text-muted",
					children: item.answer
				})
			})]
		}, item.id))
	});
}
function FaqPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-widest text-gold uppercase",
				children: "FAQ"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-4xl text-fg sm:text-5xl",
				children: "Questions, answered plainly"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-xl text-muted",
				children: "Stockfish, MAIA, and how Chess Assistant puts them on the same board. Open any question."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqList, {})
			})
		]
	}) });
}
//#endregion
export { FaqPage as component };
