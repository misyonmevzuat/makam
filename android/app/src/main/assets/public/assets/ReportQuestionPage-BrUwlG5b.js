import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CkmXO987.js";
import { t as createLucideIcon } from "./createLucideIcon-CfNQG4Hp.js";
import { t as ArrowLeft } from "./arrow-left-DkTSWSvp.js";
import { b as CircleCheck, c as SUBJECTS, f as sendViaResend, h as Send, l as SUBJECT_MAP, m as ShieldCheck, p as X, v as LoaderCircle, y as Flag } from "./index-D7XCV6ip.js";
import { t as Search } from "./search-BoqnPyg0.js";
import { t as Trash2 } from "./trash-2-zdtfgo5y.js";
import { ALL_QUESTIONS } from "./questions-BJtUkJOC.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Check = createLucideIcon("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Copy = createLucideIcon("copy", [["rect", {
	width: "14",
	height: "14",
	x: "8",
	y: "8",
	rx: "2",
	ry: "2",
	key: "17jyea"
}], ["path", {
	d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
	key: "zix9uf"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TriangleAlert = createLucideIcon("triangle-alert", [
	["path", {
		d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
		key: "wmoenq"
	}],
	["path", {
		d: "M12 9v4",
		key: "juzpu7"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
// src/components/ReportQuestionPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var REPORT_STORAGE_KEY = "mulkiye_question_reports_v1";
var ERROR_TYPES = [
	"Yanlış Cevap Anahtarı",
	"Mevzuat Değişikliği / Güncellik",
	"Madde Atfı veya Açıklama Hatası",
	"Eksik veya Çelişkili Seçenek",
	"Yazım / İfade Hatası"
];
var OPTION_LETTERS = [
	"A",
	"B",
	"C",
	"D",
	"E"
];
function loadReports() {
	try {
		const raw = localStorage.getItem(REPORT_STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveReports(items) {
	try {
		localStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(items));
	} catch {}
}
var ReportQuestionPage = ({ prefilledQuestion = null, hasActiveExam = false, onBackToExam, onClearPrefill, onNavigate }) => {
	const [selectedQuestion, setSelectedQuestion] = (0, import_react.useState)(prefilledQuestion);
	const [subjectFilter, setSubjectFilter] = (0, import_react.useState)(prefilledQuestion ? prefilledQuestion.subjectId : "ALL");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [manualReference, setManualReference] = (0, import_react.useState)("");
	const [errorType, setErrorType] = (0, import_react.useState)(ERROR_TYPES[0]);
	const [suggestedOption, setSuggestedOption] = (0, import_react.useState)("Belirtmek İstemiyorum");
	const [legalReference, setLegalReference] = (0, import_react.useState)("");
	const [replyTo, setReplyTo] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [isSending, setIsSending] = (0, import_react.useState)(false);
	const [deliveryNotice, setDeliveryNotice] = (0, import_react.useState)(null);
	const [submittedRecord, setSubmittedRecord] = (0, import_react.useState)(null);
	const [reports, setReports] = (0, import_react.useState)(() => loadReports());
	const [copiedId, setCopiedId] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (prefilledQuestion) {
			setSelectedQuestion(prefilledQuestion);
			setSubjectFilter(prefilledQuestion.subjectId);
			setLegalReference(prefilledQuestion.legalBasis ?? "");
			setSubmittedRecord(null);
		}
	}, [prefilledQuestion]);
	const searchResults = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
		if (!q) return [];
		const results = [];
		for (let i = 0; i < ALL_QUESTIONS.length; i += 1) {
			const item = ALL_QUESTIONS[i];
			if (subjectFilter !== "ALL" && item.subjectId !== subjectFilter) continue;
			if (`${item.id} ${item.stem} ${item.legalBasis ?? ""}`.toLocaleLowerCase("tr-TR").includes(q)) {
				results.push(item);
				if (results.length >= 10) break;
			}
		}
		return results;
	}, [searchQuery, subjectFilter]);
	const handleSelectQuestion = (question) => {
		setSelectedQuestion(question);
		setSubjectFilter(question.subjectId);
		setLegalReference(question.legalBasis ?? "");
		setSearchQuery("");
	};
	const handleClearSelectedQuestion = () => {
		setSelectedQuestion(null);
		setLegalReference("");
		onClearPrefill?.();
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (isSending || !description.trim()) return;
		if (!selectedQuestion && !manualReference.trim()) return;
		setIsSending(true);
		const subjectName = selectedQuestion ? SUBJECT_MAP[selectedQuestion.subjectId].name : subjectFilter === "ALL" ? "Genel Mevzuat / Belirtilen Referans" : SUBJECT_MAP[subjectFilter].name;
		const snippet = selectedQuestion ? selectedQuestion.stem.slice(0, 180) + (selectedQuestion.stem.length > 180 ? "…" : "") : "";
		const trimmedManualRef = manualReference.trim();
		const trimmedLegalRef = legalReference.trim();
		const trimmedDescription = description.trim();
		const trimmedReplyTo = replyTo.trim();
		const mailResult = await sendViaResend({
			type: "report",
			...trimmedReplyTo ? { replyTo: trimmedReplyTo } : {},
			payload: {
				subjectName,
				questionId: selectedQuestion?.id,
				questionStemSnippet: snippet,
				manualReference: trimmedManualRef,
				errorType,
				suggestedOption,
				legalReference: trimmedLegalRef,
				description: trimmedDescription
			}
		});
		const record = {
			id: `rpt-${Date.now()}`,
			questionId: selectedQuestion?.id,
			subjectName,
			questionStemSnippet: snippet,
			manualReference: trimmedManualRef,
			errorType,
			suggestedOption,
			legalReference: trimmedLegalRef,
			description: trimmedDescription,
			createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
		};
		const next = [record, ...reports].slice(0, 50);
		setReports(next);
		saveReports(next);
		setDeliveryNotice({
			sent: mailResult.sent,
			detail: mailResult.error
		});
		setSubmittedRecord(record);
		setIsSending(false);
	};
	const handleNewReport = () => {
		setSubmittedRecord(null);
		setDeliveryNotice(null);
		setDescription("");
		setReplyTo("");
		setSuggestedOption("Belirtmek İstemiyorum");
		if (!prefilledQuestion) {
			setSelectedQuestion(null);
			setManualReference("");
			setLegalReference("");
		}
	};
	const handleDeleteReport = (id) => {
		const next = reports.filter((r) => r.id !== id);
		setReports(next);
		saveReports(next);
	};
	const handleClearAllReports = () => {
		setReports([]);
		saveReports([]);
	};
	const handleCopyReport = async (item) => {
		const summaryLines = [
			`Ders: ${item.subjectName}`,
			item.questionId ? `Soru Kodu: ${item.questionId}` : null,
			item.manualReference ? `Test / Konu Referansı: ${item.manualReference}` : null,
			`Hata Türü: ${item.errorType}`,
			item.suggestedOption !== "Belirtmek İstemiyorum" ? `Önerilen Şık: ${item.suggestedOption}` : null,
			item.legalReference ? `Mevzuat Dayanağı: ${item.legalReference}` : null,
			`Açıklama: ${item.description}`
		].filter(Boolean).join("\n");
		try {
			await navigator.clipboard.writeText(summaryLines);
			setCopiedId(item.id);
			window.setTimeout(() => setCopiedId((prev) => prev === item.id ? null : prev), 1800);
		} catch {}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-12 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400",
							children: [
								"Akademik İçerik Denetimi · ",
								ALL_QUESTIONS.length.toLocaleString("tr-TR"),
								" Soru Havuzu"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl sm:text-3xl font-bold text-[#0F2942] dark:text-sky-200",
							children: "Hatalı Soru Bildir"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-slate-500 dark:text-slate-400",
							children: "Cevap anahtarı, mevzuat güncelliği veya ifade hatası gördüğünüz soruları kayıt altına alın"
						})
					]
				}), hasActiveExam && onBackToExam && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBackToExam,
					className: "inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0F2942] dark:text-sky-200 bg-[#F0F7FF] dark:bg-slate-800 border border-sky-200 dark:border-slate-700 rounded-lg hover:bg-sky-100/70 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
						className: "w-3.5 h-3.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Çözüme Dön" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#F0F7FF] dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
						className: "w-4 h-4 text-[#0F2942] dark:text-sky-300 shrink-0 mt-0.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-slate-700 dark:text-slate-300 leading-relaxed",
						children: [
							"Bildirimleriniz doğrudan içerik denetim ekibine e-posta ile iletilir ve tarayıcınızdaki düzeltme defterine kaydedilir. Deneme çözerken herhangi bir sorunun üst köşesindeki ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-semibold",
								children: "Hatalı Soru Bildir"
							}),
							" düğmesiyle de bu ekrana doğrudan aktarabilirsiniz."
						]
					})]
				}), onNavigate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onNavigate("privacy"),
					className: "inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] dark:text-sky-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer self-end sm:self-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
						className: "w-3.5 h-3.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gizlilik ve Yasal Uyarı" })]
				})]
			}),
			submittedRecord ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 rounded-xl p-5 text-center space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
						className: "w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-bold text-[#0F2942] dark:text-sky-200",
							children: deliveryNotice?.sent ? "Soru Hata Bildirimi Gönderildi ve Kaydedildi" : "Soru Hata Bildirimi Yerel Olarak Kaydedildi"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs sm:text-sm text-slate-600 dark:text-slate-300",
							children: [
								submittedRecord.subjectName,
								" · ",
								submittedRecord.errorType,
								" kaydı oluşturuldu.",
								" ",
								deliveryNotice?.sent ? "Bildirim e-posta ile başarıyla iletildi." : deliveryNotice?.detail || ""
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-center gap-2",
						children: [hasActiveExam && onBackToExam && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onBackToExam,
							className: "inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F2942] dark:text-sky-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
								className: "w-3.5 h-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sınava Geri Dön" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleNewReport,
							className: "px-4 py-2 text-xs font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 rounded-lg transition-colors cursor-pointer",
							children: "Yeni Bildirim Oluştur"
						})]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5 pb-3.5 border-b border-slate-200 dark:border-slate-800",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs sm:text-sm font-bold text-[#0F2942] dark:text-sky-200",
							children: "1. Bildirilecek Soruyu Seçin veya Tanımlayın"
						}), selectedQuestion && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleClearSelectedQuestion,
							className: "inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "w-3.5 h-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Seçimi Kaldır" })]
						})]
					}), selectedQuestion ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-[#F0F7FF] dark:bg-slate-800/70 border border-sky-200 dark:border-slate-700 rounded-lg p-3.5 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-slate-600 dark:text-slate-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									SUBJECT_MAP[selectedQuestion.subjectId].name,
									" · ",
									selectedQuestion.difficulty
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono-tabular text-[#0F2942] dark:text-sky-300 font-semibold",
									children: [
										"Kod: ",
										selectedQuestion.id,
										" · Doğru Cevap: ",
										OPTION_LETTERS[selectedQuestion.correctIndex]
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line break-words",
								children: selectedQuestion.stem
							}),
							selectedQuestion.legalBasis && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-600 dark:text-slate-400",
								children: ["Dayanak: ", selectedQuestion.legalBasis]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-12 gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-4 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "report-subject",
										className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
										children: "Ders Filtresi"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										id: "report-subject",
										value: subjectFilter,
										onChange: (e) => setSubjectFilter(e.target.value),
										className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "ALL",
											children: "Tüm Dersler"
										}), SUBJECTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: s.id,
											children: s.name
										}, s.id))]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-8 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "report-search",
										className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
										children: "Soru Havuzunda Ara (Anahtar kelime, Kanun no veya Soru kodu)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
											className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "report-search",
											type: "text",
											value: searchQuery,
											onChange: (e) => setSearchQuery(e.target.value),
											placeholder: "Örn. 5442, kaymakam, ihale, anayasa...",
											className: "w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
										})]
									})]
								})]
							}),
							searchQuery.trim().length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-700 max-h-56 overflow-y-auto bg-slate-50 dark:bg-slate-800/60",
								children: searchResults.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "p-3 text-xs text-slate-500 dark:text-slate-400",
									children: "Eşleşen soru bulunamadı. Aşağıdaki alana test veya kanun adını manuel yazabilirsiniz."
								}) : searchResults.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleSelectQuestion(item),
									className: "w-full text-left p-2.5 hover:bg-sky-50 dark:hover:bg-slate-700/80 transition-colors space-y-0.5 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 text-[11px] font-semibold text-[#0F2942] dark:text-sky-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: SUBJECT_MAP[item.subjectId].shortName }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular",
											children: item.id
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-700 dark:text-slate-200 line-clamp-2",
										children: item.stem
									})]
								}, item.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "report-manual-ref",
									className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
									children: [
										"Veya Test / Kanun / Soru Referansını Elle Yazın",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-normal text-slate-500 dark:text-slate-400",
											children: "(Soru seçilmediyse zorunludur)"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "report-manual-ref",
									type: "text",
									required: !selectedQuestion,
									value: manualReference,
									onChange: (e) => setManualReference(e.target.value),
									placeholder: "Örn. 6085 Sayılı Sayıştay Kanunu · Test 4 · Soru 12",
									className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
								})]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs sm:text-sm font-bold text-[#0F2942] dark:text-sky-200",
							children: "2. Hata Detayı ve Düzeltme Önerisi"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "report-error-type",
									className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
									children: "Hata Kategorisi"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									id: "report-error-type",
									value: errorType,
									onChange: (e) => setErrorType(e.target.value),
									className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400",
									children: ERROR_TYPES.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: type,
										children: type
									}, type))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "report-suggested-option",
									className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
									children: "Önerilen Doğru Seçenek (İsteğe Bağlı)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "report-suggested-option",
									value: suggestedOption,
									onChange: (e) => setSuggestedOption(e.target.value),
									className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Belirtmek İstemiyorum",
										children: "Belirtmek İstemiyorum"
									}), OPTION_LETTERS.map((letter) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: `${letter} Şıkkı`,
										children: [letter, " Şıkkı"]
									}, letter))]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "report-legal-ref",
									className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
									children: "İlgili Kanun / Madde Dayanağı (İsteğe Bağlı)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "report-legal-ref",
									type: "text",
									value: legalReference,
									onChange: (e) => setLegalReference(e.target.value),
									placeholder: "Örn. 1982 Anayasası m.104, 5393 SK m.23",
									className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "report-email",
									className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
									children: "E-posta Adresiniz (Geri Dönüş İçin - İsteğe Bağlı)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "report-email",
									type: "email",
									value: replyTo,
									onChange: (e) => setReplyTo(e.target.value),
									placeholder: "ornek@eposta.com",
									className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "report-description",
								className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
								children: "Hata Açıklaması ve Gerekçe"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "report-description",
								rows: 4,
								required: true,
								value: description,
								onChange: (e) => setDescription(e.target.value),
								placeholder: "Sorudaki hatayı, güncel mevzuat hükmünü veya önerdiğiniz düzeltmeyi açıklayın...",
								className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400 resize-y"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-500 dark:text-slate-400",
								children: "Bildirimler e-posta ile iletilir ve tarayıcı defterine kaydedilir."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: isSending,
								className: "inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 disabled:opacity-60 rounded-lg transition-colors cursor-pointer",
								children: [isSending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "w-3.5 h-3.5 animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
									className: "w-3.5 h-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSending ? "Gönderiliyor..." : "Hata Bildirimini Gönder" })]
							})]
						})
					]
				})]
			}),
			reports.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
							className: "w-4 h-4 text-[#0F2942] dark:text-sky-300",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-sm font-bold text-[#0F2942] dark:text-sky-200",
							children: [
								"Kaydedilen Hata Bildirimleri (",
								reports.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-slate-500 dark:text-slate-400",
							children: "Tarayıcı belleğinizde saklanan düzeltme kayıtları"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleClearAllReports,
						className: "text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline cursor-pointer",
						children: "Tümünü Temizle"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-slate-200 dark:divide-slate-800",
					children: reports.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1 min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
									children: [
										item.subjectName,
										" · ",
										item.errorType,
										item.questionId ? ` · ${item.questionId}` : "",
										" ·",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular",
											children: new Date(item.createdAtIso).toLocaleDateString("tr-TR")
										})
									]
								}),
								item.questionStemSnippet && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-medium text-slate-800 dark:text-slate-200 break-words",
									children: [
										"“",
										item.questionStemSnippet,
										"”"
									]
								}),
								item.manualReference && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-semibold text-[#0F2942] dark:text-sky-300",
									children: ["Referans: ", item.manualReference]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line break-words",
									children: item.description
								}),
								(item.suggestedOption !== "Belirtmek İstemiyorum" || item.legalReference) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-500 dark:text-slate-400",
									children: [
										item.suggestedOption !== "Belirtmek İstemiyorum" ? `Önerilen Cevap: ${item.suggestedOption}` : "",
										item.suggestedOption !== "Belirtmek İstemiyorum" && item.legalReference ? " · " : "",
										item.legalReference ? `Dayanak: ${item.legalReference}` : ""
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => handleCopyReport(item),
								title: "Bildirim özetini kopyala",
								"aria-label": "Bildirim özetini kopyala",
								className: "p-1.5 text-slate-400 hover:text-[#0F2942] dark:hover:text-sky-300 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer",
								children: copiedId === item.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									className: "w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
									className: "w-3.5 h-3.5",
									"aria-hidden": "true"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => handleDeleteReport(item.id),
								title: "Bildirimi sil",
								"aria-label": "Bildirimi sil",
								className: "p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
									className: "w-3.5 h-3.5",
									"aria-hidden": "true"
								})
							})]
						})]
					}, item.id))
				})]
			})
		]
	});
};
export { ReportQuestionPage };
