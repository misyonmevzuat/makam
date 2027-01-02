import "./rolldown-runtime-C78Zp_UF.js";
import { l as SUBJECT_MAP } from "./index-D7XCV6ip.js";
import { r as require_react, t as require_jsx_runtime } from "./vendor-react-CkmXO987.js";
import { t as createLucideIcon } from "./createLucideIcon-CfNQG4Hp.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleX = createLucideIcon("circle-x", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "m15 9-6 6",
		key: "1uzhvr"
	}],
	["path", {
		d: "m9 9 6 6",
		key: "z0biqf"
	}]
]);
require_react();
var import_jsx_runtime = require_jsx_runtime();
var OPTION_LETTERS = [
	"A",
	"B",
	"C",
	"D",
	"E"
];
var DEFAULT_BASIS_BY_SUBJECT = {
	turkce: "TDK Yazım Kılavuzu ve Anlam Bilgisi Kuralları",
	inkilap: "T.C. İnkılap Tarihi ve Atatürk İlkeleri Müfredatı",
	sosyo_ekonomik: "TÜİK Göstergeleri ve Kalkınma Planları Çerçevesi",
	demokratiklesme: "1982 Anayasası Temel Haklar Rejimi ve AİHS",
	anayasa: "1982 T.C. Anayasası",
	idare: "İdare Hukuku İlkeleri, 657 DMK ve 2577 İYUK",
	idari_yapi: "1 No’lu CBK ve 5442 Sayılı İl İdaresi Kanunu",
	mahalli_idareler: "5393, 5216, 5302 ve 442 Sayılı Mahalli İdare Kanunları",
	ekonomi: "Mikroekonomi, Makroekonomi ve 5018 Sayılı Kanun İlkeleri"
};
function splitIntoClauses(text) {
	return text.replace(/\b(vb|ör|bkz|vd|s\.K|T\.C|m)\./gi, "$1__DOT__").replace(/([A-ZÇĞİÖŞÜ])\./g, "$1__DOT__").split(/(?:;\s+|\.\s+(?=[A-ZÇĞİÖŞÜ0-9(]))/).map((part) => part.replace(/__DOT__/g, ".").trim()).filter(Boolean).map((part) => part.endsWith(".") ? part : `${part}.`);
}
var QuestionExplanationBox = ({ question }) => {
	const subject = SUBJECT_MAP[question.subjectId];
	const basis = question.legalBasis || DEFAULT_BASIS_BY_SUBJECT[question.subjectId];
	const clauses = splitIntoClauses(question.explanation);
	const items = [
		{
			label: "Doğru Seçenek",
			text: `${OPTION_LETTERS[question.correctIndex]}) ${question.options[question.correctIndex]}`
		},
		{
			label: "Mevzuat / Kaynak",
			text: `${basis} (${subject.shortName})`
		},
		...clauses.map((clause, idx) => ({
			label: clauses.length > 1 ? `Gerekçe ${idx + 1}` : "Gerekçe",
			text: clause
		}))
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-white dark:bg-slate-800/90 border border-sky-200 dark:border-slate-700 rounded-lg p-3 space-y-1.5 min-w-0 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-bold text-[#0F2942] dark:text-sky-300",
			children: "Maddesel Açıklama"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-1",
			children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-snug min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-mono-tabular font-semibold text-[#0F2942] dark:text-sky-300 shrink-0",
					children: [idx + 1, "."]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0 flex-1 break-words",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
						className: "font-semibold text-slate-900 dark:text-slate-100",
						children: [item.label, ": "]
					}), item.text]
				})]
			}, idx))
		})]
	});
};
export { CircleX as n, QuestionExplanationBox as t };
