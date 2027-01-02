const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/questions-BJtUkJOC.js","assets/data-q-anayasa2709-PjnkdHpB.js","assets/data-q-anayasaKarma-CD-2NW05.js","assets/data-q-gygk-C2gP7fHn.js","assets/data-q-idare-c-sK-KVnca.js","assets/data-q-idare-a-DtNOW7fs.js","assets/data-q-idare-b-CJ8ycNro.js","assets/data-q-mahalli-b-CzKlGx_R.js","assets/data-q-mahalli-a-CzOn_QER.js","assets/data-q-anayasa10-DmlcqvUg.js","assets/data-q-idariyapi-b-DT0oIXxi.js","assets/data-q-idariyapi-a-B8jvAu8o.js","assets/data-q-demokratiklesme-D4FGcK7i.js","assets/data-q-ekonomi-qx1WgaTl.js","assets/data-q-deneme-2-BqKnJpBL.js","assets/data-q-deneme-1-DcZpS7_6.js","assets/dist-B7u8o1YK.js","assets/rolldown-runtime-C78Zp_UF.js","assets/AnalyticsPage-CrvRnl6V.js","assets/vendor-react-CkmXO987.js","assets/trash-2-zdtfgo5y.js","assets/createLucideIcon-CfNQG4Hp.js","assets/QuestionExplanationBox-DzFUysey.js","assets/ExamWorkspace-BW7Gq7UU.js","assets/arrow-left-DkTSWSvp.js","assets/clock-DuaV4yYm.js","assets/LegislationLibraryPage-zzXOsKYN.js","assets/search-BoqnPyg0.js","assets/data-flashcards-BSeHgRGi.js","assets/ReportQuestionPage-BrUwlG5b.js"])))=>i.map(i=>d[i]);
import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { n as require_client, r as require_react, t as require_jsx_runtime } from "./vendor-react-CkmXO987.js";
import { t as createLucideIcon } from "./createLucideIcon-CfNQG4Hp.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BellOff = createLucideIcon("bell-off", [
	["path", {
		d: "M10.268 21a2 2 0 0 0 3.464 0",
		key: "vwvbt9"
	}],
	["path", {
		d: "M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742",
		key: "178tsu"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}],
	["path", {
		d: "M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05",
		key: "1hqiys"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Bell = createLucideIcon("bell", [["path", {
	d: "M10.268 21a2 2 0 0 0 3.464 0",
	key: "vwvbt9"
}], ["path", {
	d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
	key: "11g9vi"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BookOpen = createLucideIcon("book-open", [["path", {
	d: "M12 7v14",
	key: "1akyts"
}], ["path", {
	d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
	key: "ruj8y"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Building2 = createLucideIcon("building-2", [
	["path", {
		d: "M10 12h4",
		key: "a56b0p"
	}],
	["path", {
		d: "M10 8h4",
		key: "1sr2af"
	}],
	["path", {
		d: "M14 21v-3a2 2 0 0 0-4 0v3",
		key: "1rgiei"
	}],
	["path", {
		d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",
		key: "secmi2"
	}],
	["path", {
		d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",
		key: "16ra0t"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChartColumn = createLucideIcon("chart-column", [
	["path", {
		d: "M3 3v16a2 2 0 0 0 2 2h16",
		key: "c24i48"
	}],
	["path", {
		d: "M18 17V9",
		key: "2bz60n"
	}],
	["path", {
		d: "M13 17V5",
		key: "1frdt8"
	}],
	["path", {
		d: "M8 17v-3",
		key: "17ska0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleCheck = createLucideIcon("circle-check", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Compass = createLucideIcon("compass", [["path", {
	d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
	key: "9ktpf1"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Crown = createLucideIcon("crown", [["path", {
	d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
	key: "1vdc57"
}], ["path", {
	d: "M5 21h14",
	key: "11awu3"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Database = createLucideIcon("database", [
	["ellipse", {
		cx: "12",
		cy: "5",
		rx: "9",
		ry: "3",
		key: "msslwz"
	}],
	["path", {
		d: "M3 5V19A9 3 0 0 0 21 19V5",
		key: "1wlel7"
	}],
	["path", {
		d: "M3 12A9 3 0 0 0 21 12",
		key: "mv7ke4"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ExternalLink = createLucideIcon("external-link", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "M10 14 21 3",
		key: "gplh6r"
	}],
	["path", {
		d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
		key: "a6xqqp"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Flag = createLucideIcon("flag", [["path", {
	d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",
	key: "1jaruq"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Landmark = createLucideIcon("landmark", [
	["path", {
		d: "M10 18v-7",
		key: "wt116b"
	}],
	["path", {
		d: "M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z",
		key: "1m329m"
	}],
	["path", {
		d: "M14 18v-7",
		key: "vav6t3"
	}],
	["path", {
		d: "M18 18v-7",
		key: "aexdmj"
	}],
	["path", {
		d: "M3 22h18",
		key: "8prr45"
	}],
	["path", {
		d: "M6 18v-7",
		key: "1ivflk"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LoaderCircle = createLucideIcon("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Lock = createLucideIcon("lock", [["rect", {
	width: "18",
	height: "11",
	x: "3",
	y: "11",
	rx: "2",
	ry: "2",
	key: "1w4ew1"
}], ["path", {
	d: "M7 11V7a5 5 0 0 1 10 0v4",
	key: "fwvmzm"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MapPin = createLucideIcon("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageSquare = createLucideIcon("message-square", [["path", {
	d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
	key: "18887p"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Moon = createLucideIcon("moon", [["path", {
	d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
	key: "kfwtm"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RotateCcw = createLucideIcon("rotate-ccw", [["path", {
	d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
	key: "1357e3"
}], ["path", {
	d: "M3 3v5h5",
	key: "1xhq8a"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Scale = createLucideIcon("scale", [
	["path", {
		d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",
		key: "7g6ntu"
	}],
	["path", {
		d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",
		key: "ijws7r"
	}],
	["path", {
		d: "M7 21h10",
		key: "1b0cd5"
	}],
	["path", {
		d: "M12 3v18",
		key: "108xh3"
	}],
	["path", {
		d: "M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2",
		key: "3gwbw2"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Send = createLucideIcon("send", [["path", {
	d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
	key: "1ffxy3"
}], ["path", {
	d: "m21.854 2.147-10.94 10.939",
	key: "12cjpa"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldCheck = createLucideIcon("shield-check", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TrendingUp = createLucideIcon("trending-up", [["path", {
	d: "M16 7h6v6",
	key: "box55l"
}], ["path", {
	d: "m22 7-8.5 8.5-5-5L2 17",
	key: "1t1m79"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Users = createLucideIcon("users", [
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["path", {
		d: "M16 3.128a4 4 0 0 1 0 7.744",
		key: "16gr8j"
	}],
	["path", {
		d: "M22 21v-2a4 4 0 0 0-3-3.87",
		key: "kshegd"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var X = createLucideIcon("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]);
// src/utils/resendClient.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_client = require_client();
function getResendApiUrl(path) {
	return path;
}
async function sendViaResend(input) {
	try {
		const res = await fetch(getResendApiUrl("/api/resend/send"), {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(input)
		});
		const data = await res.json().catch(() => null);
		if (!res.ok || !data?.ok) return {
			sent: false,
			configured: data?.configured ?? res.status !== 503,
			error: data?.error || "E-posta gönderimi tamamlanamadı."
		};
		return {
			sent: true,
			emailId: data.id ?? null,
			configured: true
		};
	} catch {
		return {
			sent: false,
			configured: true,
			error: "Sunucu ile bağlantı kurulamadı."
		};
	}
}
// src/components/ContactPage.tsx
var import_jsx_runtime = require_jsx_runtime();
var TOPIC_OPTIONS = [
	"Genel Mesaj",
	"Öneri ve Görüş",
	"Teknik Destek",
	"Abonelik ve Ödeme"
];
var ContactPage = () => {
	const [name, setName] = (0, import_react.useState)("");
	const [replyTo, setReplyTo] = (0, import_react.useState)("");
	const [topic, setTopic] = (0, import_react.useState)(TOPIC_OPTIONS[0]);
	const [message, setMessage] = (0, import_react.useState)("");
	const [isSending, setIsSending] = (0, import_react.useState)(false);
	const [result, setResult] = (0, import_react.useState)(null);
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (isSending || !name.trim() || !message.trim()) return;
		setIsSending(true);
		setResult(null);
		const trimmedName = name.trim();
		const trimmedMessage = message.trim();
		const trimmedReplyTo = replyTo.trim();
		const mailResult = await sendViaResend({
			type: "contact",
			...trimmedReplyTo ? { replyTo: trimmedReplyTo } : {},
			payload: {
				name: trimmedName,
				topic,
				reference: "",
				message: trimmedMessage
			}
		});
		setResult({
			sent: mailResult.sent,
			detail: mailResult.error
		});
		setIsSending(false);
	};
	const handleReset = () => {
		setName("");
		setReplyTo("");
		setTopic(TOPIC_OPTIONS[0]);
		setMessage("");
		setResult(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-12 space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center border-b border-slate-200 dark:border-slate-800 pb-3.5 space-y-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl sm:text-3xl font-bold text-[#0F2942] dark:text-sky-200",
				children: "Bize Ulaşın"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs sm:text-sm text-slate-500 dark:text-slate-400",
				children: "Sorularınız, görüşleriniz veya destek talepleriniz için doğrudan mesaj gönderebilirsiniz"
			})]
		}), result?.sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
						children: "Mesajınız Gönderildi"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-slate-600 dark:text-slate-300",
						children: "İletiniz başarıyla tarafımıza ulaştı. En kısa sürede dönüş yapılacaktır."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: handleReset,
					className: "px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 rounded-lg transition-colors cursor-pointer",
					children: "Yeni Mesaj Gönder"
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleSubmit,
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "contact-name",
							className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
							children: "Ad Soyad"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "contact-name",
							type: "text",
							required: true,
							value: name,
							onChange: (e) => setName(e.target.value),
							placeholder: "Adınız ve soyadınız",
							className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "contact-topic",
							className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
							children: "Konu"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							id: "contact-topic",
							value: topic,
							onChange: (e) => setTopic(e.target.value),
							className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400",
							children: TOPIC_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: opt,
								children: opt
							}, opt))
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "contact-email",
						className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
						children: "E-posta Adresiniz (Yanıt İçin · İsteğe Bağlı)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "contact-email",
						type: "email",
						value: replyTo,
						onChange: (e) => setReplyTo(e.target.value),
						placeholder: "ornek@eposta.com",
						className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "contact-message",
						className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
						children: "Mesajınız"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "contact-message",
						rows: 5,
						required: true,
						value: message,
						onChange: (e) => setMessage(e.target.value),
						placeholder: "Mesajınızı buraya yazın...",
						className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400 resize-y"
					})]
				}),
				result && !result.sent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					"aria-live": "polite",
					className: "rounded-lg border border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200 px-3 py-2 text-xs break-words",
					children: result.detail || "Mesaj gönderilemedi. Lütfen kısa süre sonra tekrar deneyin."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-end pt-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: isSending,
						className: "inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 disabled:opacity-60 rounded-lg transition-colors cursor-pointer",
						children: [isSending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
							className: "w-4 h-4 animate-spin",
							"aria-hidden": "true"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
							className: "w-4 h-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSending ? "Gönderiliyor..." : "Mesaj Gönder" })]
					})
				})
			]
		})]
	});
};
// src/components/Navbar.tsx
var NAV_ITEMS = [
	{
		id: "overview",
		label: "Genel Bakış"
	},
	{
		id: "legislation",
		label: "PDF ve Kartlar"
	},
	{
		id: "analytics",
		label: "Analiz ve Tekrar"
	}
];
var Navbar = ({ activeSection, onNavigate, isDark, onToggleDark, isProActive = false, onOpenProModal, isPushEnabled = false, onTogglePush }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-30 w-full max-w-full overflow-x-clip bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-[max(0.625rem,env(safe-area-inset-top))] flex flex-col gap-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 min-h-[36px] min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onNavigate("overview"),
					className: "inline-flex items-center gap-1.5 sm:gap-2 font-display text-[15px] sm:text-xl font-bold tracking-tight text-[#0F2942] dark:text-sky-200 min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2942] dark:focus-visible:outline-sky-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/assets/logo-emblem.png",
						alt: "Makama Doğru logosu",
						className: "w-7 h-7 sm:w-8 sm:h-8 rounded-full object-contain shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: "Makama Doğru"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 sm:gap-2 shrink-0",
					children: [
						onOpenProModal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenProModal,
							"aria-label": isProActive ? "Pro Aktif" : "Makama Doğru Pro",
							className: `inline-flex items-center justify-center gap-1 h-8 px-2 sm:px-2.5 rounded-lg border text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942] dark:focus-visible:outline-sky-400 ${isProActive ? "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800" : "bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-800/70"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, {
								className: "w-3.5 h-3.5 shrink-0",
								"aria-hidden": "true"
							}), isProActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Pro", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: " Aktif"
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Pro", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "’ya Geç"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onToggleDark,
							"aria-label": "Gece modu",
							"aria-pressed": isDark,
							title: isDark ? "Gündüz Moduna Geç" : "Gece Moduna Geç",
							className: `inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors cursor-pointer shrink-0 ${isDark ? "bg-slate-800 border-slate-700 text-amber-300 hover:bg-slate-700" : "bg-slate-100 border-slate-200 text-[#0F2942] hover:bg-slate-200"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
								className: "w-4 h-4",
								fill: isDark ? "currentColor" : "none",
								"aria-hidden": "true"
							})
						}),
						onTogglePush && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onTogglePush,
							"aria-label": "Bildirimler",
							"aria-pressed": isPushEnabled,
							title: isPushEnabled ? "Bildirimleri Kapat" : "Bildirimleri Aç",
							className: `inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors cursor-pointer shrink-0 ${isPushEnabled ? "bg-sky-50 border-sky-200 text-[#0F2942] hover:bg-sky-100 dark:bg-sky-950/60 dark:border-sky-800 dark:text-sky-300 dark:hover:bg-sky-900/70" : "bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700"}`,
							children: isPushEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
								className: "w-4 h-4",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, {
								className: "w-4 h-4",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigate("contact"),
							"aria-label": "Bize Ulaşın",
							title: "Bize Ulaşın",
							className: `inline-flex items-center justify-center gap-1.5 w-8 h-8 sm:w-auto sm:px-2.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942] dark:focus-visible:outline-sky-400 ${activeSection === "contact" ? "bg-[#0F2942] text-white border-[#0F2942] dark:bg-sky-500 dark:text-slate-950 dark:border-sky-400 shadow-xs" : "bg-slate-50 text-[#0F2942] border-slate-200 hover:bg-slate-100 hover:border-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700 dark:hover:bg-slate-700"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
								className: "w-3.5 h-3.5 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Bize Ulaşın"
							})]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Ana gezinme",
				className: "grid grid-cols-3 sm:flex sm:items-center sm:gap-6 text-[11px] sm:text-sm font-medium text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800/80 sm:border-t-0 min-w-0",
				children: NAV_ITEMS.map((item) => {
					const isActive = activeSection === item.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onNavigate(item.id),
						className: `py-2 sm:py-1.5 px-1 sm:px-0 min-w-0 text-center sm:text-left leading-tight border-b-2 transition-colors whitespace-normal sm:whitespace-nowrap break-words cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F2942] dark:focus-visible:outline-sky-400 ${isActive ? "border-[#0F2942] dark:border-sky-300 text-[#0F2942] dark:text-sky-200 font-semibold" : "border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600"}`,
						children: item.label
					}, item.id);
				})
			})]
		})
	});
};
// src/data/legislationPdfs.ts
var LEGISLATION_PDFS = [
	{
		id: "pdf-2709",
		code: "2709",
		title: "Türkiye Cumhuriyeti Anayasası",
		subjectId: "anayasa",
		path: "/assets/aistudio/1.5.2709_58de994c.pdf",
		sizeLabel: "670 KB",
		kind: "Anayasa / İçtüzük"
	},
	{
		id: "pdf-584",
		code: "584",
		title: "Türkiye Büyük Millet Meclisi İçtüzüğü",
		subjectId: "anayasa",
		path: "/assets/aistudio/17.5.584_a93b9a8b.pdf",
		sizeLabel: "633 KB",
		kind: "Anayasa / İçtüzük"
	},
	{
		id: "pdf-6216",
		code: "6216",
		title: "Anayasa Mahkemesinin Kuruluşu ve Yargılama Usulleri Hakkında Kanun",
		subjectId: "anayasa",
		path: "/assets/aistudio/1.5.6216_aefe4cd3.pdf",
		sizeLabel: "407 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-3376",
		code: "3376",
		title: "Anayasa Değişikliklerinin Halkoyuna Sunulması Hakkında Kanun",
		subjectId: "anayasa",
		path: "/assets/aistudio/1.5.3376_d5f214ec.pdf",
		sizeLabel: "300 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-2820",
		code: "2820",
		title: "Siyasi Partiler Kanunu",
		subjectId: "anayasa",
		path: "/assets/aistudio/1.5.2820_29e3289d.pdf",
		sizeLabel: "430 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-2839",
		code: "2839",
		title: "Milletvekili Seçimi Kanunu",
		subjectId: "anayasa",
		path: "/assets/aistudio/1.5.2839_248cfe27.pdf",
		sizeLabel: "431 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-6271",
		code: "6271",
		title: "Cumhurbaşkanı Seçimi Kanunu",
		subjectId: "anayasa",
		path: "/assets/aistudio/1.5.6271_07ab0163.pdf",
		sizeLabel: "332 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-7062",
		code: "7062",
		title: "Yüksek Seçim Kurulunun Teşkilat ve Görevleri Hakkında Kanun",
		subjectId: "anayasa",
		path: "/assets/aistudio/1.5.7062_562ce577.pdf",
		sizeLabel: "350 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-2935",
		code: "2935",
		title: "Olağanüstü Hal Kanunu",
		subjectId: "anayasa",
		path: "/assets/aistudio/1.5.2935_b61c5684.pdf",
		sizeLabel: "240 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-5901",
		code: "5901",
		title: "Türk Vatandaşlığı Kanunu",
		subjectId: "anayasa",
		path: "/assets/aistudio/1.5.5901_33f28e18.pdf",
		sizeLabel: "622 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-2893",
		code: "2893",
		title: "Türk Bayrağı Kanunu",
		subjectId: "anayasa",
		path: "/assets/aistudio/1.5.2893_9decc606.pdf",
		sizeLabel: "548 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-657",
		code: "657",
		title: "Devlet Memurları Kanunu",
		subjectId: "idare",
		path: "/assets/aistudio/1.5.657_e9c168f3.pdf",
		sizeLabel: "1.6 MB",
		kind: "Kanun"
	},
	{
		id: "pdf-4483",
		code: "4483",
		title: "Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun",
		subjectId: "idare",
		path: "/assets/aistudio/1.5.4483_387a8132.pdf",
		sizeLabel: "218 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-3628",
		code: "3628",
		title: "Mal Bildiriminde Bulunulması, Rüşvet ve Yolsuzluklarla Mücadele Kanunu",
		subjectId: "idare",
		path: "/assets/aistudio/1.5.3628_19560c5c.pdf",
		sizeLabel: "196 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-5176",
		code: "5176",
		title: "Kamu Görevlileri Etik Kurulu Kurulması Hakkında Kanun",
		subjectId: "idare",
		path: "/assets/aistudio/1.5.5176_8b1d7653.pdf",
		sizeLabel: "178 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-4688",
		code: "4688",
		title: "Kamu Görevlileri Sendikaları ve Toplu Sözleşme Kanunu",
		subjectId: "idare",
		path: "/assets/aistudio/1.5.4688_b06a6a46.pdf",
		sizeLabel: "350 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-7315",
		code: "7315",
		title: "Güvenlik Soruşturması ve Arşiv Araştırması Kanunu",
		subjectId: "idare",
		path: "/assets/aistudio/1.5.7315_c3e33ab9.pdf",
		sizeLabel: "210 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-2942",
		code: "2942",
		title: "Kamulaştırma Kanunu",
		subjectId: "idare",
		path: "/assets/aistudio/1.5.2942_f8120a2c.pdf",
		sizeLabel: "362 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-2886",
		code: "2886",
		title: "Devlet İhale Kanunu",
		subjectId: "idare",
		path: "/assets/aistudio/1.5.2886_91a3d401.pdf",
		sizeLabel: "342 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-4734",
		code: "4734",
		title: "Kamu İhale Kanunu",
		subjectId: "idare",
		path: "/assets/aistudio/1.5.4734_9a681bfa.pdf",
		sizeLabel: "663 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-4735",
		code: "4735",
		title: "Kamu İhale Sözleşmeleri Kanunu",
		subjectId: "idare",
		path: "/assets/aistudio/1.5.4735_d870f537.pdf",
		sizeLabel: "347 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-1774",
		code: "1774",
		title: "Kimlik Bildirme Kanunu",
		subjectId: "idare",
		path: "/assets/aistudio/1.5.1774_2fffbb58.pdf",
		sizeLabel: "336 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-2860",
		code: "2860",
		title: "Yardım Toplama Kanunu",
		subjectId: "idare",
		path: "/assets/aistudio/1.5.2860_b235bfc5.pdf",
		sizeLabel: "200 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-5726",
		code: "5726",
		title: "Tanık Koruma Kanunu",
		subjectId: "idare",
		path: "/assets/aistudio/1.5.5726_610ac9b7.pdf",
		sizeLabel: "467 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-5326",
		code: "5326",
		title: "Kabahatler Kanunu",
		subjectId: "idare",
		path: "/assets/aistudio/1.5.5326_483f49d8.pdf",
		sizeLabel: "438 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-5442",
		code: "5442",
		title: "İl İdaresi Kanunu",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/1.3.5442_b827fd9a.pdf",
		sizeLabel: "305 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-2575",
		code: "2575",
		title: "Danıştay Kanunu",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/1.5.2575_eeff1e3b.pdf",
		sizeLabel: "413 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-6085",
		code: "6085",
		title: "Sayıştay Kanunu",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/1.5.6085_7aad1dfe.pdf",
		sizeLabel: "413 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-233",
		code: "233 KHK",
		title: "Kamu İktisadi Teşebbüsleri Hakkında KHK",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/4.5.233_93476059.pdf",
		sizeLabel: "512 KB",
		kind: "KHK"
	},
	{
		id: "pdf-2803",
		code: "2803",
		title: "Jandarma Teşkilat, Görev ve Yetkileri Kanunu",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/1.5.2803_16266afa.pdf",
		sizeLabel: "464 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-2559",
		code: "2559",
		title: "Polis Vazife ve Salâhiyet Kanunu",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/1.3.2559_75629a2c.pdf",
		sizeLabel: "289 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-642",
		code: "642 KHK",
		title: "DAP, DOKAP ve KOP Bölge Kalkınma İdaresi Başkanlıklarının Teşkilat ve Görevleri Hakkında KHK",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/4.5.642_76eba8ab.pdf",
		sizeLabel: "197 KB",
		kind: "KHK"
	},
	{
		id: "pdf-cbk-1",
		code: "1 CBK",
		title: "Cumhurbaşkanlığı Teşkilatı Hakkında Cumhurbaşkanlığı Kararnamesi",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.1.cbk_cd803340.pdf",
		sizeLabel: "2.1 MB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-2",
		code: "2 CBK",
		title: "Genel Kadro ve Usulü Hakkında Cumhurbaşkanlığı Kararnamesi",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.2.cbk_e8a40e05.pdf",
		sizeLabel: "465 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-3",
		code: "3 CBK",
		title: "Üst Kademe Kamu Yöneticileri ile Atama Usullerine Dair CBK",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.3.cbk_6f2447e2.pdf",
		sizeLabel: "318 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-4",
		code: "4 CBK",
		title: "Bakanlıklara Bağlı, İlgili, İlişkili Kurum ve Kuruluşların Teşkilatı CBK",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.4.cbk_72d5b019.pdf",
		sizeLabel: "2.6 MB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-5",
		code: "5 CBK",
		title: "Devlet Denetleme Kurulu Hakkında Cumhurbaşkanlığı Kararnamesi",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.5.cbk_ec0cb2f9.pdf",
		sizeLabel: "305 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-6",
		code: "6 CBK",
		title: "Milli Güvenlik Kurulu Genel Sekreterliği Teşkilat ve Görevleri CBK",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.6.cbk_054ea854.pdf",
		sizeLabel: "357 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-7",
		code: "7 CBK",
		title: "Savunma Sanayii Başkanlığı Hakkında Cumhurbaşkanlığı Kararnamesi",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.7.cbk_da848834.pdf",
		sizeLabel: "498 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-8",
		code: "8 CBK",
		title: "Yüksek Askeri Şura Kuruluş ve Görevleri Hakkında CBK",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.8.cbk_f49b1db2.pdf",
		sizeLabel: "217 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-9",
		code: "9 CBK",
		title: "Milletlerarası Andlaşmaların Onaylanmasına İlişkin Usul ve Esaslar CBK",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.9.cbk_b3a65e13.pdf",
		sizeLabel: "225 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-10",
		code: "10 CBK",
		title: "Resmi Gazete Hakkında Cumhurbaşkanlığı Kararnamesi",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.10.cbk_e5ac8e1c.pdf",
		sizeLabel: "124 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-11",
		code: "11 CBK",
		title: "Devlet Arşivleri Başkanlığı Hakkında Cumhurbaşkanlığı Kararnamesi",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.11.cbk_62bd709e.pdf",
		sizeLabel: "511 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-12",
		code: "12 CBK",
		title: "Milli Saraylar İdaresi Başkanlığı Hakkında Cumhurbaşkanlığı Kararnamesi",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.12.cbk_cedbef2d.pdf",
		sizeLabel: "278 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-13",
		code: "13 CBK",
		title: "Strateji ve Bütçe Başkanlığı Teşkilatı Hakkında CBK",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.13.cbk_63ff2f88.pdf",
		sizeLabel: "356 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-14",
		code: "14 CBK",
		title: "İletişim Başkanlığı Teşkilatı Hakkında Cumhurbaşkanlığı Kararnamesi",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.14.cbk_772bb51e.pdf",
		sizeLabel: "278 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-23",
		code: "23 CBK",
		title: "Türkiye Uzay Ajansı Hakkında Cumhurbaşkanlığı Kararnamesi",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.23.cbk_c598f262.pdf",
		sizeLabel: "249 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-38",
		code: "38 CBK",
		title: "Kapadokya Alan Başkanlığı Hakkında Cumhurbaşkanlığı Kararnamesi",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.38.cbk_4b10f4fe.pdf",
		sizeLabel: "521 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-47",
		code: "47 CBK",
		title: "Sigortacılık ve Özel Emeklilik Düzenleme ve Denetleme Kurumu CBK",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.47.cbk_92c327f5.pdf",
		sizeLabel: "228 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-49",
		code: "49 CBK",
		title: "Coğrafi Bilgi Sistemleri Hakkında Cumhurbaşkanlığı Kararnamesi",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.49.cbk_e67dd2f1.pdf",
		sizeLabel: "319 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-62",
		code: "62 CBK",
		title: "TCMB Banka Meclisi Üyeliği Hakkında Cumhurbaşkanlığı Kararnamesi",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.62.cbk_7d6ac597.pdf",
		sizeLabel: "391 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-cbk-68",
		code: "68 CBK",
		title: "Sanayileşme İcra Komitesi Hakkında Cumhurbaşkanlığı Kararnamesi",
		subjectId: "idari_yapi",
		path: "/assets/aistudio/19.5.68.cbk_a73aa5d4.pdf",
		sizeLabel: "227 KB",
		kind: "Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "pdf-5393",
		code: "5393",
		title: "Belediye Kanunu",
		subjectId: "mahalli_idareler",
		path: "/assets/aistudio/1.5.5393_9c6d91af.pdf",
		sizeLabel: "581 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-5216",
		code: "5216",
		title: "Büyükşehir Belediyesi Kanunu",
		subjectId: "mahalli_idareler",
		path: "/assets/aistudio/1.5.5216_3d54e971.pdf",
		sizeLabel: "511 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-5302",
		code: "5302",
		title: "İl Özel İdaresi Kanunu",
		subjectId: "mahalli_idareler",
		path: "/assets/aistudio/1.5.5302_808c101f.pdf",
		sizeLabel: "384 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-442",
		code: "442",
		title: "Köy Kanunu",
		subjectId: "mahalli_idareler",
		path: "/assets/aistudio/1.3.442_cd829b99.pdf",
		sizeLabel: "346 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-5355",
		code: "5355",
		title: "Mahalli İdare Birlikleri Kanunu",
		subjectId: "mahalli_idareler",
		path: "/assets/aistudio/1.5.5355_62c7c281.pdf",
		sizeLabel: "397 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-2972",
		code: "2972",
		title: "Mahalli İdareler ile Mahalle Muhtarlıkları ve İhtiyar Heyetleri Seçimi Hakkında Kanun",
		subjectId: "mahalli_idareler",
		path: "/assets/aistudio/1.5.2972_6a17a0f6.pdf",
		sizeLabel: "413 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-6360",
		code: "6360",
		title: "On Üç İlde Büyükşehir Belediyesi ve Yirmi Altı İlçe Kurulması Kanunu",
		subjectId: "mahalli_idareler",
		path: "/assets/aistudio/1.5.6360_0c1db96f.pdf",
		sizeLabel: "1.9 MB",
		kind: "Kanun"
	},
	{
		id: "pdf-6306",
		code: "6306",
		title: "Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun",
		subjectId: "mahalli_idareler",
		path: "/assets/aistudio/1.5.6306_820cf058.pdf",
		sizeLabel: "390 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-5779",
		code: "5779",
		title: "İl Özel İdarelerine ve Belediyelere Genel Bütçe Vergi Gelirlerinden Pay Verilmesi Hakkında Kanun",
		subjectId: "mahalli_idareler",
		path: "/assets/aistudio/1.5.5779_ea70a729.pdf",
		sizeLabel: "230 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-3194",
		code: "3194",
		title: "İmar Kanunu",
		subjectId: "mahalli_idareler",
		path: "/assets/aistudio/1.5.3194_b9d434bb.pdf",
		sizeLabel: "821 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-ekonomi-teori",
		code: "TEORİ",
		title: "İktisat Teorisi (Mikroekonomi, Makroekonomi, Para-Banka ve Türkiye Ekonomisi)",
		subjectId: "ekonomi",
		path: "",
		sizeLabel: "53 Test · 1.060 Soru",
		kind: "İktisat Alanı",
		hasPdf: false
	},
	{
		id: "pdf-5018",
		code: "5018",
		title: "Kamu Mali Yönetimi ve Kontrol Kanunu",
		subjectId: "ekonomi",
		path: "/assets/aistudio/1.5.5018_5d684bcc.pdf",
		sizeLabel: "798 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-4046",
		code: "4046",
		title: "Özelleştirme Uygulamaları Hakkında Kanun",
		subjectId: "ekonomi",
		path: "/assets/aistudio/1.5.4046_baebaf6a.pdf",
		sizeLabel: "382 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-4054",
		code: "4054",
		title: "Rekabetin Korunması Hakkında Kanun",
		subjectId: "ekonomi",
		path: "/assets/aistudio/1.5.4054_f1821b32.pdf",
		sizeLabel: "451 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-6701",
		code: "6701",
		title: "Türkiye İnsan Hakları ve Eşitlik Kurumu Kanunu",
		subjectId: "demokratiklesme",
		path: "/assets/aistudio/1.5.6701_1ae3db7f.pdf",
		sizeLabel: "458 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-6328",
		code: "6328",
		title: "Kamu Denetçiliği Kurumu Kanunu",
		subjectId: "demokratiklesme",
		path: "/assets/aistudio/1.5.6328_436d99ab.pdf",
		sizeLabel: "234 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-4982",
		code: "4982",
		title: "Bilgi Edinme Hakkı Kanunu",
		subjectId: "demokratiklesme",
		path: "/assets/aistudio/1.5.4982_f3eff295.pdf",
		sizeLabel: "196 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-3071",
		code: "3071",
		title: "Dilekçe Hakkının Kullanılmasına Dair Kanun",
		subjectId: "demokratiklesme",
		path: "/assets/aistudio/1.5.3071_21442b7b.pdf",
		sizeLabel: "212 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-5253",
		code: "5253",
		title: "Dernekler Kanunu",
		subjectId: "demokratiklesme",
		path: "/assets/aistudio/1.5.5253_92b28351.pdf",
		sizeLabel: "296 KB",
		kind: "Kanun"
	},
	{
		id: "pdf-6698",
		code: "6698",
		title: "Kişisel Verilerin Korunması Kanunu",
		subjectId: "demokratiklesme",
		path: "/assets/aistudio/1.5.6698_1ad27253.pdf",
		sizeLabel: "455 KB",
		kind: "Kanun"
	}
];
function getPdfsBySubject(subjectId) {
	return LEGISLATION_PDFS.filter((item) => item.subjectId === subjectId);
}
// src/data/overviewMeta.ts
var SUBJECT_QUESTION_COUNTS_META = {
	turkce: 1160,
	inkilap: 740,
	sosyo_ekonomik: 824,
	demokratiklesme: 3140,
	anayasa: 4450,
	idare: 6216,
	idari_yapi: 11048,
	mahalli_idareler: 4364,
	ekonomi: 2568
};
var SUBJECT_FLASHCARD_COUNTS_META = {
	turkce: 1160,
	inkilap: 740,
	sosyo_ekonomik: 824,
	demokratiklesme: 3435,
	anayasa: 5065,
	idare: 7056,
	idari_yapi: 12428,
	mahalli_idareler: 5249,
	ekonomi: 2868
};
var DENEME_PACK_META = [
	{
		id: "kaymakamlik-deneme-01",
		title: "Deneme 01",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-02",
		title: "Deneme 02",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-03",
		title: "Deneme 03",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-04",
		title: "Deneme 04",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-05",
		title: "Deneme 05",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-06",
		title: "Deneme 06",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-07",
		title: "Deneme 07",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-08",
		title: "Deneme 08",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-09",
		title: "Deneme 09",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-10",
		title: "Deneme 10",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-11",
		title: "Deneme 11",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-12",
		title: "Deneme 12",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-13",
		title: "Deneme 13",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-14",
		title: "Deneme 14",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-15",
		title: "Deneme 15",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-16",
		title: "Deneme 16",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-17",
		title: "Deneme 17",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-18",
		title: "Deneme 18",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-19",
		title: "Deneme 19",
		questionCount: 120,
		durationMinutes: 150
	},
	{
		id: "kaymakamlik-deneme-20",
		title: "Deneme 20",
		questionCount: 120,
		durationMinutes: 150
	}
];
var FREE_PREVIEW_PACK_IDS = /* @__PURE__ */ new Set([
	"anayasa-karma-01",
	"anayasa-2709-test-01",
	"ilidaresi-5442-test-01",
	"kanun-657-test-01",
	"kanun-1774-test-01",
	"kanun-2860-test-01",
	"kanun-2886-test-01",
	"kanun-2942-test-01",
	"kanun-3628-test-01",
	"kanun-4483-test-01",
	"kanun-4688-test-01",
	"kanun-4734-test-01",
	"kanun-4735-test-01",
	"kanun-5176-test-01",
	"kanun-5326-test-01",
	"kanun-5726-test-01",
	"kanun-7315-test-01",
	"kanun-442-test-01",
	"kanun-2972-test-01",
	"kanun-3194-test-01",
	"kanun-5216-test-01",
	"kanun-5302-test-01",
	"kanun-5355-test-01",
	"kanun-5393-test-01",
	"kanun-5779-test-01",
	"kanun-6306-test-01",
	"kanun-6360-test-01",
	"kanun-584-test-01",
	"kanun-2820-test-01",
	"kanun-2839-test-01",
	"kanun-2893-test-01",
	"kanun-2935-test-01",
	"kanun-3376-test-01",
	"kanun-5901-test-01",
	"kanun-6216-test-01",
	"kanun-6271-test-01",
	"kanun-7062-test-01",
	"cbk-1-test-01",
	"cbk-2-test-01",
	"cbk-3-test-01",
	"cbk-4-test-01",
	"cbk-5-test-01",
	"cbk-6-test-01",
	"cbk-7-test-01",
	"cbk-8-test-01",
	"cbk-9-test-01",
	"cbk-10-test-01",
	"cbk-11-test-01",
	"cbk-12-test-01",
	"cbk-13-test-01",
	"cbk-14-test-01",
	"cbk-23-test-01",
	"cbk-38-test-01",
	"cbk-47-test-01",
	"cbk-49-test-01",
	"cbk-62-test-01",
	"cbk-68-test-01",
	"khk-233-test-01",
	"khk-642-test-01",
	"kanun-2559-test-01",
	"kanun-2575-test-01",
	"kanun-2803-test-01",
	"kanun-6085-test-01",
	"kanun-3071-test-01",
	"kanun-4982-test-01",
	"kanun-5253-test-01",
	"kanun-6328-test-01",
	"kanun-6698-test-01",
	"kanun-6701-test-01",
	"law-4046-test-01",
	"law-4054-test-01",
	"law-5018-test-01",
	"ekonomi-test-01",
	"demokratiklesme-karma-test-01",
	"sosyo-ekonomik-test-01",
	"inkilap-test-01",
	"turkce-test-01",
	"kaymakamlik-deneme-01"
]);
function isFreePreviewPackId(testPackId) {
	return FREE_PREVIEW_PACK_IDS.has(testPackId);
}
// src/data/subjects.ts
var EXAM_TOTALS = {
	GYGK: 38,
	ALAN: 82,
	TOTAL: 120,
	FULL_DURATION_MINUTES: 150,
	GYGK_DURATION_MINUTES: 50,
	ALAN_DURATION_MINUTES: 100
};
var SUBJECTS = [
	{
		id: "turkce",
		name: "Türkçe",
		shortName: "Türkçe",
		category: "GYGK",
		categoryLabel: "Genel Yetenek ve Genel Kültür",
		questionCount: 20,
		weightPercent: 16.7,
		recommendedMinutes: 25,
		description: "Sözcükte ve cümlede anlam, paragraf yorumlama, sözel mantık çıkarımları, ses-yazım-noktalama kuralları ve anlatım bozuklukları.",
		primaryLaws: ["TDK Güncel Yazım Kılavuzu", "ÖSYM Sözel Mantık Metodolojisi"],
		topics: [
			"Sözcükte Anlam ve Deyim/Atasözü Yorumu",
			"Cümlede Anlam İlişkileri (Neden-Sonuç, Amaç, Koşul)",
			"Paragrafta Ana Düşünce, Yardımcı Düşünce ve Yapı",
			"Ses Bilgisi, Yazım Kuralları ve Noktalama İşaretleri",
			"Cümlenin Ögeleri, Fiilimsiler ve Anlatım Bozuklukları"
		],
		lessons: [{
			title: "01. Paragraf Yapısı ve Çıkarım Teknikleri",
			summary: "Kaymakamlık sınavında Türkçe testinin yarısından fazlasını oluşturan paragraf soruları, akademik ve bürokratik metinleri hızlı ve hatasız çözümleme becerisini ölçer.",
			keyPoints: [
				"Önce soru kökünü okuyarak metne hangi odakla bakılacağını belirleyin (olumsuz soru köklerinde anahtar kelimeleri eşleştirin).",
				"Paragrafın giriş cümlesi kendinden önceki yargıya gönderme yapan bağlaçlarla (\"bu yüzden\", \"nitekim\", \"oysa\") başlayamaz.",
				"\"Değinilmemiştir\" sorularında metinde doğrudan yer almayan aşırı genellemeler (\"her zaman\", \"yalnızca\", \"kesinlikle\") çeldirici olarak kullanılır."
			]
		}, {
			title: "02. Yazım Kuralları ve Noktalama İşaretleri",
			summary: "Resmi yazışma ve mevzuat diliyle doğrudan ilişkili olan yazım ve noktalama kuralları, her sınavda belirleyici puan getirir.",
			keyPoints: [
				"Kurum, kuruluş, kurul, birleşim, oturum ve iş yeri adlarına gelen ekler kesme işaretiyle ayrılmaz (ör. İçişleri Bakanlığına, Danıştayın).",
				"Belirli bir tarih bildiren ay ve gün adları büyük harfle başlar; \"kanun\", \"tüzük\", \"yönetmelik\" sözcükleri özel adla kullanıldığında büyük yazılır (ör. İl İdaresi Kanunu).",
				"Noktalı virgül (;), ögeleri arasında virgül bulunan sıralı cümleleri ayırmak veya özneden sonra eş görevli sözcüklerle karışmayı önlemek için kullanılır."
			],
			legislationRef: "TDK İmla Kılavuzu & Resmi Yazışma Kuralları"
		}]
	},
	{
		id: "inkilap",
		name: "Atatürk İlkeleri ve İnkılap Tarihi",
		shortName: "İnkılap Tarihi",
		category: "GYGK",
		categoryLabel: "Genel Yetenek ve Genel Kültür",
		questionCount: 5,
		weightPercent: 4.2,
		recommendedMinutes: 6,
		description: "Milli Mücadele hazırlık dönemi, TBMM açılışı, Kurtuluş Savaşı cepheleri, Lozan Barış Antlaşması, Cumhuriyet inkılapları ve Atatürk dönemi dış politikası.",
		primaryLaws: [
			"Teşkilat-ı Esasiye (1921)",
			"Lozan Barış Antlaşması (1923)",
			"1924 Anayasası"
		],
		topics: [
			"Amasya Genelgesi, Erzurum ve Sivas Kongreleri",
			"I. TBMM Dönemi ve Siyasi Gelişmeler",
			"Lozan Barış Konferansı ve Çözümlenen Konular",
			"Atatürk İlkeleri ve Hukuk/Eğitim/Ekonomi İnkılapları",
			"1923–1938 Dönemi Türk Dış Politikası"
		],
		lessons: [{
			title: "01. Milli Mücadele Kongreleri ve Kurumsallaşma",
			summary: "Milli egemenlik ilkesinin ilk kez ifade edilmesinden Temsil Heyetinin tüm yurdu kapsar hale gelmesine kadar kurucu belgelerin kronolojisi sınavlarda sıklıkla karşılaştırılır.",
			keyPoints: [
				"Amasya Genelgesi (22 Haziran 1919): Kurtuluş Savaşının amacı, gerekçesi ve yöntemi ilk kez açıklandı (\"Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır\").",
				"Erzurum Kongresi: Toplanış bakımından bölgesel, aldığı kararlar bakımından ulusaldır; ilk kez milli sınırlardan ve manda-himayenin reddinden söz edildi.",
				"Sivas Kongresi: Tüm cemiyetler \"Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti\" adı altında birleştirildi, İrade-i Milliye gazetesi çıkarıldı."
			]
		}, {
			title: "02. Cumhuriyet İnkılapları ve Dış Politika",
			summary: "İdari ve hukuki modernleşmenin temel taşları ile Lozan sonrası çözüme kavuşan meseleler (Boğazlar, Hatay, Nüfus Mübadelesi) temel sınav başlıklarıdır.",
			keyPoints: [
				"3 Mart 1924 Kanunları: Halifeliğin kaldırılması, Şer’iye ve Evkaf Vekaletinin kaldırılması, Erkan-ı Harbiye-i Umumiye Vekaletinin kaldırılması ve Tevhid-i Tedrisat Kanunu aynı gün kabul edildi.",
				"1936 Montrö Boğazlar Sözleşmesi ile Boğazlar Komisyonu kaldırılarak Boğazlar üzerindeki tam Türk egemenliği sağlandı.",
				"Hatay, 1939 yılında Hatay Millet Meclisinin kararıyla ana vatana katıldı."
			]
		}]
	},
	{
		id: "sosyo_ekonomik",
		name: "Türkiye’nin Sosyo-Ekonomik Yapısı",
		shortName: "Sosyo-Ekonomik Yapı",
		category: "GYGK",
		categoryLabel: "Genel Yetenek ve Genel Kültür",
		questionCount: 8,
		weightPercent: 6.7,
		recommendedMinutes: 10,
		description: "Türkiye’nin demografik dönüşümü, iç göç ve kentleşme dinamikleri, işgücü ve istihdam göstergeleri, bölgesel kalkınma projeleri ve sektörel yapı.",
		primaryLaws: [
			"TÜİK Demografi & İşgücü Göstergeleri",
			"12. Kalkınma Planı Çerçevesi",
			"Bölgesel Kalkınma İdareleri"
		],
		topics: [
			"Nüfus Artışı, Yaş Yapısı ve Demografik Fırsat Penceresi",
			"İç Göç, Kentleşme ve Büyükşehirleşme Eğilimleri",
			"Bölgesel Kalkınma Projeleri (GAP, DAP, DOKAP, KOP) ve Kalkınma Ajansları",
			"Tarım, Sanayi ve Hizmetler Sektörünün GSYH ve İstihdam Payları",
			"Gelir Dağılımı (Gini Katsayısı) ve Sosyal Politika Göstergeleri"
		],
		lessons: [{
			title: "01. Demografik Yapı, İstihdam ve Kentleşme",
			summary: "Mülki idare amirlerinin görev sahalarındaki toplumsal ve iktisadi dinamikleri kavramasını ölçen bu alan, TÜİK verilerinin yorumlanmasına dayanır.",
			keyPoints: [
				"Türkiye’de ortanca yaşın yükselmesi ve doğurganlık hızının yenilenme düzeyi (2,10) altına inmesi demografik yaşlanma sürecini hızlandırmaktadır.",
				"6360 sayılı Kanun sonrası il ve ilçe merkezlerinde yaşayan nüfus oranı %93’ün üzerine çıkmış; kırsal nüfus tanımı idari statü değişimiyle daralmıştır.",
				"İşgücüne katılma oranı, işsizlik oranı (işsizlerin işgücüne oranı) ve genç işsizlik ayrı ayrı izlenen temel işgücü göstergeleridir."
			]
		}, {
			title: "02. Bölgesel Kalkınma Politikaları ve İdareleri",
			summary: "Bölgeler arası gelişmişlik farklarını azaltmak amacıyla kurulan Bölge Kalkınma İdareleri ve 26 Düzey-2 Kalkınma Ajansı sınavın çekirdek konularındandır.",
			keyPoints: [
				"GAP (Güneydoğu Anadolu Projesi): En eski ve en kapsamlı çok sektörlü entegre bölgesel kalkınma projesidir (9 il).",
				"Diğer Bölge Kalkınma İdareleri: KOP (Konya Ovası Projesi), DAP (Doğu Anadolu Projesi) ve DOKAP (Doğu Karadeniz Projesi).",
				"5449 sayılı Kanun uyarınca kurulan Kalkınma Ajansları, Düzey-2 bölgelerinde kamu-özel-STK iş birliğini koordine eder; illerde koordinasyonu Vali üstlenir."
			],
			legislationRef: "5449 Sayılı Kalkınma Ajansları ve İlgili KHK/CBK Düzenlemeleri"
		}]
	},
	{
		id: "demokratiklesme",
		name: "İnsan Hakları",
		shortName: "İnsan Hakları",
		category: "GYGK",
		categoryLabel: "Genel Yetenek ve Genel Kültür",
		questionCount: 5,
		weightPercent: 4.2,
		recommendedMinutes: 6,
		description: "İnsan haklarının tarihsel gelişimi, 1982 Anayasası temel haklar rejimi, Anayasa Mahkemesi ve AİHM bireysel başvurusu, 6701 TİHEK, 6328 KDK, 4982 Bilgi Edinme, 3071 Dilekçe, 5253 Dernekler ve 6698 KVKK.",
		primaryLaws: [
			"6701 Sayılı TİHEK",
			"6328 Sayılı KDK",
			"4982 Sayılı Bilgi Edinme",
			"3071 Sayılı Dilekçe",
			"5253 Sayılı Dernekler",
			"6698 Sayılı KVKK"
		],
		topics: [
			"İnsan Haklarının Kuşakları ve Temel İlkeler",
			"1982 Anayasasında Temel Hakların Sınırlandırılması (m.13) ve Durdurulması (m.15)",
			"Anayasa Mahkemesine ve AİHM’e Bireysel Başvuru Şartları",
			"Kamu Denetçiliği Kurumu (Ombudsmanlık) ve TİHEK",
			"Bilgi Edinme Hakkı (4982) ve Kişisel Verilerin Korunması (6698)"
		],
		lessons: [{
			title: "01. Temel Hakların Sınırlandırılması ve Ulusal Koruma Mekanizmaları",
			summary: "Mülki idarenin kolluk ve idari işlem yetkisi ile bireysel hak ve özgürlükler arasındaki dengeyi kuran anayasal ve kurumsal mekanizmalar incelenir.",
			keyPoints: [
				"Anayasa m.13: Temel hak ve hürriyetler, özlerine dokunulmaksızın yalnızca Anayasanın ilgili maddelerinde belirtilen sebeplere bağlı olarak ve ancak kanunla sınırlanabilir (ölçülülük, demokratik toplum düzeninin gerekleri, laik Cumhuriyet).",
				"2010 Anayasa değişikliği ile Anayasa Mahkemesine bireysel başvuru hakkı ve TBMM Başkanlığına bağlı Kamu Denetçiliği Kurumu (KDK) ihdas edilmiştir.",
				"6701 sayılı Kanunla kurulan Türkiye İnsan Hakları ve Eşitlik Kurumu (TİHEK), ayrımcılık yasağı ihlallerini inceler ve ulusal önleme mekanizması görevini yürütür."
			],
			legislationRef: "1982 Anayasası m.13, m.15, m.74, m.148 · 6328 & 6701 Sayılı Kanunlar"
		}]
	},
	{
		id: "anayasa",
		name: "Anayasa Hukuku",
		shortName: "Anayasa Hukuku",
		category: "ALAN",
		categoryLabel: "Alan Bilgisi Testi",
		questionCount: 20,
		weightPercent: 16.7,
		recommendedMinutes: 25,
		description: "Anayasa teorisi, Türk anayasacılık tarihi, 1982 Anayasası’nın temel ilkeleri, Yasama (TBMM), Yürütme (Cumhurbaşkanlığı Hükümet Sistemi), Yargı ve Anayasa Yargısı.",
		primaryLaws: [
			"1982 T.C. Anayasası (2017 Değişiklikleri Dahil)",
			"6216 Sayılı AYM Kuruluş Kanunu",
			"TBMM İçtüzüğü"
		],
		topics: [
			"Devlet Şekilleri, Hükümet Sistemleri ve Normlar Hiyerarşisi",
			"1982 Anayasasının Başlangıç ve Değiştirilemez İlkeleri (m.1–4)",
			"Yasama: TBMM Seçimleri, Milletvekilliğinin Düşmesi ve Yasama Dokunulmazlığı",
			"Kanun Yapım Süreci ve Anayasa Değişikliği Usulü (m.175)",
			"Yürütme: Cumhurbaşkanının Görevleri, Cumhurbaşkanlığı Kararnameleri ve OHAL",
			"Yargı: Anayasa Mahkemesi (Soyut/Somut Norm Denetimi), HSK ve Yüksek Mahkemeler"
		],
		lessons: [{
			title: "01. Yasama Yetkisi ve Parlamento Hukuku",
			summary: "600 milletvekilinden oluşan TBMM’nin çalışma usulleri, toplantı ve karar yeter sayıları ile milletvekilliğinin düşme halleri sınavın en sık sorulan alanıdır.",
			keyPoints: [
				"Genel toplantı yeter sayısı üye tamsayısının 1/3’ü (200 milletvekili), karar yeter sayısı katılanların salt çoğunluğudur; ancak hiçbir halde üye tamsayısının 1/4’ünün 1 fazlasından (151) az olamaz.",
				"Anayasa değişikliği teklifi en az 200 milletvekilince (1/3) verilir; kabul için en az 360 (3/5) oy gerekir. 360–399 arası zorunlu referandum, 400 ve üzeri ihtiyari referandumdur.",
				"Devamsızlık nedeniyle milletvekilliğinin düşmesi için bir yasama yılı içinde özürsüz 5 birleşim günü devamsızlık ve üye tamsayısının salt çoğunluğu (301) ile karar gerekir."
			],
			legislationRef: "1982 Anayasası m.75–96, m.175"
		}, {
			title: "02. Yürütme, Cumhurbaşkanlığı Kararnameleri ve Anayasa Yargısı",
			summary: "2017 değişiklikleri sonrasında Cumhurbaşkanlığı Kararnamelerinin (CBK) konu sınırı, kanunlarla ilişkisi ve Anayasa Mahkemesi denetim usulleri kritik önem taşır.",
			keyPoints: [
				"Olağan CBK: Yalnızca yürütme yetkisine ilişkin konularda çıkarılabilir; kişi hakları ile siyasi haklar CBK ile düzenlenemez (sosyal ve ekonomik haklar düzenlenebilir).",
				"Kanunlarda açıkça düzenlenen konularda CBK çıkarılamaz; CBK ile kanunlarda farklı hükümler bulunması halinde kanun hükümleri uygulanır.",
				"Anayasa Mahkemesi 15 üyeden oluşur (12’sini Cumhurbaşkanı, 3’ünü TBMM seçer). İptal davası (soyut norm denetimi) kanunların yayımından itibaren 60 gün içinde (şekil bakımından 10 gün) açılabilir."
			],
			legislationRef: "1982 Anayasası m.104, m.119, m.146–153"
		}]
	},
	{
		id: "idare",
		name: "İdare Hukuku",
		shortName: "İdare Hukuku",
		category: "ALAN",
		categoryLabel: "Alan Bilgisi Testi",
		questionCount: 22,
		weightPercent: 18.3,
		recommendedMinutes: 27,
		description: "İdare hukukunun kaynakları, idari işlemlerin unsurları ve sakatlık halleri, idari sözleşmeler, kamu hizmeti, kolluk, kamu malları, kamulaştırma, 657 DMK ve 2577 İYUK.",
		primaryLaws: [
			"2577 Sayılı İYUK",
			"657 Sayılı Devlet Memurları Kanunu",
			"2942 Sayılı Kamulaştırma Kanunu",
			"2886 & 4734 Kamu İhale"
		],
		topics: [
			"İdari İşlemin Unsurları (Yetki, Şekil, Sebep, Konu, Amaç) ve Geri Alma/Kaldırma",
			"İdari Sözleşmeler ve İmtiyaz/Yap-İşlet-Devret Modelleri",
			"Kamu Hizmeti İlkeleri ve İdarenin Kolluk Yetkisi",
			"İdarenin Mali Sorumluluğu (Hizmet Kusuru ve Kusursuz Sorumluluk)",
			"657 Sayılı Devlet Memurları Kanunu (Disiplin Cezaları, İzinler, Statü)",
			"2577 Sayılı İYUK: İptal ve Tam Yargı Davaları, Süreler ve Yürütmenin Durdurulması"
		],
		lessons: [{
			title: "01. İdari İşlemler, Yetki Kuralları ve İdarenin Sorumluluğu",
			summary: "Alan Bilgisi testinin en yüksek soru payına sahip olan İdare Hukuku (22 soru), özellikle yetki devri-imza devri ayrımı ve idari işlemlerin hukuki rejimine odaklanır.",
			keyPoints: [
				"Yetki devri kural olarak kanunla izin verilmedikçe yapılamaz ve devredenin sorumluluğunu kaldırır (ancak denetim sorumluluğu kalır); imza devrinde ise karar yine yetkili makam adına imzalanır ve sorumluluk devredende kalır.",
				"Açık ve ağır yetki gasbı (ör. özel kişinin idare adına işlem yapması) ile konu unsurundaki imkansızlık yokluk yaptırımına tabidir.",
				"İdarenin kusursuz sorumluluğu iki ana ilkeye dayanır: Tehlike (risk) ilkesi ve Kamu külfetleri karşısında eşitlik (fedakarlığın denkleştirilmesi) ilkesi."
			]
		}, {
			title: "02. 657 Sayılı DMK ve 2577 Sayılı İYUK Süreleri",
			summary: "Memur disiplin hukukunda itiraz/dava süreleri ile idari yargıda güncel başvuru ve zımni ret süreleri Kaymakamlık sınavının vazgeçilmez sorularıdır.",
			keyPoints: [
				"657 m.135 uyarınca uyarma, kınama, aylıktan kesme ve kademe ilerlemesinin durdurulması cezalarına karşı tebliğden itibaren 7 gün içinde itiraz edilebilir.",
				"2577 İYUK m.7 uyarınca genel dava açma süresi Danıştay ve İdare Mahkemelerinde 60 gün, Vergi Mahkemelerinde 30 gündür.",
				"7331 sayılı Kanunla güncellenen İYUK m.10 ve m.11 uyarınca idarenin susması halinde zımni ret süresi 30 gündür."
			],
			legislationRef: "657 Sayılı Kanun m.125–135 · 2577 Sayılı İYUK m.7, m.10, m.11, m.13, m.27"
		}]
	},
	{
		id: "idari_yapi",
		name: "Türkiye’nin İdari Yapısı",
		shortName: "Türkiye’nin İdari Yapısı",
		category: "ALAN",
		categoryLabel: "Alan Bilgisi Testi",
		questionCount: 16,
		weightPercent: 13.3,
		recommendedMinutes: 20,
		description: "Merkezden yönetim (Cumhurbaşkanlığı, Bakanlıklar, Yardımcı Kuruluşlar), taşra teşkilatı (İl, İlçe, Vali ve Kaymakamın yetkileri), YİKOB ve hizmet yerinden yönetim kuruluşları.",
		primaryLaws: [
			"1 No’lu Cumhurbaşkanlığı Kararnamesi",
			"5442 Sayılı İl İdaresi Kanunu",
			"Anayasa m.123–137"
		],
		topics: [
			"Merkezi İdare: Cumhurbaşkanlığı Teşkilatı, Ofisler, Kurullar ve Bakanlıklar",
			"Yardımcı Kuruluşlar: Danıştay, Sayıştay, MGK, Ekonomik ve Sosyal Konsey",
			"5442 Sayılı İl İdaresi Kanunu: İl ve İlçe Kurulması, Sınır Değişiklikleri",
			"Vali ve Kaymakamın Hukuki Statüsü, Görev ve Yetki Farkları",
			"İl ve İlçe İdare Kurulları ile Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB)",
			"Hizmet Yerinden Yönetim Kuruluşları, Düzenleyici Kurumlar ve Meslek Kuruluşları"
		],
		lessons: [{
			title: "01. 5442 Sayılı Kanun: Vali ve Kaymakamın Yetki Karşılaştırması",
			summary: "Kaymakamlık mesleğinin doğrudan görev alanını düzenleyen 5442 sayılı İl İdaresi Kanunu, Vali ve Kaymakam arasındaki statü ve yetki farklarını kesin çizgilerle ayırır.",
			keyPoints: [
				"Vali ilde hem Devletin hem Cumhurbaşkanının temsilcisi ve idari yürütme vasıtasıdır; Kaymakam ise ilçede yalnızca Cumhurbaşkanının idari yürütme vasıtasıdır.",
				"Vali genel emir çıkarabilir; Kaymakam genel emir çıkaramaz. Vali yabancı konsolosluklarla doğrudan yazışabilir; Kaymakam doğrudan yazışamaz.",
				"Vali istisnai memurdur; Kaymakam ise güvenceli meslek memurudur. İl ve ilçe kurulması, kaldırılması, ad ve merkezlerinin değiştirilmesi kanunla yapılır."
			],
			legislationRef: "5442 Sayılı İl İdaresi Kanunu m.1–42"
		}, {
			title: "02. Merkezi İdare Yardımcı Kuruluşları ve YİKOB",
			summary: "Cumhurbaşkanlığı teşkilatı, Bakanlıkların bağlı/ilgili/ilişkili kuruluşları ve büyükşehirlerde İl Özel İdaresinin yerine kurulan YİKOB yapısı incelenir.",
			keyPoints: [
				"Büyükşehir belediyesi bulunan 30 ilde İl Özel İdaresi kaldırılmış; yerine Valiliğe bağlı, kamu tüzel kişiliğini haiz Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB) kurulmuştur.",
				"Düzenleyici ve Denetleyici Kurumlar (RTÜK, BDDK, SPK, EPDK, Rekabet Kurumu, KİK, BTK, KVKK) idari ve mali özerkliğe sahip kamu tüzel kişileridir.",
				"Kamu kurumu niteliğindeki meslek kuruluşları (Barolar, TOBB, TTB, TMMOB) kanunla kurulur ve organları kendi üyeleri tarafından yargı gözetiminde gizli oyla seçilir."
			],
			legislationRef: "1 No’lu CBK · 3152 Sayılı İçişleri Bakanlığı Düzenlemeleri · Anayasa m.135"
		}]
	},
	{
		id: "mahalli_idareler",
		name: "Türkiye’de Mahalli İdareler",
		shortName: "Mahalli İdareler",
		category: "ALAN",
		categoryLabel: "Alan Bilgisi Testi",
		questionCount: 13,
		weightPercent: 10.8,
		recommendedMinutes: 16,
		description: "Anayasal yerel yönetim ilkeleri ve idari vesayet, İl Özel İdaresi (5302), Belediye (5393), Büyükşehir Belediyesi (5216 & 6360), Köy İdaresi (442) ve Mahalli İdare Birlikleri (5355).",
		primaryLaws: [
			"5393 Sayılı Belediye Kanunu",
			"5216 Sayılı Büyükşehir B. Kanunu",
			"5302 Sayılı İl Özel İdaresi Kanunu",
			"442 Sayılı Köy Kanunu",
			"5355 Sayılı Kanun"
		],
		topics: [
			"Anayasa m.127: Mahalli İdarelerin Kuruluşu ve İdari Vesayet Denetimi",
			"5393 Sayılı Belediye Kanunu: Kuruluş, Meclis, Encümen ve Belediye Başkanı",
			"5216 ve 6360 Sayılı Kanunlar: Büyükşehir Modeli, Bütünşehir ve Mahalle Statüsü",
			"5302 Sayılı İl Özel İdaresi Kanunu: Organlar, Valinin Rolü ve Yetkiler",
			"442 Sayılı Köy Kanunu: Köy Derneği, Muhtar, İhtiyar Meclisi, İmece ve Salma",
			"5355 Sayılı Mahalli İdare Birlikleri (KHGB / Köylere Hizmet Götürme Birlikleri)"
		],
		lessons: [{
			title: "01. Belediye ve Büyükşehir Belediyesi Mevzuatı",
			summary: "Belediye kuruluş nüfus kriterleri, meclis kararlarının kesinleşme süreci ve büyükşehir belediyelerinin ilçe belediyeleri üzerindeki koordinasyon ve vesayet yetkileri temel sınav konusudur.",
			keyPoints: [
				"5393 m.4: Nüfusu 5.000 ve üzerinde olan yerleşim birimlerinde belediye kurulabilir; il ve ilçe merkezlerinde nüfus şartı aranmaksızın belediye kurulur.",
				"5216 m.4: Toplam nüfusu 750.000’den fazla olan illerin il belediyeleri kanunla büyükşehir belediyesine dönüştürülebilir; sınırları il mülki sınırıdır.",
				"Belediye meclisi kararları kesinleştikten itibaren en geç 7 gün içinde mülki idare amirine gönderilir; mülki idare amirine gönderilmeyen kararlar yürürlüğe girmez."
			],
			legislationRef: "5393 Sayılı Kanun m.4, m.23 · 5216 Sayılı Kanun m.4–9"
		}, {
			title: "02. İl Özel İdaresi, Köy İdaresi ve Köylere Hizmet Götürme Birlikleri",
			summary: "Kaymakamların doğrudan başkanlık ettiği Köylere Hizmet Götürme Birlikleri (KHGB) ile 442 sayılı Köy Kanunu sınavda düzenli olarak sorulmaktadır.",
			keyPoints: [
				"442 sayılı Köy Kanununa göre köyün üç organı vardır: Köy Derneği (bütün seçmenler), Köy Muhtarı ve İhtiyar Meclisi (köy imamı ve öğretmeni tabii üyedir).",
				"5355 sayılı Kanun m.18 uyarınca Köylere Hizmet Götürme Birliğinin başkanı ilçede Kaymakam, merkez ilçede Vali veya görevlendireceği Vali Yardımcısıdır.",
				"5302 sayılı İl Özel İdaresi Kanununa göre İl Genel Meclisi kendi üyeleri arasından başkanını seçer; Vali artık İl Genel Meclisinin başkanı değildir, ancak İl Encümeninin başkanıdır."
			],
			legislationRef: "442 Sayılı Kanun · 5302 Sayılı Kanun · 5355 Sayılı Kanun m.18"
		}]
	},
	{
		id: "ekonomi",
		name: "Ekonomi",
		shortName: "Ekonomi",
		category: "ALAN",
		categoryLabel: "Alan Bilgisi Testi",
		questionCount: 11,
		weightPercent: 9.2,
		recommendedMinutes: 15,
		description: "Mikroekonomi (tüketici/üretici dengesi, esneklik, piyasa yapıları), Makroekonomi (milli gelir, IS-LM, para-maliye politikası, enflasyon, ödemeler bilançosu) ve Kamu Maliyesi.",
		primaryLaws: [
			"TCMB Kanunu",
			"5018 Sayılı Kamu Mali Yönetimi Kanunu",
			"4054 Sayılı Rekabet Kanunu",
			"4046 Sayılı Özelleştirme Kanunu"
		],
		topics: [
			"Talep ve Arz Esneklikleri, Tüketici Dengesi ve Kayıtsızlık Eğrileri",
			"Tam Rekabet, Monopol, Oligopol ve Monopolcü Rekabet Piyasaları",
			"Milli Gelir Hesapları (GSYH, GSMH), IS-LM Modeli ve Çarpan Mekanizması",
			"TCMB Para Politikası Araçları, Enflasyon Türleri ve Phillips Eğrisi",
			"Ödemeler Bilançosu, Döviz Kuru Rejimleri ve Mundell-Fleming Modeli",
			"5018 Sayılı Kanun Bütçe İlkeleri, Sayıştay Denetimi, 4054 Rekabet ve 4046 Özelleştirme"
		],
		lessons: [
			{
				title: "01. Mikroekonomi: Esneklikler ve Piyasa Yapıları",
				summary: "Talep ve arz esneklikleri, tüketici dengesi, kayıtsızlık eğrileri ile tam rekabet, monopol ve oligopol piyasalarının uzun dönem denge koşulları akademik düzeyde incelenir.",
				keyPoints: [
					"Tam rekabet piyasasında uzun dönemde firmalar sıfır ekonomik kâr (normal kâr) elde eder ve P = MC = min ATC eşitliği sağlanır.",
					"Monopolcü firmanın marjinal hasılatı fiyattan küçüktür (MR < P); kâr maksimizasyonu MR = MC koşuluyla sağlanır.",
					"Cournot ve Bertrand oligopol modelleri ile dışsallıklar, Pigovian vergileri ve kamusal mallarda Samuelson koşulu (Sum MUi = MC) sınavın odağındadır."
				],
				legislationRef: "4054 Sayılı Rekabetin Korunması Kanunu"
			},
			{
				title: "02. Makroekonomi: Milli Gelir, IS-LM ve Para-Maliye Politikaları",
				summary: "GSYH hesaplama yöntemleri (harcama, üretim, gelir), deflatör, IS-LM modeli ve genişletici/daraltıcı para-maliye politikalarının dışlama etkisi incelenir.",
				keyPoints: [
					"Harcama yöntemine göre GSYH = C + I + G + (X - M); harcama çarpanı k = 1 / (1 - MPC) olarak hesaplanır.",
					"Likidite tuzağında (LM eğrisinin yatay olduğu bölge) para politikası etkisiz kalırken, maliye politikası tam etkindir (dışlama etkisi sıfırdır).",
					"Mundell-Fleming modelinde imkânsız üçlü (serbest sermaye, sabit kur, bağımsız para politikası) ve Marshall-Lerner koşulu temel makro analizdir."
				],
				legislationRef: "TCMB Kanunu & 1982 Anayasası m.161"
			},
			{
				title: "03. Para, Bankacılık, Enflasyon ve Dış Ticaret",
				summary: "Para arzı tanımları (M1, M2, M3), para çarpanı, Fisher miktar teorisi, Phillips eğrisi, stagflasyon ve ödemeler bilançosu dengeleri ele alınır.",
				keyPoints: [
					"M1 (dolaşımdaki para + vadesiz mevduat) ve M2 (M1 + vadeli mevduatlar) para arzı tanımlarıdır; nakit oranı ve zorunlu karşılık artarsa para çarpanı küçülür.",
					"Kısa dönem Phillips eğrisi enflasyon ile işsizlik arasında ters yönlü ilişki kurarken; uzun dönemde dikey doğrudur (Doğal işsizlik / NAIRU).",
					"Ödemeler bilançosu cari işlemler hesabı ile sermaye ve finans hesabından oluşur; devalüasyonun etkisi Marshall-Lerner ve J-eğrisi ile açıklanır."
				],
				legislationRef: "TCMB Para Politikası Düzenlemeleri"
			},
			{
				title: "04. Kamu Maliyesi: 5018 Sayılı Kanun, Bütçe ve Özelleştirme",
				summary: "5018 sayılı Kamu Mali Yönetimi ve Kontrol Kanunu, bütçe ilkeleri, Sayıştay dış denetimi, 4054 sayılı Rekabet Kanunu ve 4046 sayılı Özelleştirme Kanunu incelenir.",
				keyPoints: [
					"5018 sayılı Kanun uyarınca bütçe teklifi mali yılbaşından en az 75 gün önce Cumhurbaşkanı tarafından TBMM’ye sunulur; kesin hesap ise izleyen yılın Haziran sonuna verilir.",
					"Bütçe ilkeleri arasında birlik, genellik, denklik, yıllık ve açıklık ilkeleri yer alır; harcama yetkilisi ile muhasebe yetkilisi görevleri aynı kişide birleşemez.",
					"Sayıştay TBMM adına kamu idarelerini denetler; 4046 sayılı Kanun özelleştirme usullerini (blok satış, halka arz, İHD) düzenler."
				],
				legislationRef: "5018, 4046 ve 4054 Sayılı Kanunlar"
			}
		]
	}
];
var SUBJECT_MAP = SUBJECTS.reduce((acc, subject) => {
	acc[subject.id] = subject;
	return acc;
}, {});
// src/utils/examScoring.ts
var STORAGE_RESULTS_KEY = "mulkiye_akademi_results_v1";
function calculateNet(correct, wrong) {
	const raw = correct - wrong / 4;
	return Math.round(raw * 100) / 100;
}
function evaluateExamSession(params) {
	const { mode, title, questions, answers, flaggedIds, durationSeconds } = params;
	const subjectBuckets = /* @__PURE__ */ new Map();
	let correctCount = 0;
	let wrongCount = 0;
	let blankCount = 0;
	let gygkCorrect = 0;
	let gygkWrong = 0;
	let alanCorrect = 0;
	let alanWrong = 0;
	for (const q of questions) {
		const bucket = subjectBuckets.get(q.subjectId) ?? {
			total: 0,
			correct: 0,
			wrong: 0,
			blank: 0
		};
		bucket.total += 1;
		const chosen = answers[q.id];
		if (chosen === void 0) {
			blankCount += 1;
			bucket.blank += 1;
		} else if (chosen === q.correctIndex) {
			correctCount += 1;
			bucket.correct += 1;
			if (q.category === "GYGK") gygkCorrect += 1;
			else alanCorrect += 1;
		} else {
			wrongCount += 1;
			bucket.wrong += 1;
			if (q.category === "GYGK") gygkWrong += 1;
			else alanWrong += 1;
		}
		subjectBuckets.set(q.subjectId, bucket);
	}
	const subjectBreakdown = SUBJECTS.filter((s) => subjectBuckets.has(s.id)).map((spec) => {
		const b = subjectBuckets.get(spec.id);
		return {
			subjectId: spec.id,
			subjectName: spec.name,
			category: spec.category,
			total: b.total,
			correct: b.correct,
			wrong: b.wrong,
			blank: b.blank,
			net: calculateNet(b.correct, b.wrong)
		};
	});
	const netScore = calculateNet(correctCount, wrongCount);
	const gygkNet = calculateNet(gygkCorrect, gygkWrong);
	const alanNet = calculateNet(alanCorrect, alanWrong);
	const maxScore = Math.max(1, questions.length);
	const estimatedScore = Math.max(0, Math.min(100, Math.round(netScore / maxScore * 1e3) / 10));
	return {
		id: `exam-${Date.now()}`,
		dateIso: (/* @__PURE__ */ new Date()).toISOString(),
		mode,
		title,
		durationSeconds,
		totalQuestions: questions.length,
		correctCount,
		wrongCount,
		blankCount,
		netScore,
		gygkNet,
		alanNet,
		estimatedScore,
		subjectBreakdown,
		answers,
		flaggedIds
	};
}
function loadSavedResults() {
	try {
		const raw = localStorage.getItem(STORAGE_RESULTS_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveExamResult(result) {
	const next = [result, ...loadSavedResults()].slice(0, 30);
	try {
		localStorage.setItem(STORAGE_RESULTS_KEY, JSON.stringify(next));
	} catch {}
	return next;
}
function clearAllResults() {
	try {
		localStorage.removeItem(STORAGE_RESULTS_KEY);
	} catch {}
}
function collectWrongQuestionIds(results, correctIndexById) {
	const latestAnswers = /* @__PURE__ */ new Map();
	for (let i = results.length - 1; i >= 0; i--) {
		const res = results[i];
		Object.entries(res.answers).forEach(([qId, ans]) => {
			latestAnswers.set(qId, ans);
		});
	}
	return Array.from(latestAnswers.entries()).filter(([qId, ans]) => {
		const correctIdx = correctIndexById[qId];
		return correctIdx !== void 0 && ans !== correctIdx;
	}).map(([qId]) => qId);
}
function formatDurationClock(totalSeconds) {
	const safe = Math.max(0, Math.floor(totalSeconds));
	const hours = Math.floor(safe / 3600);
	const mins = Math.floor(safe % 3600 / 60);
	const secs = safe % 60;
	if (hours > 0) return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
function formatTurkishDate(iso) {
	try {
		return new Intl.DateTimeFormat("tr-TR", {
			day: "2-digit",
			month: "short",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit"
		}).format(new Date(iso));
	} catch {
		return iso;
	}
}
// \0vite/preload-helper.js
var scriptRel = "modulepreload";
var assetsURL = function(dep) {
	return "/" + dep;
};
var seen = {};
var failedCssLinks = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		delete seen[href];
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				const preloadedHrefSet = isCss ? preloadedHrefs.styles : preloadedHrefs.all;
				const failedCssLink = isCss ? failedCssLinks[dep.href] : void 0;
				if (!failedCssLink && preloadedHrefSet.has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				if (failedCssLink) delete failedCssLinks[dep.href];
				if (failedCssLink?.isConnected) failedCssLink.replaceWith(link);
				else document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					const handleSettle = (e) => {
						link.removeEventListener("load", handleSettle);
						link.removeEventListener("error", handleSettle);
						if (e.type === "error") {
							failedCssLinks[dep.href] = link;
							rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`));
						} else res(e);
					};
					link.addEventListener("load", handleSettle);
					link.addEventListener("error", handleSettle);
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
// src/components/OverviewPage.tsx
var SUBJECT_ICONS = {
	turkce: BookOpen,
	inkilap: Landmark,
	sosyo_ekonomik: Users,
	demokratiklesme: ShieldCheck,
	anayasa: Scale,
	idare: Compass,
	idari_yapi: Building2,
	mahalli_idareler: MapPin,
	ekonomi: TrendingUp
};
var SUBJECT_THEMES = {
	anayasa: {
		card: "bg-indigo-50/55 border-indigo-200/75 hover:bg-indigo-50/90 hover:border-indigo-300/80 dark:bg-indigo-950/25 dark:border-indigo-900/55 dark:hover:bg-indigo-950/40 dark:hover:border-indigo-800/70",
		divider: "border-indigo-200/50 dark:border-indigo-900/45",
		icon: "text-indigo-600/85 dark:text-indigo-300/90",
		accent: "text-indigo-800/85 dark:text-indigo-300",
		link: "text-indigo-700/90 hover:text-indigo-900 dark:text-indigo-300 dark:hover:text-indigo-200"
	},
	idare: {
		card: "bg-blue-50/55 border-blue-200/75 hover:bg-blue-50/90 hover:border-blue-300/80 dark:bg-blue-950/25 dark:border-blue-900/55 dark:hover:bg-blue-950/40 dark:hover:border-blue-800/70",
		divider: "border-blue-200/50 dark:border-blue-900/45",
		icon: "text-blue-600/85 dark:text-blue-300/90",
		accent: "text-blue-800/85 dark:text-blue-300",
		link: "text-blue-700/90 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-200"
	},
	idari_yapi: {
		card: "bg-violet-50/55 border-violet-200/75 hover:bg-violet-50/90 hover:border-violet-300/80 dark:bg-violet-950/25 dark:border-violet-900/55 dark:hover:bg-violet-950/40 dark:hover:border-violet-800/70",
		divider: "border-violet-200/50 dark:border-violet-900/45",
		icon: "text-violet-600/85 dark:text-violet-300/90",
		accent: "text-violet-800/85 dark:text-violet-300",
		link: "text-violet-700/90 hover:text-violet-900 dark:text-violet-300 dark:hover:text-violet-200"
	},
	mahalli_idareler: {
		card: "bg-rose-50/50 border-rose-200/75 hover:bg-rose-50/85 hover:border-rose-300/80 dark:bg-rose-950/25 dark:border-rose-900/55 dark:hover:bg-rose-950/40 dark:hover:border-rose-800/70",
		divider: "border-rose-200/50 dark:border-rose-900/45",
		icon: "text-rose-600/80 dark:text-rose-300/90",
		accent: "text-rose-800/85 dark:text-rose-300",
		link: "text-rose-700/90 hover:text-rose-900 dark:text-rose-300 dark:hover:text-rose-200"
	},
	ekonomi: {
		card: "bg-emerald-50/50 border-emerald-200/75 hover:bg-emerald-50/85 hover:border-emerald-300/80 dark:bg-emerald-950/25 dark:border-emerald-900/55 dark:hover:bg-emerald-950/40 dark:hover:border-emerald-800/70",
		divider: "border-emerald-200/50 dark:border-emerald-900/45",
		icon: "text-emerald-600/85 dark:text-emerald-300/90",
		accent: "text-emerald-800/85 dark:text-emerald-300",
		link: "text-emerald-700/90 hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-200"
	},
	turkce: {
		card: "bg-cyan-50/55 border-cyan-200/75 hover:bg-cyan-50/90 hover:border-cyan-300/80 dark:bg-cyan-950/25 dark:border-cyan-900/55 dark:hover:bg-cyan-950/40 dark:hover:border-cyan-800/70",
		divider: "border-cyan-200/50 dark:border-cyan-900/45",
		icon: "text-cyan-700/80 dark:text-cyan-300/90",
		accent: "text-cyan-800/85 dark:text-cyan-300",
		link: "text-cyan-700/90 hover:text-cyan-900 dark:text-cyan-300 dark:hover:text-cyan-200"
	},
	inkilap: {
		card: "bg-amber-50/55 border-amber-200/75 hover:bg-amber-50/90 hover:border-amber-300/80 dark:bg-amber-950/20 dark:border-amber-900/55 dark:hover:bg-amber-950/35 dark:hover:border-amber-800/70",
		divider: "border-amber-200/50 dark:border-amber-900/45",
		icon: "text-amber-700/80 dark:text-amber-300/90",
		accent: "text-amber-800/85 dark:text-amber-300",
		link: "text-amber-700/90 hover:text-amber-900 dark:text-amber-300 dark:hover:text-amber-200"
	},
	sosyo_ekonomik: {
		card: "bg-teal-50/50 border-teal-200/75 hover:bg-teal-50/85 hover:border-teal-300/80 dark:bg-teal-950/25 dark:border-teal-900/55 dark:hover:bg-teal-950/40 dark:hover:border-teal-800/70",
		divider: "border-teal-200/50 dark:border-teal-900/45",
		icon: "text-teal-700/80 dark:text-teal-300/90",
		accent: "text-teal-800/85 dark:text-teal-300",
		link: "text-teal-700/90 hover:text-teal-900 dark:text-teal-300 dark:hover:text-teal-200"
	},
	demokratiklesme: {
		card: "bg-fuchsia-50/45 border-fuchsia-200/75 hover:bg-fuchsia-50/80 hover:border-fuchsia-300/80 dark:bg-fuchsia-950/20 dark:border-fuchsia-900/55 dark:hover:bg-fuchsia-950/35 dark:hover:border-fuchsia-800/70",
		divider: "border-fuchsia-200/50 dark:border-fuchsia-900/45",
		icon: "text-fuchsia-700/80 dark:text-fuchsia-300/90",
		accent: "text-fuchsia-800/85 dark:text-fuchsia-300",
		link: "text-fuchsia-700/90 hover:text-fuchsia-900 dark:text-fuchsia-300 dark:hover:text-fuchsia-200"
	}
};
var OverviewPage = ({ onStartExam, onOpenSubjectResources, onNavigateAnalytics, savedResults, isProLocked = false, isProActive = false, onOpenProModal }) => {
	const [wrongQuestionIds, setWrongQuestionIds] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (savedResults.length === 0) {
			setWrongQuestionIds([]);
			return;
		}
		let cancelled = false;
		const timer = window.setTimeout(() => {
			__vitePreload(async () => {
				const { QUESTION_MAP } = await import("./questions-BJtUkJOC.js");
				return { QUESTION_MAP };
			}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])).then(({ QUESTION_MAP }) => {
				if (cancelled) return;
				const map = {};
				Object.values(QUESTION_MAP).forEach((q) => {
					map[q.id] = q.correctIndex;
				});
				setWrongQuestionIds(collectWrongQuestionIds(savedResults, map));
			}).catch(() => void 0);
		}, 600);
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
		};
	}, [savedResults]);
	const gygkSubjects = (0, import_react.useMemo)(() => SUBJECTS.filter((s) => s.category === "GYGK"), []);
	const alanSubjects = (0, import_react.useMemo)(() => SUBJECTS.filter((s) => s.category === "ALAN"), []);
	const renderSubjectBox = (subject) => {
		const Icon = SUBJECT_ICONS[subject.id];
		const theme = SUBJECT_THEMES[subject.id];
		const pdfCount = getPdfsBySubject(subject.id).length;
		const cardCount = SUBJECT_FLASHCARD_COUNTS_META[subject.id] ?? 0;
		const totalQuestions = SUBJECT_QUESTION_COUNTS_META[subject.id] ?? 0;
		const hasThirtyPackBank = subject.id === "turkce" || subject.id === "inkilap" || subject.id === "sosyo_ekonomik" || subject.id === "demokratiklesme";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `border rounded-xl p-3 transition-colors flex flex-col justify-between gap-2 min-w-0 overflow-hidden ${theme.card}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onOpenSubjectResources(subject.id),
				className: "text-left space-y-1 cursor-pointer group min-w-0 w-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: `w-4 h-4 shrink-0 ${theme.icon}`,
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-sm text-slate-800 dark:text-slate-100 group-hover:text-slate-950 dark:group-hover:text-white leading-snug break-words min-w-0",
						children: subject.name
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-slate-600/90 dark:text-slate-400 break-words",
					children: [
						pdfCount > 0 ? `${pdfCount} PDF · ` : "",
						hasThirtyPackBank ? "30 Test · " : "",
						cardCount,
						" Soru Kartı ·",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `font-mono-tabular font-semibold ${theme.accent}`,
							children: [totalQuestions.toLocaleString("tr-TR"), " Soru"]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `pt-1.5 border-t flex items-center justify-between gap-2 text-xs min-w-0 ${theme.divider}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onOpenSubjectResources(subject.id),
					className: `font-medium cursor-pointer text-left leading-snug break-words transition-colors ${theme.link}`,
					children: pdfCount > 0 ? hasThirtyPackBank ? "PDF ve 30 Test →" : "PDF ve Soru Kartı →" : "30 Test ve Soru Kartı →"
				})
			})]
		}, subject.id);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 pb-12 space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center flex flex-col items-center justify-center border-b border-slate-200 dark:border-slate-800 pb-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl sm:text-3xl font-bold text-[#0F2942] dark:text-sky-200 text-balance",
					children: "Kaymakamlık Sınavı Hazırlık Portalı"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1",
					children: "38 Genel Yetenek ve Genel Kültür · 82 Alan Bilgisi · 120 Soru"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xs font-semibold text-slate-600 dark:text-slate-400",
					children: "Alan Bilgisi Dersleri · 82 Soru"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5",
					children: alanSubjects.map(renderSubjectBox)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xs font-semibold text-slate-600 dark:text-slate-400",
					children: "Genel Yetenek ve Genel Kültür · 38 Soru"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",
					children: gygkSubjects.map(renderSubjectBox)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs font-semibold text-slate-600 dark:text-slate-400",
							children: "20 Tam Kaymakamlık Denemesi · 120 Soru · 150 Dk"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: "Öğrenme Modu veya Gerçek Sınav Modu · Sıralı Geçiş"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 sm:grid-cols-5 gap-2",
						children: DENEME_PACK_META.map((pack, idx) => {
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
										title: `Genel Kaymakamlık Denemesi · ${pack.title} (${pack.questionCount} Soru)`,
										durationMinutes: pack.durationMinutes,
										showImmediateFeedback: true
									});
								},
								className: "text-left bg-emerald-50/55 dark:bg-emerald-950/30 rounded-xl p-2.5 hover:bg-emerald-50 dark:hover:bg-emerald-950/55 neon-card-emerald neon-card-emerald-interactive space-y-1 cursor-pointer min-w-0 overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-1 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold text-xs sm:text-sm text-slate-900 dark:text-slate-100 inline-flex items-center gap-1 min-w-0",
										children: [packLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
											className: "w-3 h-3 text-amber-600 shrink-0",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: pack.title
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular text-[10px] sm:text-[11px] font-bold text-emerald-800 dark:text-emerald-300 shrink-0",
										children: idx === 0 && isProLocked ? "Ücretsiz" : isProActive ? "Pro" : "120 Soru"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-slate-600 dark:text-slate-400 truncate",
									children: latestAttempt ? `Son Net: ${latestAttempt.netScore.toFixed(2)}` : `${pack.durationMinutes} Dk · GYGK + Alan`
								})]
							}, pack.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xs font-semibold text-slate-600 dark:text-slate-400 pt-1",
						children: "Tekrar ve Analiz"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								if (wrongQuestionIds.length > 0) onStartExam({
									mode: "review",
									title: `Yanlış Sorular Tekrarı (${wrongQuestionIds.length} Soru)`,
									durationMinutes: Math.max(10, Math.ceil(wrongQuestionIds.length * 1.5)),
									showImmediateFeedback: true
								});
								else onNavigateAnalytics();
							},
							className: "text-left bg-rose-50/50 dark:bg-rose-950/30 rounded-xl p-3 hover:bg-rose-50 dark:hover:bg-rose-950/50 neon-card-rose neon-card-rose-interactive space-y-1 cursor-pointer min-w-0 overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
										className: "w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-sm text-slate-900 dark:text-slate-100 break-words min-w-0",
										children: "Yanlış Soru Tekrarı"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono-tabular text-xs font-bold text-rose-800 dark:text-rose-300 shrink-0",
									children: [wrongQuestionIds.length, " Soru"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-600 dark:text-slate-400 break-words",
								children: wrongQuestionIds.length > 0 ? "Hatalı yanıtlanan soruları çöz" : "Henüz hatalı soru kaydı yok"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onNavigateAnalytics,
							className: "text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50/60 dark:hover:bg-slate-800/70 transition-colors space-y-1 cursor-pointer min-w-0 overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, {
										className: "w-4 h-4 text-[#0F2942] dark:text-sky-300 shrink-0",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-sm text-slate-900 dark:text-slate-100 break-words min-w-0",
										children: "Performans ve Net Analizi"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono-tabular text-xs font-semibold text-slate-600 dark:text-slate-300 shrink-0",
									children: [savedResults.length, " Kayıt"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-600 dark:text-slate-400 break-words",
								children: "Ders başarı yüzdeleri ve yanlış defteri"
							})]
						})]
					})
				]
			})
		]
	});
};
// src/components/PrivacyLegalPage.tsx
var SECTIONS = [
	{
		number: "01",
		icon: ShieldCheck,
		title: "Gizlilik Politikası ve Kişisel Verilerin İşlenmemesi",
		paragraphs: ["Makama Doğru, kullanıcılarından zorunlu üyelik oluşturmasını veya kimlik numarası paylaşmasını talep etmez. Platform üzerindeki ders ipuçları, soru havuzu ve analiz araçları doğrudan tarayıcı üzerinden çalışır.", "Bize Ulaşın veya Hatalı Soru Bildir formları üzerinden gönderilen mesajlar yalnızca talebinizi iletmek amacıyla e-posta bildirimi olarak işlenir ve kendi cihazınızdaki kayıt defterinde saklanır; üçüncü taraf reklam ağlarıyla paylaşılmaz."]
	},
	{
		number: "02",
		icon: Database,
		title: "Yerel Tarayıcı Belleği (LocalStorage) Kullanımı",
		paragraphs: ["Deneme sonuçlarınız, yanlış yaptığınız soruların tekrar listesi, gece/gündüz tema tercihiniz, iletişim notlarınız ve soru hata bildirimleriniz yalnızca kendi cihazınızdaki tarayıcı belleğinde (localStorage) saklanır.", "Tarayıcı geçmişinizi temizlediğinizde veya \"Analiz ve Tekrar\" ile form sayfalarındaki temizleme düğmelerini kullandığınızda bu yerel kayıtlar kalıcı olarak silinir. Farklı cihazlar arasında otomatik veri aktarımı yapılmaz."]
	},
	{
		number: "03",
		icon: Scale,
		title: "Yasal Uyarı ve Eğitim Amaçlı Kullanım Sınırı",
		paragraphs: ["Platformdaki konu ipuçları, karşılaştırmalı tablolar ve test soruları Kaymakamlık Sınavı hazırlık sürecine akademik destek sunmak amacıyla derlenmiştir. İçerikler resmî kurum görüşü, idari yorum veya hukuki danışmanlık niteliği taşımaz.", "Kanunlar, Cumhurbaşkanlığı Kararnameleri ve TBMM İçtüzüğü hükümlerinde zaman içinde Resmî Gazete ile yürürlüğe giren değişiklikler olabileceği için bağlayıcı mevzuat metinlerinde her zaman T.C. Cumhurbaşkanlığı Mevzuat Bilgi Sistemi ve Resmî Gazete esas alınmalıdır."]
	},
	{
		number: "04",
		icon: BookOpen,
		title: "Fikri Mülkiyet ve Kaynakça İlkeleri",
		paragraphs: ["Anayasa, kanun, kanun hükmünde kararname ve Cumhurbaşkanlığı Kararnamelerinin resmî metinleri kamuya açık mevzuat kaynağıdır. Platformda yer alan özgün soru kurguları, maddesel açıklamalar, ders ipuçları ve arayüz tasarımı ise eğitim amaçlı derlenmiştir; ticari amaçla izinsiz çoğaltılamaz.", "Herhangi bir soruda mevzuat güncellemesi, yazım hatası veya cevap anahtarı uyumsuzluğu tespit etmeniz durumunda Hatalı Soru Bildir sayfası üzerinden kayıt oluşturabilirsiniz."]
	}
];
var PrivacyLegalPage = ({ onNavigate }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-12 space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center border-b border-slate-200 dark:border-slate-800 pb-4 space-y-1.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400",
						children: "Makama Doğru · Kurumsal İlkeler"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl sm:text-3xl font-bold text-[#0F2942] dark:text-sky-200",
						children: "Gizlilik ve Yasal Uyarı"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl mx-auto",
						children: "Veri saklama esasları, kişisel gizlilik güvenceleri ve mevzuat içeriklerine ilişkin yasal bilgilendirme"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#F0F7FF] dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-[#0F2942] dark:text-sky-200",
						children: "Üyelik Gerektirmeyen Kullanım İlkesi"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-600 dark:text-slate-300 leading-relaxed",
						children: "Platformu kullanmak için giriş yapmanız gerekmez; çalışma geçmişiniz yalnızca cihazınızda tutulur ve iletişim formlarındaki e-posta alanı tamamen isteğe bağlıdır."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onNavigate("report"),
						className: "inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white dark:bg-slate-800 text-[#0F2942] dark:text-sky-200 border border-sky-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
							className: "w-3.5 h-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hatalı Soru Bildir" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onNavigate("contact"),
						className: "inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#0F2942] dark:bg-sky-700 text-white rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 transition-colors cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
							className: "w-3.5 h-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Bize Ulaşın" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-3.5",
				children: SECTIONS.map((section) => {
					const Icon = section.icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-8 h-8 rounded-lg bg-[#F0F7FF] dark:bg-slate-800 border border-sky-200 dark:border-slate-700 flex items-center justify-center shrink-0 mt-0.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "w-4 h-4 text-[#0F2942] dark:text-sky-300",
									"aria-hidden": "true"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono-tabular text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400",
									children: ["Bölüm ", section.number]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-base sm:text-lg font-bold text-[#0F2942] dark:text-sky-200",
									children: section.title
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sm:pl-11 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed",
							children: section.paragraphs.map((p, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: p }, idx))
						})]
					}, section.number);
				})
			})
		]
	});
};
// node_modules/@capacitor/core/dist/index.js
/*! Capacitor: https://capacitorjs.com/ - MIT License */
var ExceptionCode;
(function(ExceptionCode) {
	/**
	* API is not implemented.
	*
	* This usually means the API can't be used because it is not implemented for
	* the current platform.
	*/
	ExceptionCode["Unimplemented"] = "UNIMPLEMENTED";
	/**
	* API is not available.
	*
	* This means the API can't be used right now because:
	*   - it is currently missing a prerequisite, such as network connectivity
	*   - it requires a particular platform or browser version
	*/
	ExceptionCode["Unavailable"] = "UNAVAILABLE";
})(ExceptionCode || (ExceptionCode = {}));
var CapacitorException = class extends Error {
	constructor(message, code, data) {
		super(message);
		this.message = message;
		this.code = code;
		this.data = data;
	}
};
var getPlatformId = (win) => {
	var _a, _b;
	if (win === null || win === void 0 ? void 0 : win.androidBridge) return "android";
	else if ((_b = (_a = win === null || win === void 0 ? void 0 : win.webkit) === null || _a === void 0 ? void 0 : _a.messageHandlers) === null || _b === void 0 ? void 0 : _b.bridge) return "ios";
	else return "web";
};
var createCapacitor = (win) => {
	const capCustomPlatform = win.CapacitorCustomPlatform || null;
	const cap = win.Capacitor || {};
	const Plugins = cap.Plugins = cap.Plugins || {};
	const getPlatform = () => {
		return capCustomPlatform !== null ? capCustomPlatform.name : getPlatformId(win);
	};
	const isNativePlatform = () => getPlatform() !== "web";
	const isPluginAvailable = (pluginName) => {
		const plugin = registeredPlugins.get(pluginName);
		if (plugin === null || plugin === void 0 ? void 0 : plugin.platforms.has(getPlatform())) return true;
		if (getPluginHeader(pluginName)) return true;
		return false;
	};
	const getPluginHeader = (pluginName) => {
		var _a;
		return (_a = cap.PluginHeaders) === null || _a === void 0 ? void 0 : _a.find((h) => h.name === pluginName);
	};
	const handleError = (err) => win.console.error(err);
	const registeredPlugins = /* @__PURE__ */ new Map();
	const registerPlugin = (pluginName, jsImplementations = {}) => {
		const registeredPlugin = registeredPlugins.get(pluginName);
		if (registeredPlugin) {
			console.warn(`Capacitor plugin "${pluginName}" already registered. Cannot register plugins twice.`);
			return registeredPlugin.proxy;
		}
		const platform = getPlatform();
		const pluginHeader = getPluginHeader(pluginName);
		let jsImplementation;
		const loadPluginImplementation = async () => {
			if (!jsImplementation && platform in jsImplementations) jsImplementation = typeof jsImplementations[platform] === "function" ? jsImplementation = await jsImplementations[platform]() : jsImplementation = jsImplementations[platform];
			else if (capCustomPlatform !== null && !jsImplementation && "web" in jsImplementations) jsImplementation = typeof jsImplementations["web"] === "function" ? jsImplementation = await jsImplementations["web"]() : jsImplementation = jsImplementations["web"];
			return jsImplementation;
		};
		const createPluginMethod = (impl, prop) => {
			var _a, _b;
			if (pluginHeader) {
				const methodHeader = pluginHeader === null || pluginHeader === void 0 ? void 0 : pluginHeader.methods.find((m) => prop === m.name);
				if (methodHeader) {
					if (methodHeader.rtype === "promise") return (options) => cap.nativePromise(pluginName, prop.toString(), options);
					else return (options, callback) => cap.nativeCallback(pluginName, prop.toString(), options, callback);
				} else if (impl) return (_a = impl[prop]) === null || _a === void 0 ? void 0 : _a.bind(impl);
			} else if (impl) return (_b = impl[prop]) === null || _b === void 0 ? void 0 : _b.bind(impl);
			else throw new CapacitorException(`"${pluginName}" plugin is not implemented on ${platform}`, ExceptionCode.Unimplemented);
		};
		const createPluginMethodWrapper = (prop) => {
			let remove;
			const wrapper = (...args) => {
				const p = loadPluginImplementation().then((impl) => {
					const fn = createPluginMethod(impl, prop);
					if (fn) {
						const p = fn(...args);
						remove = p === null || p === void 0 ? void 0 : p.remove;
						return p;
					} else throw new CapacitorException(`"${pluginName}.${prop}()" is not implemented on ${platform}`, ExceptionCode.Unimplemented);
				});
				if (prop === "addListener") p.remove = async () => remove();
				return p;
			};
			wrapper.toString = () => `${prop.toString()}() { [capacitor code] }`;
			Object.defineProperty(wrapper, "name", {
				value: prop,
				writable: false,
				configurable: false
			});
			return wrapper;
		};
		const addListener = createPluginMethodWrapper("addListener");
		const removeListener = createPluginMethodWrapper("removeListener");
		const addListenerNative = (eventName, callback) => {
			const call = addListener({ eventName }, callback).then((callbackId) => callbackId);
			const remove = async () => {
				const callbackId = await call;
				await removeListener({
					eventName,
					callbackId
				});
			};
			const p = new Promise((resolve) => call.then(() => resolve({ remove })));
			p.remove = async () => {
				console.warn(`Using addListener() without 'await' is deprecated.`);
				await remove();
			};
			return p;
		};
		const proxy = new Proxy({}, { get(_, prop) {
			switch (prop) {
				case "$$typeof": return;
				case "toJSON": return () => ({});
				case "addListener": return pluginHeader ? addListenerNative : addListener;
				case "removeListener": return removeListener;
				default: return createPluginMethodWrapper(prop);
			}
		} });
		Plugins[pluginName] = proxy;
		registeredPlugins.set(pluginName, {
			name: pluginName,
			proxy,
			platforms: /* @__PURE__ */ new Set([...Object.keys(jsImplementations), ...pluginHeader ? [platform] : []])
		});
		return proxy;
	};
	if (!cap.convertFileSrc) cap.convertFileSrc = (filePath) => filePath;
	cap.getPlatform = getPlatform;
	cap.handleError = handleError;
	cap.isNativePlatform = isNativePlatform;
	cap.isPluginAvailable = isPluginAvailable;
	cap.registerPlugin = registerPlugin;
	cap.Exception = CapacitorException;
	cap.DEBUG = !!cap.DEBUG;
	cap.isLoggingEnabled = !!cap.isLoggingEnabled;
	return cap;
};
var initCapacitorGlobal = (win) => win.Capacitor = createCapacitor(win);
var Capacitor = /*#__PURE__*/ initCapacitorGlobal(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
var registerPlugin = Capacitor.registerPlugin;
/**
* Base class web plugins should extend.
*/
var WebPlugin = class {
	constructor() {
		this.listeners = {};
		this.retainedEventArguments = {};
		this.windowListeners = {};
	}
	addListener(eventName, listenerFunc) {
		let firstListener = false;
		if (!this.listeners[eventName]) {
			this.listeners[eventName] = [];
			firstListener = true;
		}
		this.listeners[eventName].push(listenerFunc);
		const windowListener = this.windowListeners[eventName];
		if (windowListener && !windowListener.registered) this.addWindowListener(windowListener);
		if (firstListener) this.sendRetainedArgumentsForEvent(eventName);
		const remove = async () => this.removeListener(eventName, listenerFunc);
		return Promise.resolve({ remove });
	}
	async removeAllListeners() {
		this.listeners = {};
		for (const listener in this.windowListeners) this.removeWindowListener(this.windowListeners[listener]);
		this.windowListeners = {};
	}
	notifyListeners(eventName, data, retainUntilConsumed) {
		const listeners = this.listeners[eventName];
		if (!listeners) {
			if (retainUntilConsumed) {
				let args = this.retainedEventArguments[eventName];
				if (!args) args = [];
				args.push(data);
				this.retainedEventArguments[eventName] = args;
			}
			return;
		}
		listeners.forEach((listener) => listener(data));
	}
	hasListeners(eventName) {
		var _a;
		return !!((_a = this.listeners[eventName]) === null || _a === void 0 ? void 0 : _a.length);
	}
	registerWindowListener(windowEventName, pluginEventName) {
		this.windowListeners[pluginEventName] = {
			registered: false,
			windowEventName,
			pluginEventName,
			handler: (event) => {
				this.notifyListeners(pluginEventName, event);
			}
		};
	}
	unimplemented(msg = "not implemented") {
		return new Capacitor.Exception(msg, ExceptionCode.Unimplemented);
	}
	unavailable(msg = "not available") {
		return new Capacitor.Exception(msg, ExceptionCode.Unavailable);
	}
	async removeListener(eventName, listenerFunc) {
		const listeners = this.listeners[eventName];
		if (!listeners) return;
		const index = listeners.indexOf(listenerFunc);
		if (index !== -1) this.listeners[eventName].splice(index, 1);
		if (!this.listeners[eventName].length) this.removeWindowListener(this.windowListeners[eventName]);
	}
	addWindowListener(handle) {
		window.addEventListener(handle.windowEventName, handle.handler);
		handle.registered = true;
	}
	removeWindowListener(handle) {
		if (!handle) return;
		window.removeEventListener(handle.windowEventName, handle.handler);
		handle.registered = false;
	}
	sendRetainedArgumentsForEvent(eventName) {
		const args = this.retainedEventArguments[eventName];
		if (!args) return;
		delete this.retainedEventArguments[eventName];
		args.forEach((arg) => {
			this.notifyListeners(eventName, arg);
		});
	}
};
/******** END WEB VIEW PLUGIN ********/
/******** COOKIES PLUGIN ********/
/**
* Safely web encode a string value (inspired by js-cookie)
* @param str The string value to encode
*/
var encode = (str) => encodeURIComponent(str).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
/**
* Safely web decode a string value (inspired by js-cookie)
* @param str The string value to decode
*/
var decode = (str) => str.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
var CapacitorCookiesPluginWeb = class extends WebPlugin {
	async getCookies() {
		const cookies = document.cookie;
		const cookieMap = {};
		cookies.split(";").forEach((cookie) => {
			if (cookie.length <= 0) return;
			let [key, value] = cookie.replace(/=/, "CAP_COOKIE").split("CAP_COOKIE");
			key = decode(key).trim();
			value = decode(value).trim();
			cookieMap[key] = value;
		});
		return cookieMap;
	}
	async setCookie(options) {
		try {
			const encodedKey = encode(options.key);
			const encodedValue = encode(options.value);
			const expires = options.expires ? `; expires=${options.expires.replace("expires=", "")}` : "";
			const path = (options.path || "/").replace("path=", "");
			const domain = options.url != null && options.url.length > 0 ? `domain=${options.url}` : "";
			document.cookie = `${encodedKey}=${encodedValue || ""}${expires}; path=${path}; ${domain};`;
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async deleteCookie(options) {
		try {
			document.cookie = `${options.key}=; Max-Age=0`;
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async clearCookies() {
		try {
			const cookies = document.cookie.split(";") || [];
			for (const cookie of cookies) document.cookie = cookie.replace(/^ +/, "").replace(/=.*/, `=;expires=${(/* @__PURE__ */ new Date()).toUTCString()};path=/`);
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async clearAllCookies() {
		try {
			await this.clearCookies();
		} catch (error) {
			return Promise.reject(error);
		}
	}
};
registerPlugin("CapacitorCookies", { web: () => new CapacitorCookiesPluginWeb() });
/**
* Read in a Blob value and return it as a base64 string
* @param blob The blob value to convert to a base64 string
*/
var readBlobAsBase64 = async (blob) => new Promise((resolve, reject) => {
	const reader = new FileReader();
	reader.onload = () => {
		const base64String = reader.result;
		resolve(base64String.indexOf(",") >= 0 ? base64String.split(",")[1] : base64String);
	};
	reader.onerror = (error) => reject(error);
	reader.readAsDataURL(blob);
});
/**
* Normalize an HttpHeaders map by lowercasing all of the values
* @param headers The HttpHeaders object to normalize
*/
var normalizeHttpHeaders = (headers = {}) => {
	const originalKeys = Object.keys(headers);
	return Object.keys(headers).map((k) => k.toLocaleLowerCase()).reduce((acc, key, index) => {
		acc[key] = headers[originalKeys[index]];
		return acc;
	}, {});
};
/**
* Builds a string of url parameters that
* @param params A map of url parameters
* @param shouldEncode true if you should encodeURIComponent() the values (true by default)
*/
var buildUrlParams = (params, shouldEncode = true) => {
	if (!params) return null;
	return Object.entries(params).reduce((accumulator, entry) => {
		const [key, value] = entry;
		let encodedValue;
		let item;
		if (Array.isArray(value)) {
			item = "";
			value.forEach((str) => {
				encodedValue = shouldEncode ? encodeURIComponent(str) : str;
				item += `${key}=${encodedValue}&`;
			});
			item.slice(0, -1);
		} else {
			encodedValue = shouldEncode ? encodeURIComponent(value) : value;
			item = `${key}=${encodedValue}`;
		}
		return `${accumulator}&${item}`;
	}, "").substr(1);
};
/**
* Build the RequestInit object based on the options passed into the initial request
* @param options The Http plugin options
* @param extra Any extra RequestInit values
*/
var buildRequestInit = (options, extra = {}) => {
	const output = Object.assign({
		method: options.method || "GET",
		headers: options.headers
	}, extra);
	const type = normalizeHttpHeaders(options.headers)["content-type"] || "";
	if (typeof options.data === "string") output.body = options.data;
	else if (type.includes("application/x-www-form-urlencoded")) {
		const params = new URLSearchParams();
		for (const [key, value] of Object.entries(options.data || {})) params.set(key, value);
		output.body = params.toString();
	} else if (type.includes("multipart/form-data") || options.data instanceof FormData) {
		const form = new FormData();
		if (options.data instanceof FormData) options.data.forEach((value, key) => {
			form.append(key, value);
		});
		else for (const key of Object.keys(options.data)) form.append(key, options.data[key]);
		output.body = form;
		const headers = new Headers(output.headers);
		headers.delete("content-type");
		output.headers = headers;
	} else if (type.includes("application/json") || typeof options.data === "object") output.body = JSON.stringify(options.data);
	return output;
};
var CapacitorHttpPluginWeb = class extends WebPlugin {
	/**
	* Perform an Http request given a set of options
	* @param options Options to build the HTTP request
	*/
	async request(options) {
		const requestInit = buildRequestInit(options, options.webFetchExtra);
		const urlParams = buildUrlParams(options.params, options.shouldEncodeUrlParams);
		const url = urlParams ? `${options.url}?${urlParams}` : options.url;
		const response = await fetch(url, requestInit);
		const contentType = response.headers.get("content-type") || "";
		let { responseType = "text" } = response.ok ? options : {};
		if (contentType.includes("application/json")) responseType = "json";
		let data;
		let blob;
		switch (responseType) {
			case "arraybuffer":
			case "blob":
				blob = await response.blob();
				data = await readBlobAsBase64(blob);
				break;
			case "json":
				data = await response.json();
				break;
			default: data = await response.text();
		}
		const headers = {};
		response.headers.forEach((value, key) => {
			headers[key] = value;
		});
		return {
			data,
			headers,
			status: response.status,
			url: response.url
		};
	}
	/**
	* Perform an Http GET request given a set of options
	* @param options Options to build the HTTP request
	*/
	async get(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "GET" }));
	}
	/**
	* Perform an Http POST request given a set of options
	* @param options Options to build the HTTP request
	*/
	async post(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "POST" }));
	}
	/**
	* Perform an Http PUT request given a set of options
	* @param options Options to build the HTTP request
	*/
	async put(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "PUT" }));
	}
	/**
	* Perform an Http PATCH request given a set of options
	* @param options Options to build the HTTP request
	*/
	async patch(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "PATCH" }));
	}
	/**
	* Perform an Http DELETE request given a set of options
	* @param options Options to build the HTTP request
	*/
	async delete(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "DELETE" }));
	}
};
registerPlugin("CapacitorHttp", { web: () => new CapacitorHttpPluginWeb() });
/******** END HTTP PLUGIN ********/
/******** SYSTEM BARS PLUGIN ********/
/**
* Available status bar styles.
*/
var SystemBarsStyle;
(function(SystemBarsStyle) {
	/**
	* Light system bar content on a dark background.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Dark"] = "DARK";
	/**
	* For dark system bar content on a light background.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Light"] = "LIGHT";
	/**
	* The style is based on the device appearance or the underlying content.
	* If the device is using Dark mode, the system bars content will be light.
	* If the device is using Light mode, the system bars content will be dark.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Default"] = "DEFAULT";
})(SystemBarsStyle || (SystemBarsStyle = {}));
/**
* Available system bar types.
*/
var SystemBarType;
(function(SystemBarType) {
	/**
	* The top status bar on both Android and iOS.
	*
	* @since 8.0.0
	*/
	SystemBarType["StatusBar"] = "StatusBar";
	/**
	* The navigation bar (or gesture bar on iOS) on both Android and iOS.
	*
	* @since 8.0.0
	*/
	SystemBarType["NavigationBar"] = "NavigationBar";
})(SystemBarType || (SystemBarType = {}));
var SystemBarsPluginWeb = class extends WebPlugin {
	async setStyle() {
		this.unavailable("not available for web");
	}
	async setAnimation() {
		this.unavailable("not available for web");
	}
	async show() {
		this.unavailable("not available for web");
	}
	async hide() {
		this.unavailable("not available for web");
	}
};
registerPlugin("SystemBars", { web: () => new SystemBarsPluginWeb() });
// node_modules/@capgo/native-purchases/dist/esm/definitions.js
var ATTRIBUTION_NETWORK;
(function(ATTRIBUTION_NETWORK) {
	ATTRIBUTION_NETWORK[ATTRIBUTION_NETWORK["APPLE_SEARCH_ADS"] = 0] = "APPLE_SEARCH_ADS";
	ATTRIBUTION_NETWORK[ATTRIBUTION_NETWORK["ADJUST"] = 1] = "ADJUST";
	ATTRIBUTION_NETWORK[ATTRIBUTION_NETWORK["APPSFLYER"] = 2] = "APPSFLYER";
	ATTRIBUTION_NETWORK[ATTRIBUTION_NETWORK["BRANCH"] = 3] = "BRANCH";
	ATTRIBUTION_NETWORK[ATTRIBUTION_NETWORK["TENJIN"] = 4] = "TENJIN";
	ATTRIBUTION_NETWORK[ATTRIBUTION_NETWORK["FACEBOOK"] = 5] = "FACEBOOK";
})(ATTRIBUTION_NETWORK || (ATTRIBUTION_NETWORK = {}));
var PURCHASE_TYPE;
(function(PURCHASE_TYPE) {
	/**
	* A type of SKU for in-app products.
	*/
	PURCHASE_TYPE["INAPP"] = "inapp";
	/**
	* A type of SKU for subscriptions.
	*/
	PURCHASE_TYPE["SUBS"] = "subs";
})(PURCHASE_TYPE || (PURCHASE_TYPE = {}));
/**
* Enum for billing features.
* Currently, these are only relevant for Google Play Android users:
* https://developer.android.com/reference/com/android/billingclient/api/BillingClient.FeatureType
*/
var BILLING_FEATURE;
(function(BILLING_FEATURE) {
	/**
	* Purchase/query for subscriptions.
	*/
	BILLING_FEATURE[BILLING_FEATURE["SUBSCRIPTIONS"] = 0] = "SUBSCRIPTIONS";
	/**
	* Subscriptions update/replace.
	*/
	BILLING_FEATURE[BILLING_FEATURE["SUBSCRIPTIONS_UPDATE"] = 1] = "SUBSCRIPTIONS_UPDATE";
	/**
	* Purchase/query for in-app items on VR.
	*/
	BILLING_FEATURE[BILLING_FEATURE["IN_APP_ITEMS_ON_VR"] = 2] = "IN_APP_ITEMS_ON_VR";
	/**
	* Purchase/query for subscriptions on VR.
	*/
	BILLING_FEATURE[BILLING_FEATURE["SUBSCRIPTIONS_ON_VR"] = 3] = "SUBSCRIPTIONS_ON_VR";
	/**
	* Launch a price change confirmation flow.
	*/
	BILLING_FEATURE[BILLING_FEATURE["PRICE_CHANGE_CONFIRMATION"] = 4] = "PRICE_CHANGE_CONFIRMATION";
})(BILLING_FEATURE || (BILLING_FEATURE = {}));
var PRORATION_MODE;
(function(PRORATION_MODE) {
	PRORATION_MODE[PRORATION_MODE["UNKNOWN_SUBSCRIPTION_UPGRADE_DOWNGRADE_POLICY"] = 0] = "UNKNOWN_SUBSCRIPTION_UPGRADE_DOWNGRADE_POLICY";
	/**
	* Replacement takes effect immediately, and the remaining time will be
	* prorated and credited to the user. This is the current default behavior.
	*/
	PRORATION_MODE[PRORATION_MODE["IMMEDIATE_WITH_TIME_PRORATION"] = 1] = "IMMEDIATE_WITH_TIME_PRORATION";
	/**
	* Replacement takes effect immediately, and the billing cycle remains the
	* same. The price for the remaining period will be charged. This option is
	* only available for subscription upgrade.
	*/
	PRORATION_MODE[PRORATION_MODE["IMMEDIATE_AND_CHARGE_PRORATED_PRICE"] = 2] = "IMMEDIATE_AND_CHARGE_PRORATED_PRICE";
	/**
	* Replacement takes effect immediately, and the new price will be charged on
	* next recurrence time. The billing cycle stays the same.
	*/
	PRORATION_MODE[PRORATION_MODE["IMMEDIATE_WITHOUT_PRORATION"] = 3] = "IMMEDIATE_WITHOUT_PRORATION";
	/**
	* Replacement takes effect when the old plan expires, and the new price will
	* be charged at the same time.
	*/
	PRORATION_MODE[PRORATION_MODE["DEFERRED"] = 4] = "DEFERRED";
})(PRORATION_MODE || (PRORATION_MODE = {}));
var PACKAGE_TYPE;
(function(PACKAGE_TYPE) {
	/**
	* A package that was defined with a custom identifier.
	*/
	PACKAGE_TYPE["UNKNOWN"] = "UNKNOWN";
	/**
	* A package that was defined with a custom identifier.
	*/
	PACKAGE_TYPE["CUSTOM"] = "CUSTOM";
	/**
	* A package configured with the predefined lifetime identifier.
	*/
	PACKAGE_TYPE["LIFETIME"] = "LIFETIME";
	/**
	* A package configured with the predefined annual identifier.
	*/
	PACKAGE_TYPE["ANNUAL"] = "ANNUAL";
	/**
	* A package configured with the predefined six month identifier.
	*/
	PACKAGE_TYPE["SIX_MONTH"] = "SIX_MONTH";
	/**
	* A package configured with the predefined three month identifier.
	*/
	PACKAGE_TYPE["THREE_MONTH"] = "THREE_MONTH";
	/**
	* A package configured with the predefined two month identifier.
	*/
	PACKAGE_TYPE["TWO_MONTH"] = "TWO_MONTH";
	/**
	* A package configured with the predefined monthly identifier.
	*/
	PACKAGE_TYPE["MONTHLY"] = "MONTHLY";
	/**
	* A package configured with the predefined weekly identifier.
	*/
	PACKAGE_TYPE["WEEKLY"] = "WEEKLY";
})(PACKAGE_TYPE || (PACKAGE_TYPE = {}));
var INTRO_ELIGIBILITY_STATUS;
(function(INTRO_ELIGIBILITY_STATUS) {
	/**
	* doesn't have enough information to determine eligibility.
	*/
	INTRO_ELIGIBILITY_STATUS[INTRO_ELIGIBILITY_STATUS["INTRO_ELIGIBILITY_STATUS_UNKNOWN"] = 0] = "INTRO_ELIGIBILITY_STATUS_UNKNOWN";
	/**
	* The user is not eligible for a free trial or intro pricing for this product.
	*/
	INTRO_ELIGIBILITY_STATUS[INTRO_ELIGIBILITY_STATUS["INTRO_ELIGIBILITY_STATUS_INELIGIBLE"] = 1] = "INTRO_ELIGIBILITY_STATUS_INELIGIBLE";
	/**
	* The user is eligible for a free trial or intro pricing for this product.
	*/
	INTRO_ELIGIBILITY_STATUS[INTRO_ELIGIBILITY_STATUS["INTRO_ELIGIBILITY_STATUS_ELIGIBLE"] = 2] = "INTRO_ELIGIBILITY_STATUS_ELIGIBLE";
})(INTRO_ELIGIBILITY_STATUS || (INTRO_ELIGIBILITY_STATUS = {}));
// node_modules/@capgo/native-purchases/dist/esm/index.js
var NativePurchases = registerPlugin("NativePurchases", { web: () => __vitePreload(() => import("./web-DNOId9uS.js").then((m) => new m.NativePurchasesWeb()), []) });
var PRO_SUBSCRIPTION_ID = "mulkiye_pro_subscription";
var PRO_BASE_PLAN_ID = "pro-6-aylik";
var PRO_DURATION_LABEL = "6 Ay";
var ENTITLEMENT_TOKEN_STORAGE_KEY = "mulkiye_pro_entitlement_token_v1";
function isAndroidNativeBillingPlatform() {
	return Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android";
}
function getApiUrl(path) {
	return path;
}
function getStoredEntitlementToken() {
	try {
		const val = localStorage.getItem(ENTITLEMENT_TOKEN_STORAGE_KEY);
		return val && val.includes(".") ? val : null;
	} catch {
		return null;
	}
}
function saveEntitlementToken(token) {
	try {
		if (token) localStorage.setItem(ENTITLEMENT_TOKEN_STORAGE_KEY, token);
		else localStorage.removeItem(ENTITLEMENT_TOKEN_STORAGE_KEY);
	} catch {}
}
async function fetchBillingServerConfig() {
	try {
		const resp = await fetch(getApiUrl("/api/billing/config"), {
			method: "GET",
			headers: { Accept: "application/json" }
		});
		if (!resp.ok) return null;
		const data = await resp.json();
		if (!data.ok) return null;
		return {
			configured: Boolean(data.configured),
			packageName: data.packageName || "com.mulkiyeakademi.kaymakamlik2026",
			productId: data.productId || "mulkiye_pro_subscription",
			basePlanId: data.basePlanId || "pro-6-aylik",
			offerId: data.offerId || "kaymakamlik-2027-erken-kayit",
			displayName: data.displayName || "Makama Doğru Pro — 6 Aylık Tam Erişim",
			priceText: data.priceText || "1.079,99 TL",
			durationLabel: data.durationLabel || "6 Ay"
		};
	} catch {
		return null;
	}
}
async function verifyPurchaseTokenOnServer(purchaseToken, productId = PRO_SUBSCRIPTION_ID) {
	const resp = await fetch(getApiUrl("/api/billing/verify"), {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json"
		},
		body: JSON.stringify({
			purchaseToken,
			productId,
			basePlanId: PRO_BASE_PLAN_ID
		})
	});
	const payload = await resp.json().catch(() => null);
	if (!resp.ok || !payload) return {
		ok: false,
		active: false,
		entitlement: null,
		error: payload?.error || `Sunucu doğrulama hatası (${resp.status}).`
	};
	if (payload.active && payload.entitlementToken) saveEntitlementToken(payload.entitlementToken);
	else if (!payload.active) saveEntitlementToken(null);
	return {
		ok: Boolean(payload.ok),
		active: Boolean(payload.active),
		entitlement: payload.entitlement ?? null,
		error: payload.error ?? void 0
	};
}
function selectPreferredOffer(products) {
	if (!products.length) return null;
	const campaignMatch = products.find((p) => p.identifier === "pro-6-aylik" && p.offerId === "kaymakamlik-2027-erken-kayit");
	if (campaignMatch) return campaignMatch;
	return products.find((p) => p.identifier === "pro-6-aylik") ?? products[0];
}
async function fetchPlaySubscriptionProduct() {
	if (!isAndroidNativeBillingPlatform()) return {
		supported: false,
		product: null
	};
	try {
		const { isBillingSupported } = await NativePurchases.isBillingSupported();
		if (!isBillingSupported) return {
			supported: false,
			product: null,
			error: "Bu cihazda Google Play Faturalandırma desteklenmiyor veya Play Store oturumu kapalı."
		};
		const { products } = await NativePurchases.getProducts({
			productIdentifiers: [PRO_SUBSCRIPTION_ID],
			productType: PURCHASE_TYPE.SUBS
		});
		const chosen = selectPreferredOffer(products);
		if (!chosen) return {
			supported: true,
			product: null,
			error: `Google Play Console üzerinde "${PRO_SUBSCRIPTION_ID}" (${PRO_BASE_PLAN_ID}) ürünü henüz yayınlanmamış.`
		};
		return {
			supported: true,
			product: {
				title: chosen.title || "Makama Doğru Pro — 6 Aylık Tam Erişim",
				description: chosen.description || "6 Aylık Makama Doğru Pro Tam Erişim",
				priceText: chosen.priceString || "1.079,99 TL",
				introPriceText: chosen.introductoryPrice?.priceString ?? null,
				currencyCode: chosen.currencyCode || "TRY",
				offerToken: chosen.offerToken,
				offerId: chosen.offerId ?? null,
				basePlanId: chosen.identifier || "pro-6-aylik"
			}
		};
	} catch (err) {
		return {
			supported: false,
			product: null,
			error: err instanceof Error ? err.message : "Google Play ürün bilgileri alınırken bir hata oluştu."
		};
	}
}
async function refreshProStatus() {
	const checkedAt = (/* @__PURE__ */ new Date()).toISOString();
	const config = await fetchBillingServerConfig();
	const serverConfigured = config ? config.configured : null;
	const token = getStoredEntitlementToken();
	if (token) try {
		const resp = await fetch(getApiUrl("/api/billing/status"), {
			method: "GET",
			headers: {
				Authorization: `Bearer ${token}`,
				Accept: "application/json"
			}
		});
		const data = await resp.json().catch(() => null);
		if (resp.ok && data?.active && data.entitlement) return {
			active: true,
			entitlement: data.entitlement,
			serverConfigured,
			checkedAt
		};
		if (resp.status === 401 || resp.ok && data && !data.active) saveEntitlementToken(null);
	} catch {}
	if (isAndroidNativeBillingPlatform()) try {
		const { purchases } = await NativePurchases.getPurchases({ productType: PURCHASE_TYPE.SUBS });
		const activeSub = findLatestPurchasedProTransaction(purchases);
		if (activeSub?.purchaseToken) {
			await ensurePurchaseAcknowledged(activeSub);
			if (config?.configured) {
				const verified = await verifyPurchaseTokenOnServer(activeSub.purchaseToken, activeSub.productIdentifier);
				return {
					active: verified.active,
					entitlement: verified.entitlement,
					serverConfigured,
					checkedAt,
					error: verified.error
				};
			}
		}
	} catch {}
	return {
		active: false,
		entitlement: null,
		serverConfigured,
		checkedAt
	};
}
async function ensurePurchaseAcknowledged(transaction) {
	if (transaction.isAcknowledged) return true;
	if (transaction.purchaseState !== "1" || !transaction.purchaseToken) return false;
	try {
		await NativePurchases.acknowledgePurchase({ purchaseToken: transaction.purchaseToken });
		return true;
	} catch {
		return false;
	}
}
function findLatestPurchasedProTransaction(purchases) {
	const matching = purchases.filter((p) => p.productIdentifier === "mulkiye_pro_subscription" && p.purchaseState === "1" && Boolean(p.purchaseToken));
	if (!matching.length) return null;
	return matching.sort((a, b) => Date.parse(b.purchaseDate || "") - Date.parse(a.purchaseDate || ""))[0];
}
async function purchaseProSubscription() {
	if (!isAndroidNativeBillingPlatform()) return {
		ok: false,
		active: false,
		entitlement: null,
		error: "Google Play ödeme ekranı yalnızca Android uygulamasında (Capacitor APK / AAB) açılabilir."
	};
	try {
		const productLookup = await fetchPlaySubscriptionProduct();
		if (!productLookup.supported || !productLookup.product) return {
			ok: false,
			active: false,
			entitlement: null,
			error: productLookup.error || "Abonelik planı şu anda Google Play üzerinde kullanılamıyor."
		};
		const transaction = await NativePurchases.purchaseProduct({
			productIdentifier: PRO_SUBSCRIPTION_ID,
			planIdentifier: PRO_BASE_PLAN_ID,
			...productLookup.product?.offerToken ? { offerToken: productLookup.product.offerToken } : {},
			productType: PURCHASE_TYPE.SUBS,
			quantity: 1,
			autoAcknowledgePurchases: true
		});
		if (transaction.purchaseState === "0") return {
			ok: true,
			active: false,
			pending: true,
			entitlement: null,
			error: "Ödeme onayı Google Play tarafından bekleniyor. İşlem onaylandığında aboneliğiniz otomatik olarak etkinleşecektir."
		};
		if (transaction.purchaseState !== "1" || !transaction.purchaseToken) return {
			ok: false,
			active: false,
			entitlement: null,
			error: "Google Play satın alma jetonu alınamadı."
		};
		const clientAcknowledged = await ensurePurchaseAcknowledged(transaction);
		const verified = await verifyPurchaseTokenOnServer(transaction.purchaseToken, transaction.productIdentifier || "mulkiye_pro_subscription");
		if (!verified.active && !verified.ok) return {
			ok: false,
			active: false,
			pending: clientAcknowledged,
			entitlement: verified.entitlement,
			error: clientAcknowledged ? "Ödemeniz Google Play tarafından onaylandı; sunucu doğrulaması tamamlandığında aboneliğiniz açılacaktır. Lütfen birkaç dakika sonra uygulamayı yeniden açın." : verified.error
		};
		return {
			ok: verified.ok,
			active: verified.active,
			entitlement: verified.entitlement,
			error: verified.error
		};
	} catch (err) {
		const code = err && typeof err === "object" && "code" in err ? String(err.code ?? "") : "";
		if (code === "USER_CANCELED") return {
			ok: false,
			active: false,
			entitlement: null,
			error: "Satın alma işlemi kullanıcı tarafından iptal edildi."
		};
		if (code === "PURCHASE_PENDING") return {
			ok: true,
			active: false,
			pending: true,
			entitlement: null,
			error: "Ödeme onayı Google Play tarafından bekleniyor. İşlem onaylandığında aboneliğiniz otomatik olarak etkinleşecektir."
		};
		if (code === "ITEM_ALREADY_OWNED") return restoreProSubscription();
		return {
			ok: false,
			active: false,
			entitlement: null,
			error: {
				NETWORK_ERROR: "İnternet bağlantısı hatası. Bağlantınızı kontrol edip tekrar deneyin.",
				SERVICE_UNAVAILABLE: "Google Play Store hizmetine şu anda ulaşılamıyor. Lütfen biraz sonra tekrar deneyin.",
				SERVICE_TIMEOUT: "Google Play yanıt süresi doldu. Lütfen tekrar deneyin.",
				SERVICE_DISCONNECTED: "Google Play bağlantısı kesildi. Lütfen tekrar deneyin.",
				BILLING_UNAVAILABLE: "Bu cihazda veya hesapta Google Play ödemesi kullanılamıyor.",
				PRODUCT_NOT_FOUND: "Abonelik planı Google Play üzerinde bulunamadı.",
				ITEM_UNAVAILABLE: "Bu abonelik şu anda bölgenizde veya hesabınızda kullanılamıyor.",
				DEVELOPER_ERROR: "Google Play yapılandırma hatası oluştu. Lütfen daha sonra tekrar deneyin."
			}[code] || (err instanceof Error ? err.message : "Google Play satın alma işlemi tamamlanamadı.")
		};
	}
}
async function restoreProSubscription() {
	if (!isAndroidNativeBillingPlatform()) {
		const status = await refreshProStatus();
		if (status.active) return {
			ok: true,
			active: true,
			entitlement: status.entitlement
		};
		return {
			ok: false,
			active: false,
			entitlement: null,
			error: "Satın alma geri yükleme işlemi Google Play hesabıyla Android cihazda yapılır."
		};
	}
	try {
		await NativePurchases.restorePurchases();
		const { purchases } = await NativePurchases.getPurchases({ productType: PURCHASE_TYPE.SUBS });
		const latest = findLatestPurchasedProTransaction(purchases);
		if (!latest || !latest.purchaseToken) {
			saveEntitlementToken(null);
			return {
				ok: true,
				active: false,
				entitlement: null,
				error: "Bu Google Play hesabında aktif Makama Doğru Pro aboneliği bulunamadı."
			};
		}
		await ensurePurchaseAcknowledged(latest);
		const verified = await verifyPurchaseTokenOnServer(latest.purchaseToken, latest.productIdentifier);
		return {
			ok: verified.ok,
			active: verified.active,
			entitlement: verified.entitlement,
			error: verified.error
		};
	} catch (err) {
		return {
			ok: false,
			active: false,
			entitlement: null,
			error: err instanceof Error ? err.message : "Abonelik geri yükleme sırasında hata oluştu."
		};
	}
}
async function openPlaySubscriptionManagement() {
	if (isAndroidNativeBillingPlatform()) await NativePurchases.manageSubscriptions();
}
// src/components/ProSubscriptionModal.tsx
var PRO_BENEFITS = [
	"20 Özgün Tam Kaymakamlık Denemesi (Deneme 2–20 · 120 Soru)",
	"Tüm kanunlar, iktisat ve GYGK derslerindeki tüm test paketleri (Test 02 ve devamı)",
	"Güncel 2027 mevzuat ipuçları, PDF kanun kitaplığı ve soru-cevap kartları",
	"Sınırsız Performans & Net Analizi ve Kişisel Yanlış Soru Defteri"
];
function formatDateTr(iso) {
	if (!iso) return "—";
	const parsed = Date.parse(iso);
	if (!Number.isFinite(parsed)) return "—";
	return new Intl.DateTimeFormat("tr-TR", {
		day: "2-digit",
		month: "long",
		year: "numeric"
	}).format(new Date(parsed));
}
var ProSubscriptionModal = ({ status, reasonHint, onStatusChange, onClose }) => {
	const isAndroidNative = isAndroidNativeBillingPlatform();
	const [storeProduct, setStoreProduct] = (0, import_react.useState)(null);
	const [loadingProduct, setLoadingProduct] = (0, import_react.useState)(false);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [restoring, setRestoring] = (0, import_react.useState)(false);
	const [feedback, setFeedback] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const handleKeyDown = (event) => {
			if (event.key === "Escape" && !submitting && !restoring) onClose();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [
		onClose,
		restoring,
		submitting
	]);
	(0, import_react.useEffect)(() => {
		if (!isAndroidNative) return;
		let cancelled = false;
		setLoadingProduct(true);
		fetchPlaySubscriptionProduct().then((res) => {
			if (cancelled) return;
			if (res.product) setStoreProduct(res.product);
		}).finally(() => {
			if (!cancelled) setLoadingProduct(false);
		});
		return () => {
			cancelled = true;
		};
	}, [isAndroidNative]);
	const renewalPrice = storeProduct?.priceText || "1.079,99 TL";
	const hasIntroDiscount = Boolean(storeProduct?.introPriceText && storeProduct.introPriceText !== renewalPrice);
	const displayedPrice = hasIntroDiscount ? storeProduct.introPriceText : renewalPrice;
	const isBusy = submitting || restoring;
	const handlePurchase = async () => {
		setFeedback(null);
		setSubmitting(true);
		try {
			const result = await purchaseProSubscription();
			if (result.active && result.entitlement) {
				onStatusChange({
					active: true,
					entitlement: result.entitlement,
					serverConfigured: status.serverConfigured,
					checkedAt: (/* @__PURE__ */ new Date()).toISOString()
				});
				setFeedback({
					type: "success",
					text: "Makama Doğru Pro aboneliğiniz etkinleştirildi."
				});
			} else if (result.pending) setFeedback({
				type: "info",
				text: result.error || "Ödeme onayı bekleniyor. Onaylandığında erişiminiz otomatik açılacaktır."
			});
			else setFeedback({
				type: "error",
				text: result.error || "Satın alma işlemi tamamlanamadı."
			});
		} finally {
			setSubmitting(false);
		}
	};
	const handleRestore = async () => {
		setFeedback(null);
		setRestoring(true);
		try {
			const result = await restoreProSubscription();
			if (result.active && result.entitlement) {
				onStatusChange({
					active: true,
					entitlement: result.entitlement,
					serverConfigured: status.serverConfigured,
					checkedAt: (/* @__PURE__ */ new Date()).toISOString()
				});
				setFeedback({
					type: "success",
					text: "Mevcut Pro aboneliğiniz başarıyla geri yüklendi."
				});
			} else setFeedback({
				type: result.ok ? "info" : "error",
				text: result.error || "Bu Google Play hesabında aktif Pro aboneliği bulunamadı."
			});
		} finally {
			setRestoring(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Makama Doğru Pro",
		onClick: (e) => {
			if (e.target === e.currentTarget && !isBusy) onClose();
		},
		className: "fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs px-3 sm:px-4 pt-[max(1rem,calc(env(safe-area-inset-top)+0.75rem))] pb-[max(1rem,calc(env(safe-area-inset-bottom)+0.75rem))] flex items-center justify-center overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md max-h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-[#0F2942] dark:bg-slate-950 text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 border-b border-slate-800 shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, {
						className: "w-5 h-5 text-amber-300 shrink-0",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-base sm:text-lg font-bold tracking-tight truncate",
						children: "Makama Doğru Pro"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: isBusy,
					onClick: onClose,
					"aria-label": "Kapat",
					className: "p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 disabled:opacity-50 transition-colors cursor-pointer shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-4 sm:space-y-5",
				children: [
					reasonHint && !status.active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-xl border border-amber-200 bg-amber-50 dark:border-amber-900/60 dark:bg-amber-950/30 px-3.5 py-2.5 text-xs text-amber-900 dark:text-amber-200 break-words",
						children: reasonHint
					}),
					status.active && status.entitlement ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30 p-4 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-semibold text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									className: "w-4 h-4 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pro Aboneliğiniz Aktif" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-600 dark:text-slate-300 break-words",
								children: [
									"Bitiş Tarihi:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-slate-900 dark:text-white",
										children: formatDateTr(status.entitlement.expiresAt)
									})
								]
							}),
							isAndroidNative && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									openPlaySubscriptionManagement();
								},
								className: "inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:underline cursor-pointer pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
									className: "w-3.5 h-3.5 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Aboneliği Yönet" })]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-sky-200 bg-sky-50/70 dark:border-sky-900/60 dark:bg-sky-950/30 px-3.5 sm:px-4 py-3 sm:py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-semibold text-[#0F2942] dark:text-sky-100 break-words",
								children: [PRO_DURATION_LABEL, "lık Tam Erişim"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400 break-words",
								children: hasIntroDiscount ? `Sonraki dönem: ${renewalPrice} / ${PRO_DURATION_LABEL}` : "İstediğiniz zaman iptal edilebilir"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg sm:text-xl font-bold font-mono-tabular text-[#0F2942] dark:text-sky-200 whitespace-nowrap shrink-0",
							children: loadingProduct ? "..." : displayedPrice
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400",
							children: "Pro ile Sahip Olacaklarınız"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2.5 text-[13px] sm:text-sm text-slate-700 dark:text-slate-200",
							children: PRO_BENEFITS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									className: "w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "leading-snug min-w-0 break-words",
									children: item
								})]
							}, item))
						})]
					}),
					feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "status",
						"aria-live": "polite",
						className: `rounded-xl border px-3.5 py-2.5 text-xs break-words ${feedback.type === "error" ? "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200" : feedback.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200" : "border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-200"}`,
						children: feedback.text
					}),
					!status.active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isBusy,
								onClick: () => {
									handlePurchase();
								},
								className: "w-full inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-3 rounded-xl bg-[#0F2942] hover:bg-[#173B5E] dark:bg-sky-600 dark:hover:bg-sky-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold text-center leading-snug transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, {
									className: "w-4 h-4 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "break-words",
									children: submitting ? "İşlem Yapılıyor..." : `${displayedPrice} / 6 Ay — Pro Al`
								})]
							}),
							isAndroidNative && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isBusy,
									onClick: () => {
										handleRestore();
									},
									className: "text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F2942] dark:hover:text-sky-200 underline underline-offset-2 disabled:opacity-50 cursor-pointer",
									children: restoring ? "Kontrol ediliyor..." : "Satın alımı geri yükle"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 text-center break-words",
								children: [
									"Abonelik, dönem bitiminden önce iptal edilmediği sürece Google Play hesabınızdan ",
									"6 Ay",
									"da bir (",
									renewalPrice,
									") otomatik yenilenir. İstediğiniz zaman Google Play > Abonelikler menüsünden iptal edebilirsiniz."
								]
							})
						]
					})
				]
			})]
		})
	});
};
// src/services/pushNotifications.ts
var ONESIGNAL_APP_ID = "273d6e8a-3596-4627-9084-5cac3cda1abe";
var isInitialized = false;
var lastClickListenerRegistered = false;
var cachedSdk = null;
var listeners = [];
var cachedSnapshot = {
	support: isNativePushSupported() ? "native" : "web-unsupported",
	initialized: false,
	permissionGranted: false,
	optedIn: false,
	subscriptionId: null
};
function isNativePushSupported() {
	try {
		return Capacitor.isNativePlatform();
	} catch {
		return false;
	}
}
function isSafeHttpsUrl(rawUrl) {
	try {
		return new URL(rawUrl).protocol === "https:";
	} catch {
		return false;
	}
}
async function loadOneSignalSdk() {
	if (!isNativePushSupported()) return null;
	if (cachedSdk) return cachedSdk;
	try {
		const mod = await __vitePreload(() => import("./dist-B7u8o1YK.js").then((m) => /* @__PURE__ */ __toESM(m.default, 1)), __vite__mapDeps([16,17]));
		cachedSdk = mod.default && typeof mod.default.initialize === "function" ? mod.default : typeof mod.initialize === "function" ? mod : null;
		return cachedSdk;
	} catch {
		return null;
	}
}
function emitSnapshot(next) {
	cachedSnapshot = next;
	for (const listener of listeners) listener(next);
}
function subscribePushStatus(listener) {
	listeners.push(listener);
	listener(cachedSnapshot);
	return () => {
		listeners = listeners.filter((item) => item !== listener);
	};
}
async function refreshPushStatus() {
	const sdk = await loadOneSignalSdk();
	if (!sdk) {
		const snapshot = {
			support: isNativePushSupported() ? "native" : "web-unsupported",
			initialized: false,
			permissionGranted: false,
			optedIn: false,
			subscriptionId: null
		};
		emitSnapshot(snapshot);
		return snapshot;
	}
	try {
		const [permissionGranted, optedIn, subscriptionId] = await Promise.all([
			sdk.Notifications.getPermissionAsync(),
			sdk.User.pushSubscription.getOptedInAsync(),
			sdk.User.pushSubscription.getIdAsync()
		]);
		const snapshot = {
			support: "native",
			initialized: isInitialized,
			permissionGranted: Boolean(permissionGranted),
			optedIn: Boolean(optedIn),
			subscriptionId: subscriptionId ?? null
		};
		emitSnapshot(snapshot);
		return snapshot;
	} catch {
		return cachedSnapshot;
	}
}
function handleNotificationClick(event) {
	const targetUrl = event?.result?.url;
	if (typeof targetUrl === "string" && targetUrl.trim() && isSafeHttpsUrl(targetUrl.trim())) {
		const anchor = document.createElement("a");
		anchor.href = targetUrl.trim();
		anchor.target = "_blank";
		anchor.rel = "noopener noreferrer";
		anchor.click();
	}
}
async function initializeOneSignal() {
	const sdk = await loadOneSignalSdk();
	if (!sdk || false) return refreshPushStatus();
	if (!isInitialized) try {
		sdk.initialize(ONESIGNAL_APP_ID);
		isInitialized = true;
		if (!lastClickListenerRegistered) {
			sdk.Notifications.addEventListener("click", handleNotificationClick);
			sdk.Notifications.addEventListener("permissionChange", () => {
				refreshPushStatus();
			});
			sdk.User.pushSubscription.addEventListener("change", () => {
				refreshPushStatus();
			});
			lastClickListenerRegistered = true;
		}
	} catch {
		isInitialized = false;
	}
	return refreshPushStatus();
}
async function setPushOptIn(enabled) {
	const sdk = await loadOneSignalSdk();
	if (!sdk) return refreshPushStatus();
	if (!isInitialized) await initializeOneSignal();
	try {
		if (enabled) {
			if (!await sdk.Notifications.getPermissionAsync()) await sdk.Notifications.requestPermission(true);
			sdk.User.pushSubscription.optIn();
		} else sdk.User.pushSubscription.optOut();
	} catch {}
	return refreshPushStatus();
}
// src/App.tsx
var AnalyticsPage = (0, import_react.lazy)(() => __vitePreload(() => import("./AnalyticsPage-CrvRnl6V.js").then((m) => ({ default: m.AnalyticsPage })), __vite__mapDeps([18,17,19,20,21,22,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])));
var ExamWorkspace = (0, import_react.lazy)(() => __vitePreload(() => import("./ExamWorkspace-BW7Gq7UU.js").then((m) => ({ default: m.ExamWorkspace })), __vite__mapDeps([23,17,19,24,21,25,22,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])));
var LegislationLibraryPage = (0, import_react.lazy)(() => __vitePreload(() => import("./LegislationLibraryPage-zzXOsKYN.js").then((m) => ({ default: m.LegislationLibraryPage })), __vite__mapDeps([26,17,19,24,21,27,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,28,25])));
var ReportQuestionPage = (0, import_react.lazy)(() => __vitePreload(() => import("./ReportQuestionPage-BrUwlG5b.js").then((m) => ({ default: m.ReportQuestionPage })), __vite__mapDeps([29,17,19,21,24,27,20,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])));
function SectionLoader() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-[50vh] flex flex-col items-center justify-center gap-3 px-4 py-12 text-slate-500 dark:text-slate-400",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-7 h-7 rounded-full border-3 border-slate-200 dark:border-slate-700 border-t-[#0F2942] dark:border-t-sky-400 animate-spin",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-medium",
			children: "İçerik yükleniyor..."
		})]
	});
}
var DARK_MODE_STORAGE_KEY = "mulkiye_dark_mode_v1";
function App() {
	const [activeSection, setActiveSection] = (0, import_react.useState)("overview");
	const [legislationFilter, setLegislationFilter] = (0, import_react.useState)("ALL");
	const [legislationNonce, setLegislationNonce] = (0, import_react.useState)(0);
	const [activeExamConfig, setActiveExamConfig] = (0, import_react.useState)(null);
	const [reportedQuestionDraft, setReportedQuestionDraft] = (0, import_react.useState)(null);
	const [savedResults, setSavedResults] = (0, import_react.useState)(() => loadSavedResults());
	const [proStatus, setProStatus] = (0, import_react.useState)({
		active: false,
		entitlement: null,
		serverConfigured: null,
		checkedAt: ""
	});
	const [showProModal, setShowProModal] = (0, import_react.useState)(false);
	const [proModalHint, setProModalHint] = (0, import_react.useState)(null);
	const [pushStatus, setPushStatus] = (0, import_react.useState)({
		support: "web-unsupported",
		initialized: false,
		permissionGranted: false,
		optedIn: false,
		subscriptionId: null
	});
	const [pushNotice, setPushNotice] = (0, import_react.useState)(null);
	const [isDark, setIsDark] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem(DARK_MODE_STORAGE_KEY) === "true";
		} catch {
			return false;
		}
	});
	(0, import_react.useEffect)(() => {
		let active = true;
		refreshProStatus().then((status) => {
			if (active) setProStatus(status);
		});
		return () => {
			active = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const unsubscribe = subscribePushStatus(setPushStatus);
		const timer = window.setTimeout(() => {
			initializeOneSignal();
		}, 1500);
		return () => {
			window.clearTimeout(timer);
			unsubscribe();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!pushNotice) return;
		const timer = window.setTimeout(() => setPushNotice(null), 3500);
		return () => window.clearTimeout(timer);
	}, [pushNotice]);
	(0, import_react.useEffect)(() => {
		document.documentElement.classList.toggle("dark", isDark);
		try {
			localStorage.setItem(DARK_MODE_STORAGE_KEY, String(isDark));
		} catch {}
	}, [isDark]);
	(0, import_react.useEffect)(() => {
		const isEditable = (target) => {
			if (!(target instanceof HTMLElement)) return false;
			const tag = target.tagName;
			return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
		};
		const handleContextMenu = (e) => {
			if (!isEditable(e.target)) e.preventDefault();
		};
		const handleCopyOrCut = (e) => {
			if (!isEditable(e.target)) e.preventDefault();
		};
		const handleDragStart = (e) => {
			if (!isEditable(e.target)) e.preventDefault();
		};
		const handleKeyDown = (e) => {
			const key = e.key.toLowerCase();
			if (e.key === "PrintScreen") {
				e.preventDefault();
				if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") navigator.clipboard.writeText("").catch(() => void 0);
				return;
			}
			if ((e.ctrlKey || e.metaKey) && (key === "p" || key === "s" || key === "u")) {
				e.preventDefault();
				return;
			}
			if ((e.ctrlKey || e.metaKey) && e.shiftKey && key === "s") e.preventDefault();
		};
		document.addEventListener("contextmenu", handleContextMenu);
		document.addEventListener("copy", handleCopyOrCut);
		document.addEventListener("cut", handleCopyOrCut);
		document.addEventListener("dragstart", handleDragStart);
		window.addEventListener("keydown", handleKeyDown, { capture: true });
		return () => {
			document.removeEventListener("contextmenu", handleContextMenu);
			document.removeEventListener("copy", handleCopyOrCut);
			document.removeEventListener("cut", handleCopyOrCut);
			document.removeEventListener("dragstart", handleDragStart);
			window.removeEventListener("keydown", handleKeyDown, { capture: true });
		};
	}, []);
	const handleNavigate = (section) => {
		setActiveSection(section);
		if (section === "legislation") {
			setLegislationFilter("ALL");
			setLegislationNonce((n) => n + 1);
		}
		if (section === "report") setReportedQuestionDraft(null);
		if (section !== "exam") window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const isProLocked = !proStatus.active;
	const handleOpenProModal = (0, import_react.useCallback)((hint) => {
		setProModalHint(hint ?? null);
		setShowProModal(true);
	}, []);
	const handleStartExam = (0, import_react.useCallback)((config) => {
		if (isProLocked && config.testPackId && !isFreePreviewPackId(config.testPackId)) {
			handleOpenProModal("Bu test / deneme Makama Doğru Pro üyeliği ile açılır.");
			return;
		}
		setActiveExamConfig({ ...config });
		setActiveSection("exam");
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	}, [isProLocked, handleOpenProModal]);
	const handleOpenSubjectResources = (subjectId) => {
		setLegislationFilter(subjectId);
		setLegislationNonce((n) => n + 1);
		setActiveSection("legislation");
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const handleReportFromExam = (question) => {
		setReportedQuestionDraft(question);
		setActiveSection("report");
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const handleCompleteExam = (result) => {
		const updated = saveExamResult(result);
		setSavedResults(updated);
	};
	const handleClearHistory = () => {
		clearAllResults();
		setSavedResults([]);
	};
	const keepExamMounted = activeSection === "exam" || activeSection === "report" && activeExamConfig !== null;
	const handleTogglePush = (0, import_react.useCallback)(async () => {
		if (pushStatus.support !== "native") {
			setPushNotice("Anlık bildirimler Android uygulamasında aktif olarak çalışır.");
			return;
		}
		const nextEnabled = !(pushStatus.permissionGranted && pushStatus.optedIn);
		const updated = await setPushOptIn(nextEnabled);
		if (nextEnabled) setPushNotice(updated.permissionGranted && updated.optedIn ? "Bildirimler açıldı." : "Bildirim izni verilmedi. Cihaz ayarlarından açabilirsiniz.");
		else setPushNotice("Bildirimler kapatıldı.");
	}, [pushStatus]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {
				activeSection,
				onNavigate: handleNavigate,
				isDark,
				onToggleDark: () => setIsDark((d) => !d),
				isProActive: proStatus.active,
				onOpenProModal: () => handleOpenProModal(),
				isPushEnabled: pushStatus.permissionGranted && pushStatus.optedIn,
				onTogglePush: () => {
					handleTogglePush();
				}
			}),
			pushNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				"aria-live": "polite",
				className: "fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-[#0F2942] dark:bg-slate-800 text-white text-xs sm:text-sm font-medium border border-slate-700/60 shadow-lg max-w-[90vw] text-center",
				children: pushNotice
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 min-w-0 w-full",
				children: [
					activeSection === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OverviewPage, {
						onStartExam: handleStartExam,
						onOpenSubjectResources: handleOpenSubjectResources,
						onNavigateAnalytics: () => handleNavigate("analytics"),
						savedResults,
						isProLocked,
						isProActive: proStatus.active,
						onOpenProModal: handleOpenProModal
					}),
					activeSection === "legislation" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
						fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLoader, {}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LegislationLibraryPage, {
							initialSubjectFilter: legislationFilter,
							filterNonce: legislationNonce,
							isProLocked,
							onOpenProModal: handleOpenProModal,
							onStartExam: handleStartExam
						})
					}),
					keepExamMounted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: activeSection === "exam" ? "block" : "hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
							fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLoader, {}),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExamWorkspace, {
								activeConfig: activeExamConfig,
								onStartExam: handleStartExam,
								onExitExam: () => {
									setActiveExamConfig(null);
									setActiveSection("overview");
								},
								onCompleteExam: handleCompleteExam,
								onReportQuestion: handleReportFromExam,
								savedResults,
								isProLocked,
								onOpenProModal: handleOpenProModal
							})
						})
					}),
					activeSection === "analytics" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
						fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLoader, {}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnalyticsPage, {
							savedResults,
							onClearHistory: handleClearHistory,
							onStartExam: handleStartExam
						})
					}),
					activeSection === "contact" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactPage, {}),
					activeSection === "report" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
						fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLoader, {}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportQuestionPage, {
							prefilledQuestion: reportedQuestionDraft,
							hasActiveExam: activeExamConfig !== null,
							onBackToExam: () => {
								setActiveSection("exam");
								window.scrollTo({
									top: 0,
									behavior: "smooth"
								});
							},
							onClearPrefill: () => setReportedQuestionDraft(null),
							onNavigate: handleNavigate
						})
					}),
					activeSection === "privacy" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrivacyLegalPage, { onNavigate: handleNavigate })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-4 text-xs text-slate-500 dark:text-slate-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/assets/logo-emblem.png",
								alt: "Makama Doğru logosu",
								className: "w-9 h-9 rounded-full object-contain shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-0.5 min-w-0 break-words",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-slate-700 dark:text-slate-200",
									children: "Makama Doğru · Kaymakamlık Sınavı Hazırlık Platformu"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "38 Genel Yetenek ve Genel Kültür · 82 Alan Bilgisi · Toplam 120 Soru" })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-x-5 gap-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleNavigate("overview"),
									className: "hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap",
									children: "Ana Sayfa"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleNavigate("legislation"),
									className: "hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap",
									children: "PDF ve Kartlar"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleNavigate("analytics"),
									className: "hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap",
									children: "Analiz ve Tekrar"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleNavigate("report"),
									className: "hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap",
									children: "Hatalı Soru Bildir"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleNavigate("privacy"),
									className: "hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap",
									children: "Gizlilik ve Yasal Uyarı"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleNavigate("contact"),
									className: "hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap",
									children: "Bize Ulaşın"
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "pt-3 border-t border-slate-200/80 dark:border-slate-800 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 break-words",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-semibold text-slate-600 dark:text-slate-300",
								children: "Yasal Uyarı:"
							}),
							" ",
							"Makama Doğru bağımsız bir bireysel çalışma ve eğitim ortamıdır; T.C. İçişleri Bakanlığı, ÖSYM veya herhangi bir resmî devlet kurumuyla hiçbir bağı, ortaklığı ya da temsili yoktur. Mevzuat metinlerinin güncel ve bağlayıcı hâli için Resmî Gazete ve Cumhurbaşkanlığı Mevzuat Bilgi Sistemi esas alınmalıdır."
						]
					})]
				})
			}),
			showProModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProSubscriptionModal, {
				status: proStatus,
				reasonHint: proModalHint,
				onStatusChange: setProStatus,
				onClose: () => {
					setShowProModal(false);
					setProModalHint(null);
				}
			})
		]
	});
}
// src/main.tsx
var AppErrorBoundary = class extends import_react.Component {
	constructor(..._args) {
		super(..._args);
		this.state = {
			hasError: false,
			errorMessage: ""
		};
	}
	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			errorMessage: error?.message || "Beklenmeyen bir hata oluştu."
		};
	}
	componentDidCatch(error, info) {
		console.error("Makama Doğru runtime error:", error, info);
	}
	render() {
		if (this.state.hasError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 text-slate-900 dark:text-slate-100",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-lg font-bold text-[#0F2942] dark:text-sky-200",
						children: "Makama Doğru açılamadı"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-slate-600 dark:text-slate-300 leading-relaxed",
						children: "Uygulama başlatılırken beklenmeyen bir sorun oluştu. Lütfen yeniden deneyin."
					}),
					this.state.errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg p-3 break-words",
						children: this.state.errorMessage
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => window.location.reload(),
						className: "w-full rounded-lg bg-[#0F2942] hover:bg-[#163a5c] text-white text-sm font-semibold py-2.5 px-4 cursor-pointer",
						children: "Yeniden Dene"
					})
				]
			})
		});
		return this.props.children;
	}
};
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppErrorBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}) }));
export { BookOpen as S, Lock as _, formatDurationClock as a, CircleCheck as b, SUBJECTS as c, getPdfsBySubject as d, sendViaResend as f, RotateCcw as g, Send as h, evaluateExamSession as i, SUBJECT_MAP as l, ShieldCheck as m, __vitePreload as n, formatTurkishDate as o, X as p, collectWrongQuestionIds as r, EXAM_TOTALS as s, WebPlugin as t, LEGISLATION_PDFS as u, LoaderCircle as v, ChartColumn as x, Flag as y };
