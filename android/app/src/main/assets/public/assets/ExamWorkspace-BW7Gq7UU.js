import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CkmXO987.js";
import { t as ArrowLeft } from "./arrow-left-DkTSWSvp.js";
import { t as createLucideIcon } from "./createLucideIcon-CfNQG4Hp.js";
import { S as BookOpen, _ as Lock, a as formatDurationClock, b as CircleCheck, c as SUBJECTS, g as RotateCcw, i as evaluateExamSession, l as SUBJECT_MAP, p as X, r as collectWrongQuestionIds, s as EXAM_TOTALS, y as Flag } from "./index-D7XCV6ip.js";
import { t as Clock } from "./clock-DuaV4yYm.js";
import { n as CircleX, t as QuestionExplanationBox } from "./QuestionExplanationBox-DzFUysey.js";
import { QUESTION_MAP, getNextTestPack, getQuestionsForMode, isFreePreviewPackId } from "./questions-BJtUkJOC.js";
import { i as DEMOKRATIKLESME_KARMA_TEST_PACKS } from "./data-q-demokratiklesme-D4FGcK7i.js";
import { n as BASE_GENEL_DENEME_PACKS } from "./data-q-deneme-2-BqKnJpBL.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowRight = createLucideIcon("arrow-right", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "m12 5 7 7-7 7",
	key: "xquz4c"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Bookmark = createLucideIcon("bookmark", [["path", {
	d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",
	key: "1fy3hk"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var SkipForward = createLucideIcon("skip-forward", [["path", {
	d: "M21 4v16",
	key: "7j8fe9"
}], ["path", {
	d: "M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",
	key: "zs4d6"
}]]);
// src/components/ExamWorkspace.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var OPTION_LETTERS = [
	"A",
	"B",
	"C",
	"D",
	"E"
];
var ExamWorkspace = ({ activeConfig, onStartExam, onExitExam, onCompleteExam, onReportQuestion, savedResults, isProLocked = false, onOpenProModal }) => {
	const [selectedStyle, setSelectedStyle] = (0, import_react.useState)("learning");
	const [currentIndex, setCurrentIndex] = (0, import_react.useState)(0);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [flaggedIds, setFlaggedIds] = (0, import_react.useState)([]);
	const [elapsedSeconds, setElapsedSeconds] = (0, import_react.useState)(0);
	const learningStartedAtRef = (0, import_react.useRef)(Date.now());
	const [completedResult, setCompletedResult] = (0, import_react.useState)(null);
	const [reviewOnlyWrong, setReviewOnlyWrong] = (0, import_react.useState)(false);
	const nextPackInfo = (0, import_react.useMemo)(() => activeConfig?.testPackId ? getNextTestPack(activeConfig.testPackId) : null, [activeConfig?.testPackId]);
	const nextExamConfig = (0, import_react.useMemo)(() => {
		if (!activeConfig || !nextPackInfo) return null;
		const { nextPack } = nextPackInfo;
		const prefix = activeConfig.examTitlePrefix ? `${activeConfig.examTitlePrefix} · ` : "";
		return {
			mode: activeConfig.mode,
			subjectId: activeConfig.subjectId,
			testPackId: nextPack.id,
			examTitlePrefix: activeConfig.examTitlePrefix,
			title: `${prefix}${nextPack.title} (${nextPack.questions.length} Soru)`,
			durationMinutes: nextPack.durationMinutes,
			showImmediateFeedback: activeConfig.showImmediateFeedback,
			studyStyle: activeConfig.studyStyle
		};
	}, [activeConfig, nextPackInfo]);
	const wrongQuestionIds = (0, import_react.useMemo)(() => {
		const map = {};
		Object.values(QUESTION_MAP).forEach((q) => {
			map[q.id] = q.correctIndex;
		});
		return collectWrongQuestionIds(savedResults, map);
	}, [savedResults]);
	const activeQuestions = (0, import_react.useMemo)(() => {
		if (!activeConfig) return [];
		return getQuestionsForMode(activeConfig.mode, activeConfig.subjectId, wrongQuestionIds, activeConfig.testPackId);
	}, [activeConfig, wrongQuestionIds]);
	const resolvedStudyStyle = activeConfig?.studyStyle;
	const isTimedExam = resolvedStudyStyle === "exam";
	const isLearningMode = resolvedStudyStyle === "learning";
	const groupedIndices = (0, import_react.useMemo)(() => {
		const groups = [];
		activeQuestions.forEach((q, idx) => {
			const last = groups[groups.length - 1];
			if (!last || last.subjectId !== q.subjectId) groups.push({
				subjectId: q.subjectId,
				name: SUBJECT_MAP[q.subjectId].shortName,
				indices: [idx]
			});
			else last.indices.push(idx);
		});
		return groups;
	}, [activeQuestions]);
	(0, import_react.useEffect)(() => {
		if (!activeConfig) return;
		setCurrentIndex(0);
		setAnswers({});
		setFlaggedIds([]);
		setElapsedSeconds(0);
		learningStartedAtRef.current = Date.now();
		setCompletedResult(null);
		setReviewOnlyWrong(false);
	}, [activeConfig]);
	(0, import_react.useEffect)(() => {
		if (!activeConfig || !isTimedExam || completedResult) return;
		const totalLimitSeconds = activeConfig.durationMinutes * 60;
		const interval = window.setInterval(() => {
			setElapsedSeconds((prev) => {
				const next = prev + 1;
				if (next >= totalLimitSeconds) window.clearInterval(interval);
				return next;
			});
		}, 1e3);
		return () => window.clearInterval(interval);
	}, [
		activeConfig,
		isTimedExam,
		completedResult
	]);
	const finishExam = () => {
		if (!activeConfig || !resolvedStudyStyle || completedResult) return;
		const finalSeconds = isTimedExam ? elapsedSeconds : Math.max(1, Math.round((Date.now() - learningStartedAtRef.current) / 1e3));
		const result = evaluateExamSession({
			mode: activeConfig.mode,
			title: activeConfig.title,
			questions: activeQuestions,
			answers,
			flaggedIds,
			durationSeconds: finalSeconds
		});
		setCompletedResult(result);
		onCompleteExam(result);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	(0, import_react.useEffect)(() => {
		if (!activeConfig || !isTimedExam || completedResult) return;
		const totalLimitSeconds = activeConfig.durationMinutes * 60;
		if (elapsedSeconds >= totalLimitSeconds && activeQuestions.length > 0) finishExam();
	}, [
		elapsedSeconds,
		activeConfig,
		isTimedExam,
		completedResult
	]);
	if (!activeConfig) {
		const isLauncherLearning = selectedStyle === "learning";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 pb-12 space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-200 dark:border-slate-800 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl font-bold text-[#0F2942] dark:text-sky-200",
						children: "Deneme ve Konu Testleri"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
						children: isLauncherLearning ? "Öğrenme Modu · Sayaç yok, her soruda anında doğru yanıt ve açıklama" : "Sınav Modu · Geri sayım sayacı ile gerçek sınav simülasyonu (4Y = 1D)"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "group",
						"aria-label": "Deneme çözme modu",
						className: "inline-flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg self-start sm:self-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedStyle("learning"),
							className: `inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${isLauncherLearning ? "bg-white dark:bg-slate-700 text-[#0F2942] dark:text-white shadow-xs" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
								className: "w-3.5 h-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Öğrenme Modu" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedStyle("exam"),
							className: `inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${!isLauncherLearning ? "bg-white dark:bg-slate-700 text-[#0F2942] dark:text-white shadow-xs" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
								className: "w-3.5 h-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sınav Modu" })]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 gap-2.5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onStartExam({
							mode: "full",
							title: "Tam Kaymakamlık Denemesi (120 Soru)",
							durationMinutes: EXAM_TOTALS.FULL_DURATION_MINUTES,
							showImmediateFeedback: isLauncherLearning,
							studyStyle: selectedStyle
						}),
						className: "text-left bg-emerald-50/60 dark:bg-emerald-950/35 rounded-xl p-3 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 neon-card-emerald neon-card-emerald-interactive space-y-1 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-sm text-slate-900 dark:text-slate-100",
								children: "Tam Deneme"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono-tabular text-xs font-bold text-emerald-800 dark:text-emerald-300",
								children: "1×120"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-600 dark:text-slate-400",
							children: isLauncherLearning ? "38 GYGK + 82 Alan · Süresiz" : `38 GYGK + 82 Alan · ${EXAM_TOTALS.FULL_DURATION_MINUTES} Dk`
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs font-semibold text-slate-600 dark:text-slate-400",
							children: "20 Özgün Tam Kaymakamlık Denemesi (38 GYGK + 82 Alan · 120 Soru)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: isLauncherLearning ? "Süresiz Öğrenme Modu" : "150 Dk Gerçek Sınav Simülasyonu"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 sm:grid-cols-5 gap-2",
						children: BASE_GENEL_DENEME_PACKS.map((pack, idx) => {
							const latestAttempt = savedResults.find((r) => r.mode === "full" && r.title.includes(pack.title));
							const packLocked = isProLocked && idx > 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									if (packLocked && onOpenProModal) {
										onOpenProModal(`${pack.title} ve tüm 20 tam deneme Makama Doğru Pro kapsamındadır.`);
										return;
									}
									onStartExam({
										mode: "full",
										testPackId: pack.id,
										examTitlePrefix: "Genel Kaymakamlık Denemesi",
										title: `Genel Kaymakamlık Denemesi · ${pack.title} (${pack.questions.length} Soru)`,
										durationMinutes: pack.durationMinutes,
										showImmediateFeedback: isLauncherLearning,
										studyStyle: selectedStyle
									});
								},
								className: "text-left bg-white dark:bg-slate-900 rounded-xl p-2.5 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/40 neon-card-emerald neon-card-emerald-interactive space-y-1 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold text-sm text-slate-900 dark:text-slate-100 inline-flex items-center gap-1",
										children: [packLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
											className: "w-3 h-3 text-amber-600 shrink-0",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pack.title })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular text-[11px] font-bold text-emerald-800 dark:text-emerald-300 shrink-0",
										children: idx === 0 && isProLocked ? "Ücretsiz" : packLocked ? "Pro" : "120 Soru"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-slate-500 dark:text-slate-400 truncate",
									children: latestAttempt ? `Son Net: ${latestAttempt.netScore.toFixed(2)}` : isLauncherLearning ? "Süresiz · Anında Çözüm" : `${pack.durationMinutes} Dk · 4Y = 1D`
								})]
							}, pack.id);
						})
					})]
				}),
				wrongQuestionIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onStartExam({
						mode: "review",
						title: `Yanlış Sorular Tekrarı (${wrongQuestionIds.length} Soru)`,
						durationMinutes: Math.max(10, Math.ceil(wrongQuestionIds.length * 1.5)),
						showImmediateFeedback: isLauncherLearning,
						studyStyle: selectedStyle
					}),
					className: "w-full text-left bg-rose-50/50 dark:bg-rose-950/30 rounded-xl p-3 hover:bg-rose-50 dark:hover:bg-rose-950/50 neon-card-rose neon-card-rose-interactive flex items-center justify-between gap-3 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold text-sm text-slate-900 dark:text-slate-100",
						children: "Yanlış Sorular Tekrar Testi"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-600 dark:text-slate-400 mt-0.5",
						children: isLauncherLearning ? "Hatalı çözülen soruları süresiz ve açıklamalı tekrar et" : "Hatalı çözülen soruları süreli sınav düzeninde tekrar et"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono-tabular text-xs font-bold text-rose-800 dark:text-rose-300 shrink-0",
						children: [wrongQuestionIds.length, " Soru →"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs font-semibold text-slate-600 dark:text-slate-400",
						children: "Ders Bazlı Testler"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5",
						children: SUBJECTS.map((subj) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onStartExam({
								mode: "subject",
								subjectId: subj.id,
								title: `${subj.name} (${subj.questionCount} Soru)`,
								durationMinutes: subj.recommendedMinutes,
								showImmediateFeedback: isLauncherLearning,
								studyStyle: selectedStyle
							}),
							className: "text-left bg-white dark:bg-slate-900 rounded-xl p-3 hover:bg-sky-50/60 dark:hover:bg-slate-800/80 neon-card-sky neon-card-sky-interactive space-y-1 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-sm text-slate-900 dark:text-slate-100 truncate",
									children: subj.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono-tabular text-xs font-semibold text-[#0F2942] dark:text-sky-300 shrink-0",
									children: [subj.questionCount, " Soru"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400",
								children: [
									subj.category === "GYGK" ? "GYGK" : "Alan Bilgisi",
									" ·",
									" ",
									isLauncherLearning ? "Süresiz" : `${subj.recommendedMinutes} Dk`
								]
							})]
						}, subj.id))
					})]
				})
			]
		});
	}
	if (!resolvedStudyStyle) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 pb-14 space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onExitExam,
				className: "inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2942] dark:text-sky-200 hover:underline underline-offset-4 cursor-pointer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
					className: "w-4 h-4",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Geri Dön" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-mono-tabular text-xs font-semibold text-slate-500 dark:text-slate-400",
				children: [activeQuestions.length, " Soru"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1 border-b border-slate-200 dark:border-slate-800 pb-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-slate-500 dark:text-slate-400",
						children: "Çözüm Modunu Seçin"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-xl sm:text-2xl font-bold text-[#0F2942] dark:text-sky-200",
						children: activeConfig.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-slate-600 dark:text-slate-400",
						children: "Süre tutmadan öğrenerek ilerleyebilir veya gerçek sınav sayacıyla kendinizi deneyebilirsiniz."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onStartExam({
						...activeConfig,
						studyStyle: "learning",
						showImmediateFeedback: true
					}),
					className: "text-left rounded-xl bg-emerald-50/55 dark:bg-emerald-950/30 hover:bg-emerald-50 dark:hover:bg-emerald-950/55 neon-card-emerald neon-card-emerald-interactive p-5 flex flex-col justify-between gap-4 cursor-pointer group",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-2 text-emerald-800 dark:text-emerald-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
									className: "w-5 h-5 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-lg font-bold text-slate-900 dark:text-slate-100",
									children: "Öğrenme Modu"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono-tabular text-xs font-bold text-emerald-800 dark:text-emerald-300",
								children: "Süresiz"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed",
							children: "Sayaç başlamaz ve süre baskısı yoktur. Her soruyu işaretlediğiniz anda doğru cevabı ve maddesel kanun açıklamasını görebilirsiniz."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-2 border-t border-emerald-200/70 dark:border-emerald-900/60 flex items-center justify-between text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Öğrenme Modunda Başla" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							className: "w-4 h-4 transition-transform group-hover:translate-x-0.5",
							"aria-hidden": "true"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onStartExam({
						...activeConfig,
						studyStyle: "exam",
						showImmediateFeedback: false
					}),
					className: "text-left rounded-xl bg-sky-50/60 dark:bg-sky-950/35 hover:bg-sky-50 dark:hover:bg-sky-950/60 neon-card-sky neon-card-sky-interactive p-5 flex flex-col justify-between gap-4 cursor-pointer group",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-2 text-[#0F2942] dark:text-sky-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
									className: "w-5 h-5 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-lg font-bold text-slate-900 dark:text-slate-100",
									children: "Sınav Modu"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono-tabular text-xs font-bold text-[#0F2942] dark:text-sky-300",
								children: [activeConfig.durationMinutes, " Dk"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed",
							children: "Gerçek sınav simülasyonudur. Başladığınızda geri sayım sayacı çalışır; doğru-yanlış ve çözümler testi tamamladığınızda gösterilir."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-2 border-t border-sky-200/70 dark:border-sky-900/60 flex items-center justify-between text-xs sm:text-sm font-semibold text-[#0F2942] dark:text-sky-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Sınavı Başlat (",
							activeConfig.durationMinutes,
							" Dk)"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							className: "w-4 h-4 transition-transform group-hover:translate-x-0.5",
							"aria-hidden": "true"
						})]
					})]
				})]
			})]
		})]
	});
	if (completedResult) {
		const displayedQuestions = reviewOnlyWrong ? activeQuestions.filter((q) => completedResult.answers[q.id] !== void 0 && completedResult.answers[q.id] !== q.correctIndex) : activeQuestions;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-12 space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-medium text-slate-500 dark:text-slate-400",
								children: [
									isLearningMode ? "Öğrenme Modu Tamamlandı" : "Sınav Tamamlandı",
									" · Süre:",
									" ",
									formatDurationClock(completedResult.durationSeconds)
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-xl sm:text-2xl font-bold text-[#0F2942] dark:text-sky-200",
								children: completedResult.title
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2.5",
							children: [
								nextExamConfig && nextPackInfo ? (() => {
									const isNextLocked = isProLocked && !isFreePreviewPackId(nextExamConfig.testPackId ?? "");
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											if (isNextLocked && onOpenProModal) {
												onOpenProModal(`${nextPackInfo.nextPack.title} Makama Doğru Pro üyeliği ile açılır.`);
												return;
											}
											onStartExam(nextExamConfig);
										},
										className: `inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white rounded-lg transition-colors cursor-pointer max-w-full text-center leading-snug ${isNextLocked ? "bg-slate-700 hover:bg-slate-800" : "bg-emerald-700 hover:bg-emerald-800"}`,
										children: [isNextLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
											className: "w-4 h-4 shrink-0",
											"aria-hidden": "true"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, {
											className: "w-4 h-4 shrink-0",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "break-words",
											children: nextPackInfo.nextPack.id.startsWith("kaymakamlik-deneme-") ? `Sıradaki Deneme (${nextPackInfo.nextPack.title})${isNextLocked ? " · Pro" : ""}` : `Sıradaki Test (Test ${String(nextPackInfo.nextPack.testNumber).padStart(2, "0")})${isNextLocked ? " · Pro" : ""}`
										})]
									});
								})() : !activeConfig.testPackId && activeConfig.mode === "subject" && activeConfig.subjectId === "demokratiklesme" && DEMOKRATIKLESME_KARMA_TEST_PACKS[0] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										const firstPack = DEMOKRATIKLESME_KARMA_TEST_PACKS[0];
										onStartExam({
											mode: "subject",
											subjectId: "demokratiklesme",
											testPackId: firstPack.id,
											examTitlePrefix: "İnsan Hakları Karma",
											title: `İnsan Hakları Karma · ${firstPack.title} (${firstPack.questions.length} Soru)`,
											durationMinutes: firstPack.durationMinutes,
											showImmediateFeedback: activeConfig.showImmediateFeedback,
											studyStyle: activeConfig.studyStyle
										});
									},
									className: "inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer max-w-full text-center leading-snug",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, {
										className: "w-4 h-4 shrink-0",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "break-words",
										children: "İnsan Hakları Test 01’e Geç (20 Soru)"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onStartExam({ ...activeConfig }),
									className: "inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
										className: "w-4 h-4 shrink-0",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tekrar Çöz" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onExitExam,
									className: "px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 transition-colors cursor-pointer shrink-0",
									children: "Ana Sayfaya Dön"
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-slate-500 dark:text-slate-400",
									children: "Toplam Net (4Y = 1D)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 font-mono-tabular text-2xl sm:text-3xl font-bold text-[#0F2942] dark:text-sky-200",
									children: completedResult.netScore.toFixed(2)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
									children: [completedResult.totalQuestions, " soru üzerinden"]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-slate-500 dark:text-slate-400",
									children: "Doğru / Yanlış / Boş"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 font-mono-tabular text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100",
									children: [
										completedResult.correctCount,
										"D · ",
										completedResult.wrongCount,
										"Y ·",
										" ",
										completedResult.blankCount,
										"B"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
									children: ["Başarı puanı: %", completedResult.estimatedScore.toFixed(1)]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-slate-500 dark:text-slate-400",
									children: "GYGK Net"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 font-mono-tabular text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100",
									children: completedResult.gygkNet.toFixed(2)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
									children: "Genel Yetenek ve Kültür"
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-slate-500 dark:text-slate-400",
									children: "Alan Bilgisi Net"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 font-mono-tabular text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100",
									children: completedResult.alanNet.toFixed(2)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
									children: "Hukuk, İdare ve Ekonomi"
								})
							] })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-6 py-4 border-b border-slate-200 dark:border-slate-800",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-bold text-[#0F2942] dark:text-sky-200",
							children: "Ders Bazlı Performans Dağılımı"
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
										children: "Ders"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-4 text-right",
										children: "Soru"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-4 text-right",
										children: "Doğru"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-4 text-right",
										children: "Yanlış"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-4 text-right",
										children: "Boş"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-3 px-6 text-right",
										children: "Net"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-slate-200 dark:divide-slate-800 text-sm",
								children: completedResult.subjectBreakdown.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "hover:bg-slate-50 dark:hover:bg-slate-800/50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 px-6 font-medium text-slate-900 dark:text-slate-100",
											children: row.subjectName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 px-4 text-right font-mono-tabular text-slate-600 dark:text-slate-400",
											children: row.total
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 px-4 text-right font-mono-tabular text-emerald-700 dark:text-emerald-400 font-semibold",
											children: row.correct
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 px-4 text-right font-mono-tabular text-rose-700 dark:text-rose-400 font-semibold",
											children: row.wrong
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 px-4 text-right font-mono-tabular text-slate-500 dark:text-slate-400",
											children: row.blank
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 px-6 text-right font-mono-tabular font-bold text-[#0F2942] dark:text-sky-300",
											children: row.net.toFixed(2)
										})
									]
								}, row.subjectId))
							})]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-bold text-[#0F2942] dark:text-sky-200",
							children: "Ayrıntılı Soru Çözüm İncelemesi"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg self-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setReviewOnlyWrong(false),
								className: `px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${!reviewOnlyWrong ? "bg-white dark:bg-slate-700 text-[#0F2942] dark:text-white shadow-xs" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
								children: [
									"Tümü (",
									activeQuestions.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setReviewOnlyWrong(true),
								className: `px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${reviewOnlyWrong ? "bg-white dark:bg-slate-700 text-[#0F2942] dark:text-white shadow-xs" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
								children: [
									"Yalnızca Yanlışlar (",
									completedResult.wrongCount,
									")"
								]
							})]
						})]
					}), displayedQuestions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center text-sm text-slate-600 dark:text-slate-400",
						children: "Bu oturumda yanlış yanıtladığınız soru bulunmamaktadır."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: displayedQuestions.map((q) => {
							const chosen = completedResult.answers[q.id];
							const isCorrect = chosen === q.correctIndex;
							const isBlank = chosen === void 0;
							const subj = SUBJECT_MAP[q.subjectId];
							const globalNum = activeQuestions.findIndex((x) => x.id === q.id) + 1;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "bg-[#F0F7FF] dark:bg-slate-900 neon-card-sky rounded-xl p-4 space-y-2.5 min-w-0 overflow-hidden",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-slate-600 dark:text-slate-400 font-medium min-w-0 break-words",
											children: [
												"Soru ",
												globalNum,
												" · ",
												subj.name,
												" · ",
												q.difficulty
											]
										}), isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
												className: "w-4 h-4",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Doğru Yanıt" })]
										}) : isBlank ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-slate-500 dark:text-slate-400",
											children: "Boş Bırakıldı"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 font-semibold text-rose-700 dark:text-rose-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, {
												className: "w-4 h-4",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Yanlış Yanıt" })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm sm:text-[15px] font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line leading-relaxed break-words",
										children: q.stem
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-1.5",
										children: q.options.map((opt, idx) => {
											const isOptionCorrect = idx === q.correctIndex;
											const isOptionChosen = idx === chosen;
											let style = "border-sky-200/80 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200";
											let tag = "";
											if (isOptionCorrect) {
												style = "border-emerald-500 dark:border-emerald-700 bg-emerald-100 dark:bg-emerald-950/70 text-emerald-950 dark:text-emerald-200 font-semibold";
												tag = "Doğru";
											} else if (isOptionChosen && !isOptionCorrect) {
												style = "border-rose-500 dark:border-rose-700 bg-rose-100 dark:bg-rose-950/70 text-rose-950 dark:text-rose-200 font-semibold";
												tag = "Yanlış";
											}
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `px-3 py-2 rounded-lg border text-xs sm:text-sm flex items-start justify-between gap-2.5 min-w-0 ${style}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "min-w-0 flex-1 break-words",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "font-mono-tabular mr-1.5",
														children: [OPTION_LETTERS[idx], ")"]
													}), opt]
												}), tag && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-xs font-bold shrink-0",
													children: [isOptionCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
														className: "w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400",
														"aria-hidden": "true"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, {
														className: "w-3.5 h-3.5 text-rose-700 dark:text-rose-400",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tag })]
												})]
											}, idx);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionExplanationBox, { question: q })
								]
							}, q.id);
						})
					})]
				})
			]
		});
	}
	const currentQuestion = activeQuestions[currentIndex];
	if (!currentQuestion) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-3xl mx-auto px-4 py-16 text-center space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-slate-600 dark:text-slate-400",
			children: "Seçilen mod için soru bulunamadı."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: onExitExam,
			className: "px-4 py-2 text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg cursor-pointer",
			children: "Geri Dön"
		})]
	});
	const remainingSeconds = Math.max(0, activeConfig.durationMinutes * 60 - elapsedSeconds);
	const currentSubject = SUBJECT_MAP[currentQuestion.subjectId];
	const selectedOption = answers[currentQuestion.id];
	const isFlagged = flaggedIds.includes(currentQuestion.id);
	const answeredCount = Object.keys(answers).length;
	const showInstantFeedback = isLearningMode || activeConfig.showImmediateFeedback;
	const showInstantExplanation = showInstantFeedback && selectedOption !== void 0;
	const toggleFlag = () => {
		setFlaggedIds((prev) => prev.includes(currentQuestion.id) ? prev.filter((id) => id !== currentQuestion.id) : [...prev, currentQuestion.id]);
	};
	const selectOption = (optIndex) => {
		setAnswers((prev) => ({
			...prev,
			[currentQuestion.id]: optIndex
		}));
	};
	const clearSelection = () => {
		setAnswers((prev) => {
			const next = { ...prev };
			delete next[currentQuestion.id];
			return next;
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 pb-6 space-y-2.5 sm:space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 sm:px-4 py-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onExitExam,
					"aria-label": "Sınavdan Çık",
					title: "Sınavdan Çık",
					className: "inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/60 text-slate-700 dark:text-slate-200 hover:text-rose-700 dark:hover:text-rose-300 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
						className: "w-4 h-4",
						"aria-hidden": "true"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 space-y-0.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-slate-500 dark:text-slate-400 truncate",
						children: [
							isLearningMode ? "Öğrenme Modu" : "Sınav Modu",
							" ·",
							" ",
							"Yanıtlanan: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono-tabular font-semibold",
								children: answeredCount
							}),
							" /",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono-tabular",
								children: activeQuestions.length
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						title: activeConfig.title,
						className: "font-display text-sm sm:text-base font-bold text-[#0F2942] dark:text-sky-200 truncate",
						children: activeConfig.title
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 shrink-0",
				children: [isTimedExam ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs sm:text-sm font-mono-tabular font-semibold ${remainingSeconds < 300 ? "bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300" : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-[#0F2942] dark:text-sky-200"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
						className: "w-4 h-4",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatDurationClock(remainingSeconds) })]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
						className: "w-4 h-4",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Süresiz" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: finishExam,
					className: "px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer",
					children: "Bitir"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-start",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-8 min-w-0 max-w-full overflow-hidden bg-[#F0F7FF] dark:bg-slate-900 neon-card-sky rounded-xl p-3 sm:p-5 flex flex-col min-h-[calc(100dvh-12.5rem)] sm:min-h-[calc(100dvh-11rem)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-sky-200/70 dark:border-slate-800 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 min-w-0 break-words",
							children: [
								currentSubject.categoryLabel,
								" · ",
								currentSubject.name,
								" ·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono-tabular font-semibold text-[#0F2942] dark:text-sky-300",
									children: [
										"Soru ",
										currentIndex + 1,
										" / ",
										activeQuestions.length
									]
								}),
								" ",
								"· ",
								currentQuestion.difficulty
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5 shrink-0",
							children: [onReportQuestion && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onReportQuestion(currentQuestion),
								className: "inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg border bg-white dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-rose-700 dark:hover:text-rose-300 hover:border-rose-200 dark:hover:border-rose-800 transition-colors cursor-pointer whitespace-nowrap shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
									className: "w-3.5 h-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hatalı Soru Bildir" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: toggleFlag,
								className: `inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${isFlagged ? "bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-300" : "bg-white dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, {
									className: "w-3.5 h-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isFlagged ? "İşaretli" : "Kontrol İçin İşaretle" })]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 py-3 space-y-3 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[15px] sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line break-words",
								children: currentQuestion.stem
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-1.5",
								role: "radiogroup",
								"aria-label": "Soru seçenekleri",
								children: currentQuestion.options.map((opt, idx) => {
									const isSelected = selectedOption === idx;
									const isCorrect = idx === currentQuestion.correctIndex;
									let optionClass = "border-sky-200/80 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 hover:border-sky-300 dark:hover:border-sky-700 hover:bg-white dark:hover:bg-slate-800";
									let statusLabel = "";
									if (showInstantExplanation) {
										if (isCorrect) {
											optionClass = "border-emerald-500 dark:border-emerald-700 bg-emerald-100 dark:bg-emerald-950/70 text-emerald-950 dark:text-emerald-200 font-semibold";
											statusLabel = "Doğru";
										} else if (isSelected && !isCorrect) {
											optionClass = "border-rose-500 dark:border-rose-700 bg-rose-100 dark:bg-rose-950/70 text-rose-950 dark:text-rose-200 font-semibold";
											statusLabel = "Yanlış";
										}
									} else if (isSelected) {
										optionClass = "border-[#0F2942] dark:border-sky-400 bg-white dark:bg-slate-800 text-[#0F2942] dark:text-sky-200 font-semibold ring-1 ring-[#0F2942] dark:ring-sky-400";
										statusLabel = "Seçildi";
									}
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "radio",
										"aria-checked": isSelected,
										onClick: () => selectOption(idx),
										className: `w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-start justify-between gap-2.5 min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942] dark:focus-visible:outline-sky-400 ${optionClass}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-start gap-2 text-xs sm:text-sm leading-snug min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-tabular font-bold shrink-0",
												children: [OPTION_LETTERS[idx], ")"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "min-w-0 flex-1 break-words",
												children: opt
											})]
										}), statusLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-xs font-bold shrink-0",
											children: [
												showInstantExplanation && isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
													className: "w-4 h-4 text-emerald-700 dark:text-emerald-400",
													"aria-hidden": "true"
												}),
												showInstantExplanation && isSelected && !isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, {
													className: "w-4 h-4 text-rose-700 dark:text-rose-400",
													"aria-hidden": "true"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusLabel })
											]
										})]
									}, idx);
								})
							}),
							showInstantExplanation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionExplanationBox, { question: currentQuestion })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-auto sticky bottom-2 z-20 pt-2.5 pb-1 -mx-1 px-1 sm:-mx-3 sm:px-3 border-t border-sky-200/70 dark:border-slate-800 bg-[#F0F7FF]/95 dark:bg-slate-900/95 backdrop-blur-xs rounded-b-xl flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: currentIndex === 0,
								onClick: () => setCurrentIndex((i) => Math.max(0, i - 1)),
								className: "inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-sky-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
									className: "w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Önceki" })]
							}),
							selectedOption !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: clearSelection,
								className: "px-2 sm:px-3 py-2 text-[11px] sm:text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-sky-200 dark:border-slate-700 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sm:hidden",
									children: "Temizle"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Seçimi Temizle"
								})]
							}),
							currentIndex < activeQuestions.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1)),
								className: "inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 transition-colors cursor-pointer shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sonraki" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									className: "w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0",
									"aria-hidden": "true"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: finishExam,
								className: "px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors cursor-pointer shrink-0",
								children: "Sonuçları Gör"
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "lg:col-span-4 min-w-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 flex flex-col gap-3 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7.5rem)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2.5 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-base font-bold text-[#0F2942] dark:text-sky-200",
							children: "Soru Gezgini"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono-tabular text-xs text-slate-500 dark:text-slate-400",
							children: [
								answeredCount,
								"/",
								activeQuestions.length,
								" Yanıtlı"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-2.5 text-[11px] text-slate-600 dark:text-slate-400 shrink-0",
						children: showInstantFeedback ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-emerald-700 dark:text-emerald-400 font-semibold",
								children: "Yeşil: Doğru"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-rose-700 dark:text-rose-400 font-semibold",
								children: "Kırmızı: Yanlış"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sarı: İşaretli" })
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Koyu: Yanıtlandı" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Çerçeveli: Aktif" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sarı: İşaretli" })
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "no-scrollbar flex-1 max-h-[420px] lg:max-h-none overflow-y-auto pr-1 space-y-2.5",
						children: groupedIndices.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-semibold text-slate-600 dark:text-slate-400",
								children: [
									group.name,
									" (",
									group.indices.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-6 gap-1",
								children: group.indices.map((qIdx) => {
									const q = activeQuestions[qIdx];
									const isCurrent = qIdx === currentIndex;
									const userChoice = answers[q.id];
									const isAnswered = userChoice !== void 0;
									const isRight = isAnswered && userChoice === q.correctIndex;
									const qFlagged = flaggedIds.includes(q.id);
									let btnClass = "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700";
									if (isAnswered) {
										if (showInstantFeedback) btnClass = isRight ? "bg-emerald-600 border-emerald-600 text-white" : "bg-rose-600 border-rose-600 text-white";
										else btnClass = "bg-[#0F2942] dark:bg-sky-700 border-[#0F2942] dark:border-sky-700 text-white";
									}
									if (qFlagged && !isAnswered) btnClass = "bg-amber-50 dark:bg-amber-950/60 border-amber-400 dark:border-amber-700 text-amber-900 dark:text-amber-300";
									else if (qFlagged && isAnswered) btnClass = `${btnClass} ring-1 ring-amber-400`;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCurrentIndex(qIdx),
										"aria-label": `Soru ${qIdx + 1}`,
										className: `h-8 rounded-md border text-xs font-mono-tabular font-semibold transition-colors cursor-pointer ${btnClass} ${isCurrent ? "ring-2 ring-offset-1 dark:ring-offset-slate-900 ring-[#0F2942] dark:ring-sky-400" : ""}`,
										children: qIdx + 1
									}, q.id);
								})
							})]
						}, group.subjectId))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-2 border-t border-slate-200 dark:border-slate-800",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onExitExam,
							className: "w-full py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer",
							children: isLearningMode ? "Çalışmadan Kaydetmeden Çık" : "Sınavdan Kaydetmeden Çık"
						})
					})
				]
			})]
		})]
	});
};
export { ExamWorkspace };
