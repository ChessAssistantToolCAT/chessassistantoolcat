import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as GitCompare, c as Cpu, l as Brain } from "../_libs/lucide-react.mjs";
import { n as SiteFrame } from "./router-BI-gY_4r.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-eitnnP7_.js
var import_jsx_runtime = require_jsx_runtime();
function Piece({ kind, tone }) {
	const fill = tone === "w" ? "var(--color-piece-white)" : "var(--color-piece-black)";
	const line = tone === "w" ? "var(--color-piece-white-line)" : "var(--color-piece-black-line)";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 45 45",
		className: tone === "b" && kind === "n" ? "piece-shadow knight-flip h-[86%] w-[86%]" : "piece-shadow h-[86%] w-[86%]",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill,
			stroke: line,
			strokeWidth: "1.5",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			children: [
				kind === "k" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(King, { line }),
				kind === "q" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Queen, {}),
				kind === "r" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rook, {}),
				kind === "b" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bishop, { line }),
				kind === "n" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Knight, { line }),
				kind === "p" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pawn, {})
			]
		})
	});
}
function King({ line }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			stroke: line,
			fill: "none",
			strokeLinejoin: "miter",
			d: "M22.5 11.63V6M20 8h5"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "inherit",
			strokeLinecap: "butt",
			strokeLinejoin: "miter",
			d: "M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12.5 37c5.5 3.5 14.5 3.5 20 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-2.5-7.5-12-10.5-16-4-3 6 6 10.5 6 10.5v7" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "none",
			d: "M12.5 30c5.5-3 14.5-3 20 0m-20 3.5c5.5-3 14.5-3 20 0m-20 3.5c5.5-3 14.5-3 20 0"
		})
	] });
}
function Queen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 9,26 C 17.5,24.5 30,24.5 36,26 L 38.5,13.5 L 31,25 L 30.7,10.9 L 25.5,24.5 L 22.5,10 L 19.5,24.5 L 14.3,10.9 L 14,25 L 6.5,13.5 L 9,26 z" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 9,26 C 9,28 10.5,28 11.5,30 C 12.5,31.5 12.5,31 12,33.5 C 10.5,34.5 11,36 11,36 C 9.5,37.5 11,38.5 11,38.5 C 17.5,39.5 27.5,39.5 34,38.5 C 34,38.5 35.5,37.5 34,36 C 34,36 34.5,34.5 33,33.5 C 32.5,31 32.5,31.5 33.5,30 C 34.5,28 36,28 36,26 C 27.5,24.5 17.5,24.5 9,26 z" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "none",
			d: "M 11.5,30 C 15,29 30,29 33.5,30"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "none",
			d: "M 12,33.5 C 18,32.5 27,32.5 33,33.5"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "6",
			cy: "12",
			r: "2"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "14",
			cy: "9",
			r: "2"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "22.5",
			cy: "8",
			r: "2"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "31",
			cy: "9",
			r: "2"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "39",
			cy: "12",
			r: "2"
		})
	] });
}
function Rook() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			strokeLinecap: "butt",
			d: "M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 z"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			strokeLinecap: "butt",
			d: "M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 z"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			strokeLinecap: "butt",
			d: "M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 34,14 L 31,17 L 14,17 L 11,14" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			strokeLinecap: "butt",
			strokeLinejoin: "miter",
			d: "M 31,17 L 31,29.5 L 14,29.5 L 14,17"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 31,29.5 L 32.5,32 L 12.5,32 L 14,29.5" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "none",
			strokeLinejoin: "miter",
			d: "M 11,14 L 34,14"
		})
	] });
}
function Bishop({ line }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
		transform: "translate(0,0.6)",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.65,38.99 6.68,38.97 6,38 C 7.35,36.54 9,36 9,36 z" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 33,24.5 33.5,14.5 22.5,10.5 C 11.5,14.5 12,24.5 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 z" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 25 8 A 2.5 2.5 0 1 1 20,8 A 2.5 2.5 0 1 1 25 8 z" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				stroke: line,
				fill: "none",
				strokeLinejoin: "miter",
				d: "M 17.5,26 L 27.5,26 M 15,30 L 30,30 M 22.5,15.5 L 22.5,20.5 M 20,18 L 25,18"
			})
		]
	});
}
function Knight({ line }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
		transform: "translate(0,0.3)",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: line,
				d: "M 9.5 25.5 A 0.5 0.5 0 1 1 8.5,25.5 A 0.5 0.5 0 1 1 9.5 25.5 z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: line,
				d: "M 15 15.5 A 0.5 1.5 0 1 1 14,15.5 A 0.5 1.5 0 1 1 15 15.5 z",
				transform: "matrix(0.866,0.5,-0.5,0.866,9.693,-5.173)"
			})
		]
	});
}
function Pawn() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M22 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C16.83 16.5 15.5 18.59 15.5 21c0 2.03.94 3.84 2.41 5.03C14.91 27.09 10.5 31.58 10.5 39.5h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" });
}
var FILES = [
	"a",
	"b",
	"c",
	"d",
	"e",
	"f",
	"g",
	"h"
];
var PIECES = {
	a8: {
		tone: "b",
		kind: "r"
	},
	c8: {
		tone: "b",
		kind: "b"
	},
	d8: {
		tone: "b",
		kind: "q"
	},
	g8: {
		tone: "b",
		kind: "k"
	},
	a7: {
		tone: "b",
		kind: "p"
	},
	b7: {
		tone: "b",
		kind: "p"
	},
	f7: {
		tone: "b",
		kind: "p"
	},
	g7: {
		tone: "b",
		kind: "p"
	},
	h7: {
		tone: "b",
		kind: "p"
	},
	c6: {
		tone: "b",
		kind: "n"
	},
	f6: {
		tone: "b",
		kind: "n"
	},
	d5: {
		tone: "b",
		kind: "p"
	},
	c4: {
		tone: "b",
		kind: "b"
	},
	a2: {
		tone: "w",
		kind: "p"
	},
	b2: {
		tone: "w",
		kind: "p"
	},
	c2: {
		tone: "w",
		kind: "p"
	},
	d2: {
		tone: "w",
		kind: "p"
	},
	f2: {
		tone: "w",
		kind: "p"
	},
	g2: {
		tone: "w",
		kind: "p"
	},
	h2: {
		tone: "w",
		kind: "p"
	},
	e1: {
		tone: "b",
		kind: "r"
	},
	g1: {
		tone: "w",
		kind: "k"
	}
};
var NAMES = {
	k: "king",
	q: "queen",
	r: "rook",
	b: "bishop",
	n: "knight",
	p: "pawn"
};
function MateBoard() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "board-shell p-3 sm:p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex items-start justify-between gap-3 px-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-widest text-gold uppercase",
				children: "Live analysis"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-display text-lg text-fg",
				children: "Back rank · Re1#"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MateSeal, {})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-stretch gap-2 sm:gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "eval-bar",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "pt-1.5 text-center text-xs font-semibold text-gold-2",
					children: "M"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex w-4 shrink-0 flex-col",
						"aria-hidden": "true",
						children: [
							"8",
							"7",
							"6",
							"5",
							"4",
							"3",
							"2",
							"1"
						].map((rank) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex flex-1 items-center justify-center text-xs text-faint tabular-nums",
							children: rank
						}, rank))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative aspect-square min-w-0 flex-1 overflow-hidden rounded-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-full w-full grid-cols-8 grid-rows-8",
							children: Array.from({ length: 8 }, (_, row) => FILES.map((file, col) => {
								const rank = 8 - row;
								const sq = `${file}${rank}`;
								const light = (col + rank) % 2 === 0;
								const piece = PIECES[sq];
								const from = sq === "e4";
								const to = sq === "e1";
								const king = sq === "g1";
								const toneName = piece?.tone === "w" ? "white" : "black";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex items-center justify-center " + (light ? "bg-square-light " : "bg-square-dark ") + (king ? "sq-king" : ""),
									children: [
										from ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute inset-0 bg-gold/40" }) : null,
										to ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute inset-0 bg-gold/55" }) : null,
										king ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute inset-0 bg-gold/30" }) : null,
										piece ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Piece, {
											kind: piece.kind,
											tone: piece.tone
										}) : null,
										king ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mate-pip",
											children: "#"
										}) : null,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "sr-only",
											children: piece ? `${sq}, ${toneName} ${NAMES[piece.kind]}${king ? ", checkmate" : ""}${to ? ", rook arrived from e4" : ""}` : from ? "e4, square the rook left" : ""
										})
									]
								}, sq);
							}))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							className: "pointer-events-none absolute inset-0 h-full w-full",
							viewBox: "0 0 8 8",
							"aria-hidden": "true",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("marker", {
									id: "mate-head",
									viewBox: "0 0 10 10",
									refX: "8",
									refY: "5",
									markerWidth: "0.55",
									markerHeight: "0.55",
									markerUnits: "userSpaceOnUse",
									orient: "auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M0 0 L10 5 L0 10 Z",
										fill: "var(--color-gold-2)"
									})
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "4.5",
									y1: "4.5",
									x2: "4.5",
									y2: "7.2",
									stroke: "var(--color-ink)",
									strokeWidth: "0.26",
									strokeLinecap: "round",
									opacity: "0.55"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									className: "mate-arrow",
									x1: "4.5",
									y1: "4.5",
									x2: "4.5",
									y2: "7.2",
									stroke: "var(--color-gold-2)",
									strokeWidth: "0.16",
									strokeLinecap: "round",
									markerEnd: "url(#mate-head)"
								})
							]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1 flex pl-5",
					"aria-hidden": "true",
					children: FILES.map((file) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex-1 text-center text-xs text-faint",
						children: file
					}, file))
				})]
			})]
		})]
	});
}
function MateSeal() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 86 86",
		className: "size-16 shrink-0 sm:size-20",
		role: "img",
		"aria-label": "Checkmate",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				id: "seal-arc",
				d: "M16 48 A 27 27 0 0 1 70 48"
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "43",
				cy: "43",
				r: "40",
				fill: "var(--color-bg)",
				stroke: "var(--color-gold)",
				strokeWidth: "1.4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "43",
				cy: "43",
				r: "33.5",
				fill: "none",
				stroke: "var(--color-gold)",
				strokeWidth: "0.6",
				opacity: "0.65"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				fill: "var(--color-gold-2)",
				fontFamily: "Outfit, sans-serif",
				fontSize: "7.5",
				fontWeight: "600",
				letterSpacing: "2.4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textPath", {
					href: "#seal-arc",
					startOffset: "50%",
					textAnchor: "middle",
					children: "CHECKMATE"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "43",
				y: "50",
				textAnchor: "middle",
				fill: "var(--color-gold-2)",
				fontFamily: "Fraunces, serif",
				fontSize: "26",
				children: "#"
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 pb-6 md:px-8 md:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:gap-14 lg:pt-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rise text-xs font-medium tracking-widest text-gold uppercase",
					children: "Engine truth, human context"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "rise mt-4 font-display text-4xl leading-tight text-fg sm:text-5xl lg:text-6xl",
					children: "Know the best move. Learn the human one."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rise mt-5 max-w-xl text-lg text-muted",
					style: { animationDelay: "80ms" },
					children: "Chess Assistant runs Stockfish for exact calculation and MAIA for human-style prediction. Every position comes back with the move that wins, and the move a player at your level would actually find."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rise mt-8 flex flex-wrap gap-3",
					style: { animationDelay: "160ms" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/download",
						className: "btn btn-primary",
						children: "Download"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#method",
						className: "btn btn-ghost",
						children: "How it works"
					})]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rise",
				style: { animationDelay: "120ms" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MateBoard, {})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl gap-3 px-5 pb-12 sm:grid-cols-2 md:px-8",
			"aria-label": "Engine and human readings",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "readout px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-faint uppercase",
						children: "Stockfish"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-display text-3xl text-fg",
						children: "Mate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Depth 32. Re1# is forced — the white king has no legal move."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "readout px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-faint uppercase",
						children: "MAIA · 1900"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-display text-3xl text-fg tabular-nums",
						children: "97%"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Strong humans play the same rook. The engine move and the human move agree."
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-6xl px-5 pt-6 pb-16 md:px-8",
			"aria-labelledby": "board-heading",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-3xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "board-heading",
					className: "font-display text-3xl text-fg sm:text-4xl",
					children: "A mate you can see, read two ways"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted",
					children: "Black has just played the rook from e4 to e1. Gold marks that move. The white king on g1 is in check along the first rank, and the pawns on f2, g2, and h2 seal every escape — checkmate. Stockfish reports mate at once. MAIA, set to a master-level human, gives the same rook the overwhelming share of the probability. When the two agree, the idea is both sound and natural. When they do not, the gap is the lesson."
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "method",
			className: "border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-gold uppercase",
						children: "How it works"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 max-w-2xl font-display text-3xl text-fg sm:text-4xl",
						children: "One position. Two readings. Nothing hidden between them."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-10 grid gap-8 md:grid-cols-3",
						children: STEPS.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "border-t border-line pt-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-sm text-gold tabular-nums",
									children: step.n
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 font-display text-2xl text-fg",
									children: step.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-muted",
									children: step.body
								})
							]
						}, step.n))
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "features",
			className: "border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "max-w-2xl font-display text-3xl text-fg sm:text-4xl",
					children: "Calculation beside intuition"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-4 lg:grid-cols-3",
					children: FEATURES.map((feature) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "card p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "icon-well",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(feature.icon, {
									className: "size-5",
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-5 font-display text-2xl text-fg",
								children: feature.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-muted",
								children: feature.body
							})
						]
					}, feature.title))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 md:flex-row md:items-end md:justify-between md:px-8 md:py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl text-fg sm:text-4xl",
						children: "Study the move you missed, not only the move that wins."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted",
						children: "Version 2.5.2 for iOS 17 is on the download page, served from the public GitHub release. The questions are here if you want the engines explained first."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/faq",
						className: "btn btn-ghost",
						children: "Read the FAQ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/download",
						className: "btn btn-primary",
						children: "Download"
					})]
				})]
			})
		})
	] }) });
}
var STEPS = [
	{
		n: "01",
		title: "Set the position",
		body: "Bring a game, a puzzle, or the board in front of you. The same squares are handed to both models. Nothing is rewritten to flatter either one."
	},
	{
		n: "02",
		title: "Stockfish calculates",
		body: "A deep search returns the best move, a numeric evaluation, and the line that proves it — including a forced mate, stated as mate."
	},
	{
		n: "03",
		title: "MAIA interprets",
		body: "A rating-matched policy marks the move a person of that strength would choose, and how crowded the alternatives were."
	}
];
var FEATURES = [
	{
		title: "What Stockfish does",
		icon: Cpu,
		body: "Stockfish searches the tree of legal moves and cuts branches that cannot change the result. NNUE, a neural evaluator built to update as pieces move, scores what remains. You get a principal variation and a hard judgment: better, worse, or mate."
	},
	{
		title: "What MAIA adds",
		icon: Brain,
		body: "MAIA is trained on human games, not on perfect play. It predicts the move a player at a chosen rating is likely to make — the tempting plan, the natural check, the mistake people at that level actually repeat. It does not pretend to be the strongest engine."
	},
	{
		title: "How they share the board",
		icon: GitCompare,
		body: "The engine line and the human line sit in the same frame. Agreement means the right move is also a findable one. Disagreement is the square worth studying: correct and invisible, or familiar and wrong."
	}
];
//#endregion
export { Home as component };
