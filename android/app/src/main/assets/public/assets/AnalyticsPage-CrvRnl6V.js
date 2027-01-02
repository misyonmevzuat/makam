import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CkmXO987.js";
import { a as formatDurationClock, b as CircleCheck, c as SUBJECTS, g as RotateCcw, l as SUBJECT_MAP, o as formatTurkishDate, r as collectWrongQuestionIds, s as EXAM_TOTALS, x as ChartColumn } from "./index-D7XCV6ip.js";
import { t as Trash2 } from "./trash-2-zdtfgo5y.js";
import { n as CircleX, t as QuestionExplanationBox } from "./QuestionExplanationBox-DzFUysey.js";
import { QUESTION_MAP } from "./questions-BJtUkJOC.js";
// src/components/AnalyticsPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var OPTION_LETTERS = [
	"A",
	"B",
	"C",
	"D",
	"E"
];
var AnalyticsPage = ({ savedResults, onClearHistory, onStartExam }) => {
	const [confirmClear, setConfirmClear] = (0, import_react.useState)(false);
	const [wrongFilterSubject, setWrongFilterSubject] = (0, import_react.useState)("ALL");
	const latestWrongChoiceMap = (0, import_react.useMemo)(() => {
		const map = {};
		for (let i = savedResults.length - 1; i >= 0; i--) {
			const res = savedResults[i];
			Object.entries(res.answers).forEach(([qId, ans]) => {
				map[qId] = ans;
			});
		}
		return map;
	}, [savedResults]);
	const wrongQuestionIds = (0, import_react.useMemo)(() => {
		const map = {};
		Object.values(QUESTION_MAP).forEach((q) => {
			map[q.id] = q.correctIndex;
		});
		return collectWrongQuestionIds(savedResults, map);
	}, [savedResults]);
	const subjectMastery = (0, import_react.useMemo)(() => {
		const agg = /* @__PURE__ */ new Map();
		for (const res of savedResults) for (const b of res.subjectBreakdown) {
			const cur = agg.get(b.subjectId) ?? {
				total: 0,
				correct: 0,
				wrong: 0
			};
			cur.total += b.total;
			cur.correct += b.correct;
			cur.wrong += b.wrong;
			agg.set(b.subjectId, cur);
		}
		return SUBJECTS.map((s) => {
			const stats = agg.get(s.id) ?? {
				total: 0,
				correct: 0,
				wrong: 0
			};
			const accuracy = stats.total > 0 ? Math.round(stats.correct / stats.total * 100) : 0;
			return {
				subject: s,
				...stats,
				accuracy
			};
		});
	}, [savedResults]);
	const summaryStats = (0, import_react.useMemo)(() => {
		if (savedResults.length === 0) return {
			totalAttempts: 0,
			bestScore: 0,
			totalAnsweredQuestions: 0,
			overallAccuracy: 0
		};
		let bestScore = 0;
		let totalQuestions = 0;
		let totalCorrect = 0;
		for (const r of savedResults) {
			if (r.estimatedScore > bestScore) bestScore = r.estimatedScore;
			totalQuestions += r.totalQuestions;
			totalCorrect += r.correctCount;
		}
		const overallAccuracy = totalQuestions > 0 ? Math.round(totalCorrect / totalQuestions * 100) : 0;
		return {
			totalAttempts: savedResults.length,
			bestScore,
			totalAnsweredQuestions: totalQuestions,
			overallAccuracy
		};
	}, [savedResults]);
	const filteredWrongQuestions = (0, import_react.useMemo)(() => {
		return wrongQuestionIds.map((id) => QUESTION_MAP[id]).filter((q) => Boolean(q)).filter((q) => wrongFilterSubject === "ALL" || q.subjectId === wrongFilterSubject);
	}, [wrongQuestionIds, wrongFilterSubject]);
	if (savedResults.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-[#0F2942] dark:text-sky-300",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, {
						className: "w-5 h-5",
						"aria-hidden": "true"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-xl font-bold text-[#0F2942] dark:text-sky-200",
					children: "Tamamlanmış Deneme Kaydı Yok"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 dark:text-slate-400",
					children: "İlk testi tamamladığınızda net analizi ve yanlış defteri burada listelenir."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pt-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onStartExam({
							mode: "full",
							title: "Tam Kaymakamlık Denemesi (120 Soru)",
							durationMinutes: EXAM_TOTALS.FULL_DURATION_MINUTES,
							showImmediateFeedback: false
						}),
						className: "px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 transition-colors cursor-pointer",
						children: "120 Soruluk Denemeyi Başlat"
					})
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 pb-16 space-y-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-slate-500 dark:text-slate-400",
						children: "Performans Takibi ve Telafi Çalışması"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl font-bold text-[#0F2942] dark:text-sky-200",
						children: "Analiz ve Yanlış Defteri"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2",
					children: !confirmClear ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setConfirmClear(true),
						className: "inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
							className: "w-3.5 h-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Geçmişi Temizle" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								onClearHistory();
								setConfirmClear(false);
							},
							className: "px-3 py-2 text-xs font-semibold text-white bg-rose-700 rounded-lg hover:bg-rose-800 cursor-pointer",
							children: "Kayıtları Sil"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConfirmClear(false),
							className: "px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-lg cursor-pointer",
							children: "Vazgeç"
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 grid grid-cols-2 lg:grid-cols-4 gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-slate-500 dark:text-slate-400",
						children: "Tamamlanan Oturum"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 font-mono-tabular text-2xl font-bold text-[#0F2942] dark:text-sky-200",
						children: summaryStats.totalAttempts
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-slate-500 dark:text-slate-400",
						children: "En Yüksek Başarı Puanı"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-0.5 font-mono-tabular text-2xl font-bold text-[#0F2942] dark:text-sky-200",
						children: ["%", summaryStats.bestScore.toFixed(1)]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-slate-500 dark:text-slate-400",
						children: "Toplam Çözülen Soru"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 font-mono-tabular text-2xl font-bold text-[#0F2942] dark:text-sky-200",
						children: summaryStats.totalAnsweredQuestions
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-slate-500 dark:text-slate-400",
						children: "Genel Doğruluk Oranı"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-0.5 font-mono-tabular text-2xl font-bold text-[#0F2942] dark:text-sky-200",
						children: ["%", summaryStats.overallAccuracy]
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-0.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg sm:text-xl font-bold text-[#0F2942] dark:text-sky-200",
						children: "9 Derste Kümülatif Başarı Durumu"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500 dark:text-slate-400",
						children: "Tüm deneme ve konu testlerindeki toplam doğru oranınız."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3",
					children: subjectMastery.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 py-1.5 border-b border-slate-100 dark:border-slate-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-slate-800 dark:text-slate-200 truncate",
								children: item.subject.shortName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono-tabular text-xs font-semibold text-[#0F2942] dark:text-sky-300 shrink-0",
								children: item.total > 0 ? `${item.correct}/${item.total} · %${item.accuracy}` : "Veri yok"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-[#0F2942] dark:bg-sky-500 transition-all",
								style: { width: `${item.total > 0 ? item.accuracy : 0}%` }
							})
						})]
					}, item.subject.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-6 py-4 border-b border-slate-200 dark:border-slate-800",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-bold text-[#0F2942] dark:text-sky-200",
						children: "Son Sınav Oturumları"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left border-collapse",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-3 px-6",
									children: "Oturum"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-3 px-4",
									children: "Tarih"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-3 px-4 text-right",
									children: "Süre"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-3 px-4 text-right",
									children: "D / Y / B"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-3 px-6 text-right",
									children: "Net"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-slate-200 dark:divide-slate-800 text-sm",
							children: savedResults.map((res) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-slate-50 dark:hover:bg-slate-800/50",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3.5 px-6 font-medium text-slate-900 dark:text-slate-100",
										children: res.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3.5 px-4 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap",
										children: formatTurkishDate(res.dateIso)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3.5 px-4 text-right font-mono-tabular text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap",
										children: formatDurationClock(res.durationSeconds)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-3.5 px-4 text-right font-mono-tabular text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap",
										children: [
											res.correctCount,
											"D · ",
											res.wrongCount,
											"Y · ",
											res.blankCount,
											"B"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3.5 px-6 text-right font-mono-tabular font-bold text-[#0F2942] dark:text-sky-300 whitespace-nowrap",
										children: res.netScore.toFixed(2)
									})
								]
							}, res.id))
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-2xl font-bold text-[#0F2942] dark:text-sky-200",
							children: [
								"Yanlış Defteri (",
								wrongQuestionIds.length,
								" Soru)"
							]
						}), wrongQuestionIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onStartExam({
								mode: "review",
								title: `Yanlış Sorular Tekrar Testi (${wrongQuestionIds.length} Soru)`,
								durationMinutes: Math.max(10, Math.ceil(wrongQuestionIds.length * 1.5)),
								showImmediateFeedback: true
							}),
							className: "inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 transition-colors max-w-full text-center cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
								className: "w-4 h-4 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tüm Yanlışları Tekrar Çöz" })]
						})]
					}),
					wrongQuestionIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg w-fit",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setWrongFilterSubject("ALL"),
							className: `px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${wrongFilterSubject === "ALL" ? "bg-white dark:bg-slate-700 text-[#0F2942] dark:text-white shadow-xs" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
							children: [
								"Tümü (",
								wrongQuestionIds.length,
								")"
							]
						}), SUBJECTS.map((s) => {
							const count = wrongQuestionIds.filter((id) => QUESTION_MAP[id]?.subjectId === s.id).length;
							if (count === 0) return null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setWrongFilterSubject(s.id),
								className: `px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${wrongFilterSubject === s.id ? "bg-white dark:bg-slate-700 text-[#0F2942] dark:text-white shadow-xs" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
								children: [
									s.shortName,
									" (",
									count,
									")"
								]
							}, s.id);
						})]
					}),
					filteredWrongQuestions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center text-sm text-slate-600 dark:text-slate-400",
						children: "Şu anda bekleyen yanlış sorunuz bulunmamaktadır."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: filteredWrongQuestions.map((q) => {
							const subj = SUBJECT_MAP[q.subjectId];
							const latestWrongIdx = latestWrongChoiceMap[q.id];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "bg-[#F0F7FF] dark:bg-slate-900 neon-card-sky rounded-xl p-4 space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-medium text-slate-600 dark:text-slate-400",
										children: [
											subj.name,
											" · ",
											q.difficulty,
											" ",
											q.legalBasis ? `· ${q.legalBasis}` : ""
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm sm:text-[15px] font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line leading-relaxed",
										children: q.stem
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [latestWrongIdx !== void 0 && latestWrongIdx !== q.correctIndex && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-rose-100 dark:bg-rose-950/70 border border-rose-500 dark:border-rose-700 rounded-lg px-3 py-2 text-xs sm:text-sm text-rose-950 dark:text-rose-200 font-semibold flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "font-mono-tabular mr-1.5",
												children: [OPTION_LETTERS[latestWrongIdx], ")"]
											}), q.options[latestWrongIdx]] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 text-xs font-bold shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, {
													className: "w-3.5 h-3.5 text-rose-700 dark:text-rose-400",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Yanlış" })]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-500 dark:border-emerald-700 rounded-lg px-3 py-2 text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 font-semibold flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "font-mono-tabular mr-1.5",
												children: [OPTION_LETTERS[q.correctIndex], ")"]
											}), q.options[q.correctIndex]] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 text-xs font-bold shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
													className: "w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Doğru" })]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionExplanationBox, { question: q })
								]
							}, q.id);
						})
					})
				]
			})
		]
	});
};
export { AnalyticsPage };
