const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/dist-B7u8o1YK.js","assets/rolldown-runtime-C78Zp_UF.js"])))=>i.map(i=>d[i]);
import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { n as require_client, r as require_react, t as require_jsx_runtime } from "./vendor-react-CkmXO987.js";
import { n as ANAYASA_2709_TEST_PACKS, t as ALL_2709_QUESTIONS } from "./data-q-anayasa2709-PjnkdHpB.js";
import { n as ANAYASA_KARMA_TEST_PACKS, t as ALL_ANAYASA_KARMA_QUESTIONS } from "./data-q-anayasaKarma-CD-2NW05.js";
import { a as ALL_SOSYO_EKONOMIK_QUESTIONS, c as IL_IDARESI_5442_TEST_PACKS, i as INKILAP_TEST_PACKS, n as TURKCE_TEST_PACKS, o as SOSYO_EKONOMIK_TEST_PACKS, r as ALL_INKILAP_QUESTIONS, s as ALL_5442_QUESTIONS, t as ALL_TURKCE_QUESTIONS } from "./data-q-gygk-C2gP7fHn.js";
import { n as ALL_IDARE13_TEST_PACKS, r as IDARE_LAW_TEST_PACKS_BY_CODE, t as ALL_IDARE13_QUESTIONS } from "./data-q-idare-c-sK-KVnca.js";
import { n as ALL_MAHALLI7_TEST_PACKS, r as MAHALLI_LAW_TEST_PACKS_BY_CODE, t as ALL_MAHALLI7_QUESTIONS } from "./data-q-mahalli-b-CzKlGx_R.js";
import { n as ALL_ANAYASA10_TEST_PACKS, r as ANAYASA_LAW_TEST_PACKS_BY_CODE, t as ALL_ANAYASA10_QUESTIONS } from "./data-q-anayasa10-DmlcqvUg.js";
import { n as ALL_IDARI_YAPI_TEST_PACKS, r as IDARI_YAPI_LAW_TEST_PACKS_BY_CODE, t as ALL_IDARI_YAPI_QUESTIONS } from "./data-q-idariyapi-b-DT0oIXxi.js";
import { i as DEMOKRATIKLESME_KARMA_TEST_PACKS, n as ALL_DEMOKRATIKLESME_TEST_PACKS, r as DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE, t as ALL_DEMOKRATIKLESME_QUESTIONS } from "./data-q-demokratiklesme-D4FGcK7i.js";
import { n as ALL_EKONOMI_TEST_PACKS, r as EKONOMI_LAW_TEST_PACKS_BY_CODE, t as ALL_EKONOMI_QUESTIONS } from "./data-q-ekonomi-qx1WgaTl.js";
import { n as BASE_GENEL_DENEME_PACKS, r as GENEL_DENEME_PACKS, t as ALL_GENEL_DENEME_QUESTIONS } from "./data-q-deneme-2-_X2YdkVA.js";
import { n as ANAYASA_FLASHCARDS, r as ANAYASA_LAWS_META, t as getDedicatedFlashcardsByLawCode } from "./data-flashcards-BSeHgRGi.js";
import { n as GlobalWorkerOptions, r as getDocument, t as pdf_worker_min_default } from "./vendor-pdfjs-XmJQp_jH.js";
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
// node_modules/lucide-react/dist/esm/shared/src/utils.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
var toPascalCase = (string) => {
	const camelCase = toCamelCase(string);
	return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
var hasA11yProp = (props) => {
	for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
};
// node_modules/lucide-react/dist/esm/defaultAttributes.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
// node_modules/lucide-react/dist/esm/Icon.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Icon = (0, import_react.forwardRef)(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => (0, import_react.createElement)("svg", {
	ref,
	...defaultAttributes,
	width: size,
	height: size,
	stroke: color,
	strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
	className: mergeClasses("lucide", className),
	...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
	...rest
}, [...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)), ...Array.isArray(children) ? children : [children]]));
// node_modules/lucide-react/dist/esm/createLucideIcon.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var createLucideIcon = (iconName, iconNode) => {
	const Component = (0, import_react.forwardRef)(({ className, ...props }, ref) => (0, import_react.createElement)(Icon, {
		ref,
		iconNode,
		className: mergeClasses(`lucide-${toKebabCase(toPascalCase(iconName))}`, `lucide-${iconName}`, className),
		...props
	}));
	Component.displayName = toPascalCase(iconName);
	return Component;
};
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowLeft = createLucideIcon("arrow-left", [["path", {
	d: "m12 19-7-7 7-7",
	key: "1l729n"
}], ["path", {
	d: "M19 12H5",
	key: "x3x0zl"
}]]);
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
var ChevronLeft = createLucideIcon("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronRight = createLucideIcon("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]);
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
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Clock = createLucideIcon("clock", [["path", {
	d: "M12 6v6l4 2",
	key: "mmk7yg"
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
var Download = createLucideIcon("download", [
	["path", {
		d: "M12 15V3",
		key: "m9g1x1"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["path", {
		d: "m7 10 5 5 5-5",
		key: "brsn70"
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
var Eye = createLucideIcon("eye", [["path", {
	d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
	key: "1nclc0"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileText = createLucideIcon("file-text", [
	["path", {
		d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
		key: "1rqfz7"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M10 9H8",
		key: "b1mrlr"
	}],
	["path", {
		d: "M16 13H8",
		key: "t4e002"
	}],
	["path", {
		d: "M16 17H8",
		key: "z1uh3a"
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
var Layers = createLucideIcon("layers", [
	["path", {
		d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
		key: "zw3jo"
	}],
	["path", {
		d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
		key: "1wduqc"
	}],
	["path", {
		d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
		key: "kqbvx6"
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
var Maximize2 = createLucideIcon("maximize-2", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "m21 3-7 7",
		key: "1l2asr"
	}],
	["path", {
		d: "m3 21 7-7",
		key: "tjx5ai"
	}],
	["path", {
		d: "M9 21H3v-6",
		key: "wtvkvv"
	}]
]);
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
var Minimize2 = createLucideIcon("minimize-2", [
	["path", {
		d: "m14 10 7-7",
		key: "oa77jy"
	}],
	["path", {
		d: "M20 10h-6V4",
		key: "mjg0md"
	}],
	["path", {
		d: "m3 21 7-7",
		key: "tjx5ai"
	}],
	["path", {
		d: "M4 14h6v6",
		key: "rmj7iw"
	}]
]);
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
var Play = createLucideIcon("play", [["path", {
	d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
	key: "10ikf1"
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
var Search = createLucideIcon("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]);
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
var Shuffle = createLucideIcon("shuffle", [
	["path", {
		d: "m18 14 4 4-4 4",
		key: "10pe0f"
	}],
	["path", {
		d: "m18 2 4 4-4 4",
		key: "pucp1d"
	}],
	["path", {
		d: "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",
		key: "1ailkh"
	}],
	["path", {
		d: "M2 6h1.972a4 4 0 0 1 3.6 2.2",
		key: "km57vx"
	}],
	["path", {
		d: "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",
		key: "os18l9"
	}]
]);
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
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Trash2 = createLucideIcon("trash-2", [
	["path", {
		d: "M10 11v6",
		key: "nco0om"
	}],
	["path", {
		d: "M14 11v6",
		key: "outv1u"
	}],
	["path", {
		d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
		key: "miytrc"
	}],
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
		key: "e791ji"
	}]
]);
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
// src/utils/packDifficulty.ts
var import_client = require_client();
/**
* Classifies any test pack into either 'kolay' (Kolay Seviye) or 'kaymakamlik' (Kaymakamlık / İleri Düzey).
*
* - For 2709 Anayasa: Tests 21–29 are the only packs containing 'Temel' level recall questions (temel > 0),
*   whereas Tests 01–20 and Test 30 consist exclusively of 'Orta' and 'İleri' level academic questions.
* - For all other laws: A pack is classified as 'kolay' only when 'Temel' questions outnumber 'İleri'
*   questions, make up at least 35% of the pack, and have concise introductory justifications (<= 180 chars avg).
*   Balanced or case-study heavy packs remain in 'kaymakamlik'.
*/
function getPackDifficultyStats(pack, lawCode) {
	const total = pack.questions.length;
	let temel = 0;
	let orta = 0;
	let ileri = 0;
	let explanationLenSum = 0;
	for (const q of pack.questions) {
		if (q.difficulty === "Temel") temel += 1;
		else if (q.difficulty === "Orta") orta += 1;
		else if (q.difficulty === "İleri") ileri += 1;
		explanationLenSum += q.explanation.length;
	}
	const avgExplanationLength = total > 0 ? Math.round(explanationLenSum / total) : 0;
	const isEasyTier = (lawCode ?? (pack.id.startsWith("anayasa-2709-") ? "2709" : "")) === "2709" ? temel > 0 : total > 0 && temel > ileri && temel / total >= .35 && avgExplanationLength <= 180;
	return {
		temel,
		orta,
		ileri,
		total,
		avgExplanationLength,
		tier: isEasyTier ? "kolay" : "kaymakamlik",
		isEasyTier,
		tierLabel: isEasyTier ? "Kolay Seviye" : "Kaymakamlık Düzeyi"
	};
}
function splitPacksByDifficulty(packs, lawCode) {
	const advancedPacks = [];
	const easyPacks = [];
	for (const pack of packs) if (getPackDifficultyStats(pack, lawCode).isEasyTier) easyPacks.push(pack);
	else advancedPacks.push(pack);
	return {
		advancedPacks,
		easyPacks
	};
}
// src/data/questions/gygk.ts
var GYGK_QUESTIONS = [
	{
		id: "turkce-01",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "Kamu yönetiminde kalıcı reformlar, yalnızca mevzuat metinlerini değiştirmekle değil; kurum içi alışkanlıkların \"kalıplarını kırmakla\" ve sahadaki uygulayıcıların \"elini taşın altına koymasıyla\" hayata geçirilebilir. Bu cümledeki tırnak içinde verilen sözlerin cümleye kattığı anlamlar aşağıdakilerin hangisinde sırasıyla doğru verilmiştir?",
		options: [
			"Yürürlükteki kanunları iptal etmek – hukuki yaptırıma katlanmak",
			"Yerleşik ve katılaşmış tutumları aşmak – sorumluluk ve risk üstlenerek harekete geçmek",
			"Bürokratik hiyerarşiyi ortadan kaldırmak – yetki devrini reddetmek",
			"Kurumsal belleği sıfırlamak – mali yükümlülükleri paylaşmak",
			"Klasik denetim yöntemlerini sertleştirmek – görev paylaşımından kaçınmak"
		],
		correctIndex: 1,
		explanation: "\"Kalıplarını kırmak\" yerleşik, alışılmış ve değişime direnen davranış biçimlerini aşmak anlamına gelir; \"elini taşın altına koymak\" ise zor bir süreçte bizzat sorumluluk ve risk üstlenerek katkı sunmayı ifade eder."
	},
	{
		id: "turkce-02",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?",
		options: [
			"Valilikçe yayımlanan genelgedeki hükümler yarınki koordinasyon toplantısında ele alınacak.",
			"Mademki komisyon raporu tamamlandı, öyleyse teklifi encümene sevk edebiliriz.",
			"Bölgedeki altyapı eksikliklerini giderebilmek için olağanüstü ödenek talep edildi.",
			"Yönetmelik değişikliği pekçok taşra biriminin çalışma usulünü doğrudan etkilemektedir.",
			"Cumhurbaşkanlığı kararnamesiyle kurulan ofislerin görev dağılımı yeniden belirlendi."
		],
		correctIndex: 3,
		explanation: "\"Pek çok\" belgisiz sıfatı TDK Yazım Kılavuzu uyarınca daima ayrı yazılır (\"pekçok\" bitişik yazımı yanlıştır); \"mademki\" kalıplaşmış bağlaç olduğu için bitişik, \"altyapı\" birleşik isim olarak bitişik yazılır.",
		legalBasis: "TDK Yazım Kılavuzu"
	},
	{
		id: "turkce-03",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "Aşağıdaki cümlelerin hangisinde büyük harflerin yazımı veya kesme işaretinin kullanımıyla ilgili bir yanlışlık yapılmıştır?",
		options: [
			"5442 sayılı İl İdaresi Kanunu’nun 11. maddesi valiye kolluk konusunda geniş yetkiler tanır.",
			"İçişleri Bakanlığına sunulan teftiş raporu ilgili daire başkanlığınca incelendi.",
			"Türkiye Büyük Millet Meclisinin 1 Ekim tarihli birleşiminde bütçe takvimi açıklandı.",
			"Resmi Gazete’de yayımlanan yönetmeliğin yürürlük tarihi ayrıca belirtilmemiştir.",
			"Danıştay İdari Dava Daireleri Kurulu’nun son içtihadı uygulamada birlik sağladı."
		],
		correctIndex: 4,
		explanation: "TDK Yazım Kılavuzu uyarınca kurum, kuruluş, kurul, birleşim, oturum ve iş yeri adlarına gelen ekler kesme işaretiyle ayrılmaz; \"Danıştay İdari Dava Daireleri Kurulunun\" şeklinde bitişik yazılmalıdır; kanun adlarına gelen ekler ise özel ad kapsamında kesme işaretiyle ayrılır (\"İl İdaresi Kanunu’nun\" doğrudur).",
		legalBasis: "TDK Yazım Kılavuzu"
	},
	{
		id: "turkce-04",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "Aşağıdaki cümlelerin hangisinde noktalama işaretlerinin kullanımıyla ilgili bir yanlışlık vardır?",
		options: [
			"Yeni düzenleme; belediyelerin imar yetkilerini, mali disiplin esaslarını ve denetim süreçlerini yeniden tanımladı.",
			"İlçe idare kurulu üyeleri şunlardır: Kaymakam, Yazı İşleri Müdürü, Malmüdürü ve diğer şube başkanları.",
			"Yönetim kurulu başkanın önerisini tartıştı, ancak oylamayı bir sonraki oturuma bıraktı.",
			"Anayasa Mahkemesi, Danıştay ve Sayıştay; kamu hukukunda farklı denetim işlevleri üstlenen organlardır.",
			"Mevzuat metinleri açık, anlaşılır ve tutarlı olursa; idari uygulamadaki tereddütler de kendiliğinden ortadan kalkar."
		],
		correctIndex: 4,
		explanation: "Şart ekinden (-sa/-se) sonra virgül veya noktalı virgül konmaz (\"olursa;\" kullanımı yanlıştır); diğer seçeneklerde sıralı cümleleri ayırmak için bağlaç öncesi virgül ve açıklama öncesi iki nokta doğru kullanılmıştır.",
		legalBasis: "TDK Noktalama İşaretleri"
	},
	{
		id: "turkce-05",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "Aşağıdaki cümlelerin hangisinde dil bilgisi (bağlaşıklık) kaynaklı bir anlatım bozukluğu vardır?",
		options: [
			"Toplantıda alınan kararların sahada eksiksiz uygulanması için tüm birimlere genelge gönderildi.",
			"Yeni düzenlemeyle hem merkezi idarenin denetim gücü artırıldı hem de yerel yönetimlerin mali özerkliği korundu.",
			"Müfettişlerin hazırladığı kapsamlı rapor, kurumdaki aksaklıkları açıkça ortaya koydu ve giderilmesini sağladı.",
			"Yatırım izleme birimi, projelerin ödenek durumunu aylık dönemler halinde düzenli olarak takip etmektedir.",
			"Kaymakamlık makamına yapılan başvuruların büyük bölümü yasal süresi içinde sonuçlandırıldı."
		],
		correctIndex: 2,
		explanation: "C seçeneğinde \"aksaklıkları açıkça ortaya koydu ve (aksaklıkların) giderilmesini sağladı\" biçiminde tamlayan eksikliği vardır; \"aksaklıkları\" nesnesi ikinci yüklemin isim tamlamasına tamlayan olamadığından anlatım bozukluğu oluşmuştur."
	},
	{
		id: "turkce-06",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 6,
		difficulty: "İleri",
		stem: "(I) Normlar hiyerarşisi yalnızca kuralların şekli üstünlüğünü gösteren soyut bir piramit değildir. (II) Aynı zamanda idarenin takdir yetkisinin hukuki sınırlarını belirleyen somut bir güvence mekanizmasıdır. (III) Nitekim alt düzeydeki bir düzenleyici işlem, dayandığı kanunun amacını aşan yeni bir sınırlama getiremez. (IV) Cumhuriyet döneminde idari teşkilatın modernleştirilmesi amacıyla yabancı uzmanlara çok sayıda rapor hazırlatılmıştır. (V) Bu çerçevede yönetmeliklerin kanuna uygunluğu, hukuk devleti ilkesinin ayrılmaz bir parçası olarak yargısal denetime tabidir.\nNumaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?",
		options: [
			"I",
			"II",
			"III",
			"IV",
			"V"
		],
		correctIndex: 3,
		explanation: "I, II, III ve V numaralı cümleler normlar hiyerarşisinin idari işlemler üzerindeki bağlayıcılığını ve yargısal denetimini işlemektedir; IV numaralı cümle ise tarihsel idari reform raporlarına geçerek paragrafın bütünlüğünü bozmaktadır."
	},
	{
		id: "turkce-07",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 7,
		difficulty: "İleri",
		stem: "\"İdari istikrarın sağlanamadığı bir sistemde, en kusursuz hazırlanmış kanun metinleri bile uygulayıcıların yorum farklılıkları arasında işlevini yitirmeye mahkûmdur.\" Bu cümleden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?",
		options: [
			"Kanunların teknik açıdan mükemmel olması, uygulamada ortaya çıkacak sorunları tek başına önleyemez.",
			"Uygulayıcıların yorum yetkisi tamamen kaldırılmadıkça idari istikrar tesis edilemez.",
			"İdari istikrar, yalnızca mevzuat metinlerinin sadeleştirilmesi yoluyla güçlendirilebilir.",
			"Yorum farklılıklarının ortaya çıkmasının tek nedeni kanun yapım tekniğindeki hatalardır.",
			"Mevzuat değişikliklerinin sıklığı, yargı kararlarının tutarlılığını doğrudan ortadan kaldırır."
		],
		correctIndex: 0,
		explanation: "Cümlede idari istikrar olmadığında \"en kusursuz hazırlanmış kanun metinlerinin bile\" yorum farkları arasında işlevini yitireceği vurgulanmaktadır; dolayısıyla iyi bir kanun metni tek başına uygulama başarısını garanti etmez."
	},
	{
		id: "turkce-08",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 8,
		difficulty: "İleri",
		stem: "Kamu görevlilerinin karar alma süreçlerinde yalnızca şekli hukuka uymaları yetmez; aynı zamanda hakkaniyet duygusunu gözetmeleri, yerel koşulların özgünlüğünü hesaba katmaları ve alınan kararın toplumsal maliyetini öngörmeleri beklenir. Zira kâğıt üzerinde hukuka uygun görünen bir tedbir, zamanlaması yanlış seçildiğinde telafisi güç mağduriyetlere yol açabilir. Bu parçada nitelikli bir kamu yöneticisiyle ilgili aşağıdakilerden hangisine değinilmemiştir?",
		options: [
			"Mevzuata biçimsel uygunlukla yetinmemesi gerektiğine",
			"Görev yaptığı bölgenin kendine özgü şartlarını değerlendirmesine",
			"Uygulanacak kararın doğuracağı toplumsal sonuçları önceden hesaplamasına",
			"Doğru kararı uygun zamanlama ile hayata geçirmesinin önemine",
			"Kurum içi hiyerarşik denetim raporlarını kamuya açık biçimde yayımlamasına"
		],
		correctIndex: 4,
		explanation: "Metinde şekli hukukla yetinmeme (A), yerel koşulları gözetme (B), toplumsal maliyeti öngörme (C) ve zamanlamanın önemi (D) vurgulanmıştır; denetim raporlarının kamuya yayımlanmasına dair bir ifade yer almamaktadır."
	},
	{
		id: "turkce-09",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 9,
		difficulty: "İleri",
		stem: "\"Taşra teşkilatındaki koordinasyon eksikliklerini gidermek amacıyla hazırlanan kapsamlı yönerge, ilgili bakanlık birimlerinin görüşleri alındıktan sonra valiliklere ivedilikle gönderildi.\"\nBu cümlenin ögeleri aşağıdakilerin hangisinde sırasıyla doğru verilmiştir?",
		options: [
			"Zarf tümleci – Özne – Dolaylı tümleç – Zarf tümleci – Yüklem",
			"Özne – Zarf tümleci – Dolaylı tümleç – Zarf tümleci – Yüklem",
			"Belirtisiz nesne – Zarf tümleci – Dolaylı tümleç – Yüklem",
			"Özne – Dolaylı tümleç – Zarf tümleci – Belirtili nesne – Yüklem",
			"Zarf tümleci – Özne – Zarf tümleci – Dolaylı tümleç – Yüklem"
		],
		correctIndex: 1,
		explanation: "Edilgen yüklem \"gönderildi\"; gönderilen ne? \"Taşra teşkilatındaki koordinasyon eksikliklerini gidermek amacıyla hazırlanan kapsamlı yönerge\" (sözde özne); ne zaman? \"ilgili bakanlık birimlerinin görüşleri alındıktan sonra\" (zarf tümleci); nereye? \"valiliklere\" (dolaylı tümleç); nasıl? \"ivedilikle\" (zarf tümleci)."
	},
	{
		id: "turkce-10",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 10,
		difficulty: "İleri",
		stem: "Aşağıdaki cümlelerin hangisinde \"ünlü düşmesi\", \"ünsüz benzeşmesi\" ve \"ünsüz yumuşaması\" ses olaylarının üçü de bir arada görülmektedir?",
		options: [
			"Kaymakamlık binasının girişindeki danışma masası vatandaşların işlerini kolaylaştırıyor.",
			"Kanun tasarısındaki ayrıntılar incelendikten sonra komisyon kararını açıklayacağız.",
			"İlçe merkezinden ayrılmadan önce muhtarlarla son durumu değerlendirdik.",
			"Sözleşmenin feshine ilişkin karar tebliğ edildiğinde itiraz süreci başlayacaktır.",
			"Yönetmelik hükmünün uygulanmasında ortaya çıkan tereddütler kısa sürede giderildi."
		],
		correctIndex: 1,
		explanation: "B seçeneğinde \"ayır-ıntı -> ayrıntı\" sözcüğünde ünlü düşmesi; \"incele-n-dik-ten\" sözcüğünde d -> t ünsüz benzeşmesi; \"açıkla-y-acak-ız -> açıklayacağız\" sözcüğünde k -> ğ ünsüz yumuşaması yer almaktadır."
	},
	{
		id: "turkce-11",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 11,
		difficulty: "İleri",
		stem: "\"Yürürlüğe giren yeni düzenleme, taşradaki yetki karmaşasını ortadan kaldırarak hizmetlerin daha hızlı sunulmasını hedefliyor.\"\nBu cümleyle ilgili aşağıdaki yargılardan hangisi yanlıştır?",
		options: [
			"Yapısı bakımından içinde fiilimsi bulunan girişik birleşik cümledir.",
			"Üç farklı fiilimsi türünün (isim-fiil, sıfat-fiil, zarf-fiil) tamamı kullanılmıştır.",
			"Yüklemi geçişli ve etken çatılı bir fiildir.",
			"\"Yürürlüğe\" sözcüğü yapım eki almış türemiş bir isimdir.",
			"Cümlede dolaylı tümleç (yer tamlayıcısı) bulunmaktadır."
		],
		correctIndex: 4,
		explanation: "\"giren\" sıfat-fiil, \"kaldırarak\" zarf-fiil, \"sunulmasını\" isim-fiildir (girişik birleşik cümle); yüklem \"hedefliyor\" etken ve geçişlidir (neyi hedefliyor? hizmetlerin daha hızlı sunulmasını -> belirtili nesne); cümlede -e/-de/-den hal ekli bir yer tamlayıcısı yoktur.",
		legalBasis: "Cümle Yapısı ve Fiilimsiler"
	},
	{
		id: "turkce-12",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 12,
		difficulty: "İleri",
		stem: "Bir kavramı tanımlamak, yalnızca onun sınırlarını daraltmak değil; onu benzerlerinden ayıran kurucu unsuru görünür kılmaktır. Ne var ki idari uygulamada kavramlar çoğu kez günlük dildeki gevşek çağrışımlarıyla kullanıldığından, yetki alanları birbirine karışmakta ve hukuki öngörülebilirlik zedelenmektedir. Bu parçadan aşağıdakilerden hangisine ulaşılamaz?",
		options: [
			"Doğru bir tanım, kavramın ayırt edici temel niteliğini ortaya çıkarır.",
			"İdari metinlerde terimlerin gündelik anlam kaymalarıyla kullanılması karmaşaya yol açar.",
			"Kavram belirsizliği, hukuki güvenlik ve öngörülebilirlik ilkesini olumsuz etkiler.",
			"Tanım yapmak, kavramı diğerlerinden ayırarak yetki sınırlarının netleşmesine katkı sağlar.",
			"Gündelik dildeki sözcüklerin tamamının mevzuat dilinden çıkarılması zorunludur."
		],
		correctIndex: 4,
		explanation: "Parçada kavramların gündelik dildeki gevşek çağrışımlarıyla kullanılmasının sorun doğurduğu belirtilmiştir; ancak gündelik dildeki tüm sözcüklerin mevzuattan çıkarılması gerektiği gibi mutlak bir yargı yer almamaktadır."
	},
	{
		id: "turkce-13",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 13,
		difficulty: "Orta",
		stem: "(I) Yerel demokrasinin güçlenmesi, yalnızca sandık dönemlerindeki seçmen katılımıyla ölçülemez. (II) Seçim aralıklarında kent sakinlerinin bütçe önceliklerine ve imar kararlarına söz söyleyebilmesi de demokratik meşruiyetin temelidir. (III) .... (IV) Aksi halde temsil mekanizması, yurttaşların gündelik ihtiyaçlarından koparak yalnızca teknik bir prosedüre dönüşür.\nBu parçada III numaralı yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?",
		options: [
			"Bu nedenle merkezi idarenin yerel yönetimler üzerindeki vesayet yetkisi tamamen kaldırılmalıdır.",
			"Katılımcı mekanizmaların süreklilik kazanması, yerel kararların toplumsal kabulünü de artırır.",
			"Belediyelerin gelir kaynaklarının artırılması yalnızca merkezi bütçe transferleriyle mümkündür.",
			"Nüfusu belirli bir sınırın altında kalan yerleşimlerde seçim süreleri uzatılmalıdır.",
			"Kentsel dönüşüm projeleri yürütülürken müteahhit firmalara mali destek sağlanmalıdır."
		],
		correctIndex: 1,
		explanation: "II. cümlede seçim aralıklarındaki yurttaş katılımı vurgulanmış, IV. cümlede ise \"Aksi halde temsil mekanizması yurttaş ihtiyaçlarından kopar\" denmiştir; dolayısıyla III. cümlede katılımcı mekanizmaların sürekliliğinin önemini vurgulayan B seçeneği akışı tamamlar."
	},
	{
		id: "turkce-14",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 14,
		difficulty: "İleri",
		stem: "Aşağıdaki cümlelerin hangisinde \"ki\" ekinin veya bağlacının yazımıyla ilgili bir yanlışlık yapılmıştır?",
		options: [
			"Tüzükteki eski ibareler yürürlükten kaldırıldığı halde uygulamadaki tereddütler sürmektedir.",
			"Öyle bir idari karar tesis edildi ki emsal dosyaların tamamı yeniden incelendi.",
			"Oysaki taşra birimlerinden gelen raporlar bu ihtimale aylar öncesinden işaret etmişti.",
			"Meclis tutanaklarında ki bu ayrıntı, hükmün amacını yorumlamada belirleyici oldu.",
			"Sizin sunumunuzdaki veriler güncel; yarınki oturumda bizimki de değerlendirilecektir."
		],
		correctIndex: 3,
		explanation: "\"Meclis tutanaklarındaki\" ifadesinde \"-ki\" bulunma hal ekinden (-da) sonra gelerek sıfat türeten ektir ve bitişik yazılmalıdır; D seçeneğinde ayrı yazılması yazım yanlışıdır.",
		legalBasis: "TDK Yazım Kılavuzu"
	},
	{
		id: "turkce-15",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 15,
		difficulty: "İleri",
		stem: "I. Ne var ki her dijitalleşme hamlesi, otomatik olarak şeffaflık ve hesap verebilirlik üretmez.\nII. Kamu kurumlarının elektronik ortama geçişi, işlem sürelerini kısaltarak yurttaş memnuniyetini belirgin biçimde artırmıştır.\nIII. Bu nedenle teknolojik dönüşümün, açık veri standartları ve bağımsız denetim mekanizmalarıyla desteklenmesi zorunludur.\nIV. Çünkü yalnızca basılı formların ekrana taşınması, arka plandaki takdir yetkisi keyfiliğini ortadan kaldırmaz.\nV. Aksine, algoritmik süreçler denetlenemediğinde karar mekanizmaları daha da görünmez hale gelebilir.\nYukarıdaki cümleler anlamlı bir bütün oluşturacak biçimde sıralandığında baştan dördüncü cümle hangisi olur?",
		options: [
			"I",
			"II",
			"III",
			"IV",
			"V"
		],
		correctIndex: 4,
		explanation: "Doğru sıralama II - I - IV - V - III şeklindedir: II olumlu giriş yapar; I \"Ne var ki\" ile sınırlılığı belirtir; IV \"Çünkü\" ile gerekçesini açıklar; V \"Aksine\" ile riski derinleştirir; III \"Bu nedenle\" ile sonucu bağlar. Baştan dördüncü cümle V olur."
	},
	{
		id: "turkce-16",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 16,
		difficulty: "Orta",
		stem: "Aşağıdaki cümlelerin hangisinde \"de/da\" bağlacı veya hal ekinin yazımıyla ilgili yanlışlık yapılmıştır?",
		options: [
			"İdare kurulu toplantısında bu husus da ayrıntılı biçimde tutanağa geçirildi.",
			"Yeni düzenleme, merkezde olduğu gibi ilçelerde de uygulama birliği sağlamayı amaçlıyor.",
			"Karşı oy yazısında belirtilen gerekçelerin çoğu nihai kararda yer almadı.",
			"Yönetmeliğin ek maddelerin de yer alan istisna hükümleri ayrıca incelendi.",
			"Bakanlık müfettişi denetim sırasında mali kayıtları da yerinde inceledi."
		],
		correctIndex: 3,
		explanation: "D seçeneğinde \"ek maddelerinde\" sözcüğündeki \"-de\" bulunma hal ekidir ve sözcüğe bitişik yazılmalıdır; ayrı yazılarak bağlaç gibi gösterilmesi yazım yanlışıdır.",
		legalBasis: "TDK Yazım Kılavuzu"
	},
	{
		id: "turkce-17",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 17,
		difficulty: "İleri",
		stem: "Bir ilde görev yapan beş kaymakam adayı (Arda, Beste, Can, Deniz, Emre) beş farklı birimde (Nüfus, Yazı İşleri, Malmüdürlüğü, Sosyal Yardımlaşma, KHGB) pazartesiden cumaya ardışık günlerde staj yapmaktadır.\n• Arda, Nüfus biriminde değildir ve Can’dan hemen sonraki gün staj yapmaktadır.\n• KHGB stajı Çarşamba günü gerçekleşmektedir.\n• Deniz, Malmüdürlüğünde Pazartesi günü staj yapmaktadır.\n• Beste, Yazı İşleri stajını Emre’den sonraki bir günde yapmaktadır.\n• Emre, KHGB biriminde staj yapmamaktadır.\nBuna göre Arda hangi birimde ve hangi gün staj yapmaktadır?",
		options: [
			"Nüfus – Salı",
			"KHGB – Çarşamba",
			"Sosyal Yardımlaşma – Çarşamba",
			"KHGB – Perşembe",
			"Sosyal Yardımlaşma – Salı"
		],
		correctIndex: 1,
		explanation: "Pazartesi Deniz (Malmüdürlüğü). Çarşamba KHGB. Arda Can’dan hemen sonraki gün olduğundan ikili ya Salı-Çarşamba ya Perşembe-Cuma olmalıdır. Emre KHGB’de değilse ve Beste Emre’den sonraki günde (Yazı İşleri) staj yapıyorsa: Beste Cuma günü olamazsa Perşembe/Cuma olabilir; eğer Can Salı, Arda Çarşamba (KHGB) olursa; kalan Emre Perşembe (Nüfus/Sosyal) ve Beste Cuma (Yazı İşleri) olur! Eğer Can Perşembe, Arda Cuma olsaydı Emre Salı, Beste Çarşamba olması gerekirdi ki Çarşamba KHGB’dir (Yazı İşleri olamaz). Dolayısıyla Arda kesinlikle Çarşamba günü KHGB birimindedir."
	},
	{
		id: "turkce-18",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 18,
		difficulty: "İleri",
		stem: "\"Hukuk devleti, yöneticilerin kişisel erdemine güvenmek yerine yetki kullanımını önceden bilinen ve denetlenebilen kurallara bağlayarak keyfiliği kurumsal olarak imkânsız kılar.\" Bu cümleyle anlatılmak istenen temel düşünce aşağıdakilerden hangisidir?",
		options: [
			"Kamu yöneticilerinin ahlaki nitelikleri hukuki düzenlemelerden daha belirleyicidir.",
			"Hukuk devleti, iyi niyete değil, öngörülebilir ve denetlenebilir kurumsal sınırlandırmalara dayanır.",
			"Yetki kullanımındaki esneklik, kriz dönemlerinde idari kararların etkinliğini artırır.",
			"Kurumsal denetim mekanizmaları yalnızca yargı organlarının iç işleyişini düzenler.",
			"Kanunların sık değiştirilmesi yöneticilerin sorumluluk duygusunu zayıflatır."
		],
		correctIndex: 1,
		explanation: "Cümle, kişisel erdeme (iyi niyete) güvenmek yerine önceden bilinen ve denetlenebilen kurallarla yetkinin sınırlandırılmasının hukuk devletinin temel güvencesi olduğunu vurgulamaktadır."
	},
	{
		id: "turkce-19",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 19,
		difficulty: "Orta",
		stem: "Aşağıdaki cümlelerin hangisinde \"hem nesnel yargı hem öznel değerlendirme\" bir arada yer almaktadır?",
		options: [
			"5393 sayılı Belediye Kanunu, 2005 yılında Resmi Gazete’de yayımlanarak yürürlüğe girmiştir.",
			"İl Özel İdaresi Kanunu’nda yapılan son değişiklikler, toplam on iki maddede düzenlenmiştir.",
			"On sekiz maddeden oluşan bu kapsamlı yönetmelik, taşradaki yetki belirsizliğini son derece başarılı biçimde çözmüştür.",
			"Toplantıya il merkezindeki tüm şube müdürleri ile yedi ilçe kaymakamı katılmıştır.",
			"Cumhurbaşkanlığı Teşkilatı Hakkında 1 No’lu Kararname 10 Temmuz 2018 tarihinde yayımlanmıştır."
		],
		correctIndex: 2,
		explanation: "C seçeneğinde yönetmeliğin \"on sekiz maddeden oluşması\" kanıtlanabilir nesnel bir veri iken, yetki belirsizliğini \"son derece başarılı biçimde çözmesi\" kişisel yargıya dayalı öznel bir değerlendirmedir."
	},
	{
		id: "turkce-20",
		subjectId: "turkce",
		category: "GYGK",
		numberInSubject: 20,
		difficulty: "İleri",
		stem: "Aşağıdaki cümlelerin hangisinde altı çizili / tırnak içindeki sözcüğün aldığı ek işlevce diğerlerinden farklıdır?",
		options: [
			"İdari yargıda \"süre\" aşımı ilk inceleme aşamasında re’sen gözetilir.",
			"Bölgedeki \"yazı\" işleri müdürlükleri yeni sisteme entegre edildi.",
			"Komisyonun hazırladığı \"seçim\" takvimi ilan tahtasına asıldı.",
			"Denetim raporundaki \"soru\" işaretleri ek açıklamayla giderildi.",
			"Kanun metnindeki \"dava\" kavramı geniş yorumlanmaya elverişlidir."
		],
		correctIndex: 4,
		explanation: "\"sür-e\", \"yaz-ı\", \"seç-im\" ve \"sor-u\" sözcükleri fiil kökünden türemiş (fiilden isim yapım eki almış) kelimelerdir; \"dava\" ise kök halinde basit bir isimdir."
	},
	{
		id: "inkilap-01",
		subjectId: "inkilap",
		category: "GYGK",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "Milli Mücadele hazırlık döneminde alınan aşağıdaki kararlardan hangisi ilk kez Erzurum Kongresi’nde benimsenmiş olup Sivas Kongresi’nde tüm yurdu kapsayacak şekilde genişletilmiştir?\nI. Manda ve himaye kabul olunamaz.\nII. Milli sınırlar içinde vatan bir bütündür, parçalanamaz.\nIII. Temsil Heyeti bütün vatanı temsil eder.\nYukarıdakilerden hangileri Erzurum’da yalnızca Doğu illeri adına oluşturulup Sivas Kongresi’nde ulusallaştırılan unsurlar arasında yer alır?",
		options: [
			"Yalnız I",
			"Yalnız II",
			"Yalnız III",
			"I ve II",
			"I, II ve III"
		],
		correctIndex: 2,
		explanation: "Erzurum Kongresi’nde \"manda ve himaye kabul olunamaz\" ve \"milli sınırlar içinde vatan bir bütündür\" ilkeleri zaten ulusal nitelikte kabul edilmişti; ancak Temsil Heyeti Erzurum’da yalnızca Doğu Anadolu adına 9 kişi olarak seçilmiş, Sivas Kongresi’nde üye sayısı artırılarak \"bütün vatanı temsil eder\" hale getirilmiştir."
	},
	{
		id: "inkilap-02",
		subjectId: "inkilap",
		category: "GYGK",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "1923–1930 yılları arasındaki çok partili hayata geçiş denemeleri ve siyasi gelişmelerle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Terakkiperver Cumhuriyet Fırkası, Cumhuriyet döneminin ilk muhalefet partisi olup programında \"ekonomide liberalizm\" ve \"dini inançlara saygı\" ilkelerine yer vermiştir.",
			"Şeyh Sait İsyanı sonrasında çıkarılan Takrir-i Sükun Kanunu ile İstiklal Mahkemeleri yeniden faaliyete geçirilmiştir.",
			"Serbest Cumhuriyet Fırkası, 1929 Dünya Ekonomik Bunalımı’nın etkileri sürerken ekonomide devletçiliği savunmak amacıyla Ali Fethi Okyar tarafından kurulmuştur.",
			"Terakkiperver Cumhuriyet Fırkası Bakanlar Kurulu kararıyla kapatılmıştır.",
			"Serbest Cumhuriyet Fırkası, rejime karşı unsurların parti içinde yoğunlaşması üzerine kurucusu tarafından feshedilmiştir."
		],
		correctIndex: 2,
		explanation: "Serbest Cumhuriyet Fırkası (1930) devletçiliği değil, serbest teşebbüsü ve ekonomik liberalizmi savunmuştur; Halk Fırkasının ekonomi politikalarını eleştirmek üzere kurulmuştur."
	},
	{
		id: "inkilap-03",
		subjectId: "inkilap",
		category: "GYGK",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "Lozan Barış Antlaşması’nda (24 Temmuz 1923) çözümlenen konularla ilgili aşağıdaki hükümlerden hangisi hatalıdır?",
		options: [
			"Kapitülasyonlar tüm mali, adli ve idari sonuçlarıyla birlikte kesin olarak kaldırılmıştır.",
			"İstanbul’daki Rumlar ile Batı Trakya’daki Türkler dışındaki Anadolu Rumları ve Yunanistan Türklerinin mübadelesi kararlaştırılmıştır.",
			"Boğazların her iki yakası askerden arındırılmış ve başkanı Türk olan Uluslararası Boğazlar Komisyonu kurulmuştur.",
			"Osmanlı dış borçları, Osmanlı Devleti’nden ayrılan devletler arasında paylaştırılmış; Türkiye payına düşen borcu taksitler halinde ödemeyi kabul etmiştir.",
			"Fener Rum Patrikhanesi’nin siyasi ve ekümenik yetkileri korunarak İstanbul dışına çıkarılmasına karar verilmiştir."
		],
		correctIndex: 4,
		explanation: "Lozan’da Fener Rum Patrikhanesi’nin İstanbul’da kalması kabul edilmiş, ancak tüm siyasi ve idari yetkileri kaldırılarak yalnızca dini işlerle sınırlı bir kurum statüsüne indirilmiştir.",
		legalBasis: "Lozan Barış Antlaşması (1923)"
	},
	{
		id: "inkilap-04",
		subjectId: "inkilap",
		category: "GYGK",
		numberInSubject: 4,
		difficulty: "Orta",
		stem: "Aşağıdaki hukuki ve idari düzenlemelerden hangisi I. TBMM (1920–1923) döneminde kabul edilmemiştir?",
		options: [
			"1921 Teşkilat-ı Esasiye Kanunu",
			"Saltanatın kaldırılmasına dair TBMM kararı",
			"İstiklal Marşı’nın Milli Marş olarak kabulü",
			"Hıyanet-i Vataniye Kanunu",
			"Cumhuriyetin ilanı"
		],
		correctIndex: 4,
		explanation: "I. TBMM 23 Nisan 1920 – 11 Ağustos 1923 tarihleri arasında görev yapmıştır; Cumhuriyetin ilanı (29 Ekim 1923) ise II. TBMM döneminde gerçekleştirilmiştir."
	},
	{
		id: "inkilap-05",
		subjectId: "inkilap",
		category: "GYGK",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "Atatürk dönemi (1923–1938) Türk dış politikası gelişmelerinin kronolojik sıralaması aşağıdakilerin hangisinde doğru verilmiştir?\nI. Türkiye’nin Milletler Cemiyetine üye olması\nII. Balkan Antantı’nın imzalanması\nIII. Montrö Boğazlar Sözleşmesi’nin imzalanması\nIV. Sadabat Paktı’nın imzalanması",
		options: [
			"I – II – III – IV",
			"II – I – III – IV",
			"I – III – II – IV",
			"III – I – II – IV",
			"I – II – IV – III"
		],
		correctIndex: 0,
		explanation: "Kronoloji: Türkiye’nin Milletler Cemiyetine üyeliği Temmuz 1932; Balkan Antantı 9 Şubat 1934; Montrö Boğazlar Sözleşmesi 20 Temmuz 1936; Sadabat Paktı 8 Temmuz 1937’dir."
	},
	{
		id: "sosyo_ekonomik-01",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "TÜİK işgücü istatistiklerinde 2021 yılından itibaren uluslararası standartlara uyum kapsamında öne çıkarılan \"atıl işgücü (geniş tanımlı işsizlik)\" göstergesi aşağıdaki bileşenlerden hangilerinin toplamının genişletilmiş işgücüne oranlanmasıyla elde edilir?",
		options: [
			"Dar tanımlı işsizler + kayıt dışı çalışanlar + emekliler",
			"Zamana bağlı eksik istihdam + işsizler + potansiyel işgücü",
			"Genç işsizler + ücretsiz aile işçileri + mevsimlik tarım işçileri",
			"Dar tanımlı işsizler + 15 yaş altı çalışanlar + kendi hesabına çalışanlar",
			"Kamu çalışanları + kısa çalışma ödeneği alanlar + iş aramayı bırakanlar"
		],
		correctIndex: 1,
		explanation: "TÜİK ve ILO tanımlarına göre atıl işgücü (bileşik işgücü atıllığı oranı); zamana bağlı eksik istihdamda bulunanlar, dar tanımlı işsizler ve potansiyel işgücünün (iş aramayıp çalışmaya hazır olanlar ile arayıp hemen başlayamayacak olanlar) toplamından hesaplanır.",
		legalBasis: "TÜİK Hanehalkı İşgücü Araştırması Metodolojisi"
	},
	{
		id: "sosyo_ekonomik-02",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "5449 sayılı Kanun ve 4 No’lu Cumhurbaşkanlığı Kararnamesi uyarınca kurulan Kalkınma Ajanslarının organları ve yapısıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Ajansların karar organı Yönetim Kurulu, danışma organı Kalkınma Kurulu, yürütme organı ise Genel Sekreterliktir.",
			"Tek ilden oluşan Düzey-2 bölgelerinde Yönetim Kurulu; vali, büyükşehir belediye başkanı (yoksa il belediye başkanı), il genel meclisi başkanı (büyükşehir olmayan illerde), sanayi/ticaret odası başkanları ve Kalkınma Kurulunca seçilecek özel kesim/STK temsilcilerinden oluşur.",
			"Birden fazla ilden oluşan bölgelerde Yönetim Kurulu başkanlığı ilk yıl valiler arasında alfabetik sırayla yapılır ve her yıl döner.",
			"Kalkınma Ajansları doğrudan kendi adlarına vergi ve resim koyma yetkisine sahiptir.",
			"Ajansların ulusal düzeydeki koordinasyonu Sanayi ve Teknoloji Bakanlığı tarafından yürütülür."
		],
		correctIndex: 3,
		explanation: "Kalkınma Ajansları kamu tüzel kişiliğini haiz olmakla birlikte vergi ve resim ihdas etme yetkisine sahip değildir; gelirleri merkezi bütçe aktarımları, AB/uluslararası fonlar ve il özel idaresi/belediye/oda bütçe paylarından oluşur.",
		legalBasis: "5449 Sayılı Kanun · 4 No’lu CBK"
	},
	{
		id: "sosyo_ekonomik-03",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "TÜİK tarafından 2023 yılında yayımlanmaya başlanan ve 6360 sayılı Kanun kaynaklı idari sınır değişiminin yarattığı kır-kent ayrımı sapmasını gidermek amacıyla Avrupa Birliği (DEGURBA) metodolojisine göre oluşturulan yeni Kent-Kır sınıflandırması hangi üç kategoriden oluşmaktadır?",
		options: [
			"Metropol – İl Merkezi – Köy",
			"Yoğun Kent – Orta Yoğun Kent – Kır",
			"Büyükşehir – Kasaba – Mezra",
			"Kentsel Mahalle – Yarı Kentsel Mahalle – Kırsal Mahalle",
			"Merkez İlçe – Taşra İlçe – Belde"
		],
		correctIndex: 1,
		explanation: "6360 sayılı Kanun sonrası 30 büyükşehirdeki köylerin mahalleye dönüşmesi idari kent oranını %93’ün üzerine çıkarmıştı. TÜİK, 1 km²’lik grid bazlı nüfus yoğunluğu esaslı DEGURBA metodolojisine geçerek yerleşimleri \"Yoğun Kent\", \"Orta Yoğun Kent\" ve \"Kır\" olarak üç sınıfta yayımlamaya başlamıştır.",
		legalBasis: "TÜİK Kent-Kır Nüfus İstatistikleri (DEGURBA)"
	},
	{
		id: "sosyo_ekonomik-04",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "Gelir dağılımı ve insani kalkınma göstergeleriyle ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"Lorenz Eğrisi: Nüfusun kümülatif yüzdeleri ile gelirin kümülatif yüzdeleri arasındaki ilişkiyi gösterir; 45 derecelik mutlak eşitlik doğrusundan uzaklaştıkça eşitsizlik artar.",
			"Gini Katsayısı: Lorenz eğrisi ile mutlak eşitlik doğrusu arasındaki alanın, mutlak eşitlik doğrusunun altında kalan toplam alana oranıdır.",
			"İnsani Gelişme Endeksi (İGE): Uzun ve sağlıklı yaşam (doğuşta yaşam beklentisi), bilgiye erişim (ortalama ve beklenen eğitim süresi) ve insanca yaşam standardı (satın alma gücü paritesine göre kişi başına GSYH/GSG) boyutlarını ölçer.",
			"P80/P20 Oranı: En yüksek gelire sahip %20’lik dilimin gelirinin en düşük gelire sahip %20’lik dilimin gelirine oranıdır.",
			"Engel Yasası: Hane geliri arttıkça gıda harcamalarının toplam bütçe içindeki mutlak tutarının azaldığını ve oranının yükseldiğini ifade eder."
		],
		correctIndex: 4,
		explanation: "Engel Yasası’na göre hane geliri arttıkça gıda harcamalarının mutlak tutarı artsa bile toplam harcamalar (gelir) içindeki oransal payı azalır."
	},
	{
		id: "sosyo_ekonomik-05",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "Türkiye’de bölgesel gelişmişlik farklarını azaltmak amacıyla 1 No’lu ve 4 No’lu Cumhurbaşkanlığı Kararnameleri çerçevesinde Sanayi ve Teknoloji Bakanlığına bağlı olarak faaliyet gösteren Bölge Kalkınma İdareleri ile kapsadıkları illere ilişkin aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"GAP Bölge Kalkınma İdaresi — Adıyaman, Batman, Diyarbakır, Gaziantep, Kilis, Mardin, Siirt, Şanlıurfa, Şırnak",
			"KOP Bölge Kalkınma İdaresi — Aksaray, Karaman, Konya, Niğde, Nevşehir, Yozgat, Kırıkkale, Kırşehir",
			"DOKAP Bölge Kalkınma İdaresi — Artvin, Bayburt, Giresun, Gümüşhane, Ordu, Rize, Samsun, Tokat, Trabzon, Amasya, Çorum",
			"DAP Bölge Kalkınma İdaresi — Ağrı, Ardahan, Bingöl, Bitlis, Elazığ, Erzincan, Erzurum, Hakkari, Iğdır, Kars, Malatya, Muş, Tunceli, Van, Sivas",
			"GAP Bölge Kalkınma İdaresi merkezi Ankara’dadır ve yalnızca tarımsal sulama projeleriyle yetkilidir."
		],
		correctIndex: 4,
		explanation: "GAP Bölge Kalkınma İdaresi Başkanlığı merkezi Şanlıurfa’dadır ve yalnızca tarımsal sulamayla sınırlı olmayıp enerji, sanayi, ulaştırma, eğitim ve sağlık gibi çok sektörlü entegre bölgesel kalkınma projelerini koordine eder.",
		legalBasis: "4 No’lu CBK Bölge Kalkınma İdareleri"
	},
	{
		id: "sosyo_ekonomik-06",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 6,
		difficulty: "Orta",
		stem: "Demografik dönüşüm kuramına göre Türkiye’nin mevcut nüfus yapısı ve \"demografik fırsat penceresi\" kavramıyla ilgili aşağıdaki ifadelerden hangisi doğrudur?",
		options: [
			"Çalışma çağındaki (15–64 yaş) nüfus oranının toplam nüfus içinde en yüksek seviyelerde seyrettiği ve toplam yaş bağımlılık oranının görece düşük olduğu dönem demografik fırsat penceresi olarak adlandırılır.",
			"Toplam doğurganlık hızının 2,10’un üzerine çıkması demografik fırsat penceresini sonsuza kadar açık tutar.",
			"Türkiye’de ortanca yaş son yirmi yılda düzenli olarak düşüş eğilimi göstermektedir.",
			"65 yaş ve üzeri nüfusun toplam nüfus içindeki oranı %4’ün altına inmiştir.",
			"Net göç hızı tüm illerde daima negatif yönde gerçekleşmektedir."
		],
		correctIndex: 0,
		explanation: "Doğurganlık hızındaki düşüşle çocuk bağımlılığı azalırken yaşlı nüfus payının henüz zirve yapmadığı ara evrede 15–64 yaş grubunun toplam nüfustaki payı yükselir; bu döneme \"demografik fırsat penceresi\" denir."
	},
	{
		id: "sosyo_ekonomik-07",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 7,
		difficulty: "İleri",
		stem: "Türkiye’nin dış ticaret ve cari işlemler dengesinin yapısal özellikleri incelendiğinde, imalat sanayi ihracatının sürdürülebilir yüksek katma değer üretebilmesinin önündeki temel yapısal kısıt aşağıdakilerden hangisidir?",
		options: [
			"İhracatın tamamının yalnızca tarım ürünlerinden oluşması",
			"Üretim ve ihracat yapısının yüksek oranda ara malı ve enerji ithalatına bağımlı olması",
			"Türkiye’nin hiçbir gümrük birliği veya serbest ticaret anlaşmasına taraf olmaması",
			"Hizmetler dengesinin sürekli büyük tutarlı açık vermesi",
			"İhracatta Avrupa Birliği ülkelerinin payının %5’in altında kalması"
		],
		correctIndex: 1,
		explanation: "Türkiye ekonomisinde sanayi üretimi ve ihracat arttıkça ara malı, hammadde ve enerji ithalatı da paralel biçimde yükselmektedir; yüksek ithal girdi bağımlılığı ve orta-düşük teknoloji yoğunluğu cari açığın yapısal nedenidir."
	},
	{
		id: "sosyo_ekonomik-08",
		subjectId: "sosyo_ekonomik",
		category: "GYGK",
		numberInSubject: 8,
		difficulty: "İleri",
		stem: "5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu çerçevesinde Türkiye’deki zorunlu sigortalılık statüleri (4/a, 4/b, 4/c) ile ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"4/a: Hizmet akdi ile bir veya birden fazla işveren tarafından çalıştırılanlar (eski SSK kapsamı)",
			"4/b: Köy ve mahalle muhtarları ile hizmet akdine bağlı olmaksızın kendi adına ve hesabına bağımsız çalışanlar (eski Bağ-Kur kapsamı)",
			"4/c: Kamu idarelerinde memur ve diğer kamu görevlisi statüsünde çalışanlar (eski Emekli Sandığı kapsamı)",
			"Genel Sağlık Sigortası (GSS): Türkiye’de ikamet eden vatandaşların belirli istisnalar dışında sağlık güvencesi şemsiyesine alınmasını öngörür.",
			"4/c kapsamındaki devlet memurları işsizlik sigortası primi öder ve işsizlik ödeneğinden yararlanır."
		],
		correctIndex: 4,
		explanation: "4447 sayılı İşsizlik Sigortası Kanunu kapsamı 4/a (işçi) sigortalılarını kapsar; 657 DMK’ya tabi devlet memurları (4/c) işsizlik sigortası kapsamı dışındadır ve işsizlik sigortası primi ödemezler.",
		legalBasis: "5510 Sayılı Kanun · 4447 Sayılı Kanun"
	},
	{
		id: "demokratiklesme-01",
		subjectId: "demokratiklesme",
		category: "GYGK",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 15. maddesi uyarınca savaş, seferberlik veya olağanüstü hallerde temel hak ve hürriyetlerin kullanılması kısmen veya tamamen durdurulabilse bile, aşağıdaki hak ve ilkelerden hangisine kesinlikle dokunulamaz (çekirdek alan)?\nI. Yaşama hakkı ve maddi/manevi varlığın bütünlüğü (savaş hukukuna uygun fiiller dışında)\nII. Kimsenin din, vicdan, düşünce ve kanaatlerini açıklamaya zorlanamaması\nIII. Suç ve cezaların geçmişe yürütülememesi ile masumiyet karinesi\nIV. Konut dokunulmazlığı ve yerleşme hürriyeti",
		options: [
			"I ve II",
			"I, II ve III",
			"II, III ve IV",
			"I, III ve IV",
			"I, II, III ve IV"
		],
		correctIndex: 1,
		explanation: "Anayasa m.15/2’deki çekirdek haklar: yaşama hakkı ve maddi/manevi varlığın bütünlüğü; din, vicdan, düşünce ve kanaatlerini açıklamaya zorlanamama ve suçlanamama; suç ve cezaların geçmişe yürütülememesi; suçluluğu mahkeme kararıyla saptanıncaya kadar kimsenin suçlu sayılamamasıdır. Konut dokunulmazlığı ve yerleşme hürriyeti çekirdek alanda değildir.",
		legalBasis: "1982 Anayasası m.15"
	},
	{
		id: "demokratiklesme-02",
		subjectId: "demokratiklesme",
		category: "GYGK",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "6328 sayılı Kamu Denetçiliği Kurumu (KDK) Kanunu’na göre aşağıdakilerden hangisi Kurumun görev alanı içine girer?",
		options: [
			"Cumhurbaşkanının tek başına yaptığı işlemler ile re’sen imzaladığı kararlar ve emirler",
			"Yasama yetkisinin kullanılmasına ilişkin işlemler",
			"Yargı yetkisinin kullanılmasına ilişkin kararlar",
			"Türk Silahlı Kuvvetlerinin sırf askeri nitelikteki faaliyetleri",
			"Merkezi idareye ve mahalli idarelere bağlı kurumların işlem, eylem ile tutum ve davranışlarının hukuka ve hakkaniyete uygunluğu"
		],
		correctIndex: 4,
		explanation: "6328 sayılı Kanun m.5 gereği KDK, idarenin her türlü eylem ve işlemleri ile tutum ve davranışlarını insan haklarına dayalı adalet anlayışı içinde hukuka ve hakkaniyete uygunluk yönünden inceler; ancak Cumhurbaşkanının tek başına yaptığı işlemler, yasama, yargı ve TSK’nın sırf askeri faaliyetleri görev alanı dışındadır.",
		legalBasis: "6328 Sayılı KDK Kanunu m.5"
	},
	{
		id: "demokratiklesme-03",
		subjectId: "demokratiklesme",
		category: "GYGK",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "6216 sayılı Kanun ve 1982 Anayasası m.148 uyarınca Anayasa Mahkemesine bireysel başvuru usulüyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Bireysel başvuru hakkı, Anayasada güvence altına alınmış temel hak ve özgürlüklerden AİHS ve Türkiye’nin taraf olduğu ek protokoller kapsamındaki herhangi birinin kamu gücü tarafından ihlal edildiği iddiasıyla kullanılabilir.",
			"Başvurunun incelenebilmesi için olağan idari ve yargısal kanun yollarının tamamının tüketilmiş olması gerekir.",
			"Yasama işlemleri ile düzenleyici idari işlemler aleyhine doğrudan bireysel başvuru yapılamaz.",
			"Bireysel başvuru, başvuru yollarının tüketildiği tarihten; başvuru yolu öngörülmemişse ihlalin öğrenildiği tarihten itibaren 30 gün içinde yapılır.",
			"AYM bireysel başvuru incelemesi sonunda ihlal tespit ederse, ihlale yol açan kanun hükmünü doğrudan iptal ederek Resmi Gazete’de yayımlar."
		],
		correctIndex: 4,
		explanation: "6216 sayılı Kanun m.50 uyarınca bireysel başvuru incelemesinde Bölüm, ihlalin mahkeme kararından kaynaklanması halinde yeniden yargılama yapılması için dosyayı ilgili mahkemeye gönderir veya tazminata hükmeder; bireysel başvuru yoluyla kanun iptali kararı verilmez.",
		legalBasis: "6216 Sayılı Kanun m.45, m.47, m.50"
	},
	{
		id: "demokratiklesme-04",
		subjectId: "demokratiklesme",
		category: "GYGK",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "4982 sayılı Bilgi Edinme Hakkı Kanunu ve 3071 sayılı Dilekçe Hakkının Kullanılmasına Dair Kanun hükümleri birlikte değerlendirildiğinde aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"4982 sayılı Kanuna göre kurumlar başvuruya kural olarak 15 iş günü içinde cevap verir; bilgi başka birimden sağlanacak veya görüş alınacaksa süre 30 iş gününe uzar ve durum ilk 15 iş günü içinde başvurana bildirilir.",
			"4982 sayılı Kanuna göre bilgi edinme istemi reddedilen başvuru sahibi, yargı yoluna başvurmadan önce kararın tebliğinden itibaren 15 gün içinde Bilgi Edinme Değerlendirme Kuruluna (BEDK) itiraz edebilir.",
			"3071 sayılı Kanuna göre yetkili makamlara verilen dilekçelerin sonucu hakkında dilekçe sahiplerine en geç 30 gün içinde gerekçeli olarak cevap verilir.",
			"3071 sayılı Kanuna göre Türkiye Büyük Millet Meclisine gönderilen dilekçelerin Dilekçe Komisyonunda incelenmesi ve karara bağlanması 60 gün içinde sonuçlandırılır.",
			"Yargı denetimi dışında kalan idari işlemler, 4982 sayılı Bilgi Edinme Hakkı Kanununun kapsamı içinde yer alır ve bilgiye açık tutulur."
		],
		correctIndex: 4,
		explanation: "4982 sayılı Kanun m.15 uyarınca yargı denetimi dışında kalan idari işlemlerden kişinin çalışma hayatını ve mesleki onurunu etkileyecek nitelikte olanlar kapsama dahil edilmiş olsa da, yargı denetimi dışındaki genel işlemler kural olarak bilgi edinme hakkı kapsamı dışındadır; özellikle devlet sırrı, istihbarat, idari ve adli soruşturma gizlilikleri kapsam dışıdır.",
		legalBasis: "4982 Sayılı Kanun m.11, m.14, m.15 · 3071 Sayılı Kanun m.7, m.8"
	},
	{
		id: "demokratiklesme-05",
		subjectId: "demokratiklesme",
		category: "GYGK",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "6701 sayılı Türkiye İnsan Hakları ve Eşitlik Kurumu (TİHEK) Kanunu ve Avrupa İnsan Hakları Sözleşmesi (AİHS) mekanizmalarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"TİHEK, işkence ve kötü muameleye karşı \"Ulusal Önleme Mekanizması\" görevini de yürütür ve alıkonulma yerlerini habersiz ziyaret edebilir.",
			"TİHEK bünyesinde insan hakları veya ayrımcılık yasağı ihlalleri kapsamında başvuruculara ve ihlali gerçekleştiren kamu kurumlarına idari para cezası uygulayabilir.",
			"15 No’lu Ek Protokol değişikliği sonrasında Avrupa İnsan Hakları Mahkemesine (AİHM) bireysel başvuru süresi, nihai iç hukuk kararının kesinleştiği tarihten itibaren 4 aydır.",
			"AİHM, başvurucunun önemli bir zarar görmediği (de minimis) başvuruları, insan haklarına saygı esası incelemeyi gerektirmedikçe kabul edilemez bulabilir.",
			"TİHEK Kurulunun 11 üyesinin tamamı Türkiye Büyük Millet Meclisi tarafından gizli oyla seçilir."
		],
		correctIndex: 4,
		explanation: "6701 sayılı Kanun m.10 (ve 703 s. KHK değişikliği) uyarınca TİHEK İnsan Hakları ve Eşitlik Kurulu üyeleri Cumhurbaşkanı tarafından atanır (TBMM tarafından seçilmez).",
		legalBasis: "6701 Sayılı TİHEK Kanunu m.9–10 · AİHS m.35"
	}
];
// src/data/questions/anayasa_idare.ts
var ANAYASA_IDARE_QUESTIONS = [
	{
		id: "anayasa-01",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 148. maddesi uyarınca Anayasa değişikliklerinin şekil bakımından Anayasa Mahkemesince denetlenmesine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Anayasa değişikliklerinin şekil bakımından denetimi; teklif ve oylama çoğunluğuna ve ivedilikle görüşülemeyeceği şartına uyulup uyulmadığı hususlarıyla sınırlıdır.",
			"Şekil bozukluğuna dayalı iptal davası yalnızca Cumhurbaşkanı veya Türkiye Büyük Millet Meclisi üyelerinin beşte biri (120 milletvekili) tarafından açılabilir.",
			"Anayasa değişikliğinin şekil bakımından iptali istemiyle dava açma süresi, değişikliğin Resmi Gazete’de yayımlandığı tarihten itibaren 10 gündür.",
			"Anayasa değişikliklerinin şekil bakımından denetimi somut norm denetimi (itiraz yolu) ile de ileri sürülebilir.",
			"Anayasa değişikliğinin şekil bakımından iptaline karar verilebilmesi için Anayasa Mahkemesi toplantısına katılan üyelerin üçte iki (2/3) oy çokluğu şarttır."
		],
		correctIndex: 3,
		explanation: "Anayasa m.148/2 uyarınca Anayasa değişiklikleri yalnızca soyut norm denetimi (iptal davası) yoluyla ve sadece şekil bakımından denetlenebilir; Anayasa değişikliklerine karşı somut norm denetimi (itiraz yolu) kapalıdır; ayrıca m.149 gereği iptal için toplantıya katılanların 2/3 oy çokluğu gerekir.",
		legalBasis: "1982 Anayasası m.148, m.149"
	},
	{
		id: "anayasa-02",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "1982 Anayasası’nda yer alan TBMM karar yeter sayılarıyla ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"Genel ve özel af ilanı: TBMM üye tamsayısının beşte üç (360) çoğunluğu",
			"Cumhurbaşkanı yardımcıları hakkında Yüce Divana sevk kararı: TBMM üye tamsayısının üçte iki (400) çoğunluğunun gizli oyu",
			"Cumhurbaşkanınca geri gönderilen bir kanunun TBMM tarafından aynen kabulü: Toplantıya katılanların salt çoğunluğu",
			"TBMM tarafından seçimlerin yenilenmesine karar verilmesi: TBMM üye tamsayısının beşte üç (360) çoğunluğu",
			"Olağan kanunların Genel Kurulda kabulü: Toplantıya katılanların salt çoğunluğu (ancak hiçbir halde 151’den az olamaz)"
		],
		correctIndex: 2,
		explanation: "2017 Anayasa değişikliği ile m.89 yeniden düzenlenmiştir; Cumhurbaşkanınca kısmen veya tamamen geri gönderilen kanunun TBMM tarafından aynen kabul edilebilmesi için toplantıya katılanların değil, TBMM üye tamsayısının salt çoğunluğu (301) gereklidir.",
		legalBasis: "1982 Anayasası m.87, m.89, m.96, m.106, m.116"
	},
	{
		id: "anayasa-03",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 84. ve 85. maddelerine göre milletvekilliğinin düşmesi usulüyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İstifa eden milletvekilinin milletvekilliğinin düşmesi, istifanın geçerli olduğu TBMM Başkanlık Divanınca tespit edildikten sonra Genel Kurulca kararlaştırılır.",
			"Milletvekilliğinin kesin hüküm giyme veya kısıtlanma halinde düşmesi, bu husustaki kesin mahkeme kararının Genel Kurula bildirilmesiyle gerçekleşir; ayrıca oylama yapılmaz.",
			"Milletvekilliğiyle bağdaşmayan bir görev veya hizmeti sürdürmekte ısrar eden milletvekilinin milletvekilliğinin düşmesine, yetkili komisyonun durumu belirten raporu üzerine Genel Kurul gizli oyla karar verir.",
			"Meclis çalışmalarına özürsüz veya izinsiz olarak bir ay içinde toplam beş birleşim günü katılmayan milletvekilinin düşmesine üye tamsayısının salt çoğunluğuyla (301) karar verilir.",
			"Devamsızlık nedeniyle düşme kararına karşı yalnızca ilgili milletvekili, kararın Resmi Gazete’de yayımlandığı tarihten itibaren 15 gün içinde Anayasa Mahkemesine iptal başvurusu yapabilir."
		],
		correctIndex: 4,
		explanation: "Anayasa m.85 uyarınca yasama dokunulmazlığının kaldırılmasına veya milletvekilliğinin düşmesine (m.84/1,3,4) karşı ilgili milletvekili veya bir diğer milletvekili, kararın alındığı tarihten itibaren 7 gün içinde Anayasa Mahkemesine başvurabilir; AYM ise bu iptal istemini 15 gün içinde kesin karara bağlar.",
		legalBasis: "1982 Anayasası m.84, m.85"
	},
	{
		id: "anayasa-04",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 175. maddesinde düzenlenen Anayasa değişikliği yapım sürecine ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
		options: [
			"Anayasa değişikliği teklifleri TBMM Genel Kurulunda bir kez görüşülür ve görüşme sonunda gizli oylama yapılır.",
			"Genel Kurulda ikinci görüşmeye geçilebilmesi için birinci görüşmenin bitiminden itibaren en az 48 saatlik serinleme süresinin geçmesi zorunludur.",
			"TBMM’de üye tamsayısının beşte üçü (360) ile üçte ikisi (400) arasında oyla kabul edilen değişikliği Cumhurbaşkanı onaylarsa halkoylamasına gidilmeden yürürlüğe girer.",
			"Cumhurbaşkanı, 400 milletvekili oyuyla kabul edilen Anayasa değişikliğini geri göndermeden halkoylamasına sunamaz.",
			"Cumhurbaşkanı tarafından TBMM’ye geri gönderilen Anayasa değişikliği teklifinin Meclisçe tekrar 360 oyla kabul edilmesi halinde Cumhurbaşkanı değişikliği onaylamak zorundadır."
		],
		correctIndex: 1,
		explanation: "Anayasa m.175 gereği değişiklik teklifleri Genel Kurulda iki defa görüşülür ve iki görüşme arasında en az 48 saat geçer; 360–399 arası oyla kabul edilen değişiklik Cumhurbaşkanınca geri gönderilmezse zorunlu halkoylamasına sunulur; 400 ve üzeri oyla kabul edilen değişikliği ise Cumhurbaşkanı onaylayabilir veya ihtiyari halkoylamasına sunabilir.",
		legalBasis: "1982 Anayasası m.175"
	},
	{
		id: "anayasa-05",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 89. maddesine göre Cumhurbaşkanının kanunları yayımlama ve geri gönderme yetkisiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Cumhurbaşkanı, TBMM tarafından kabul edilen kanunları on beş gün içinde yayımlar; yayımlanmasını kısmen veya tamamen uygun bulmadığı kanunları aynı süre içinde TBMM’ye geri gönderir.",
			"Bütçe kanunları, Cumhurbaşkanının bir daha görüşülmek üzere TBMM’ye geri gönderme yetkisi kapsamında değildir.",
			"Cumhurbaşkanınca kısmen uygun bulunmama durumunda TBMM, yalnızca uygun bulunmayan maddeleri görüşebileceği gibi kanunun tamamını da görüşebilir.",
			"Geri gönderilen kanun TBMM üye tamsayısının salt çoğunluğu (301) ile aynen kabul edilirse Cumhurbaşkanınca yayımlanır.",
			"TBMM geri gönderilen kanunda yeni bir değişiklik yaparsa, Cumhurbaşkanı değiştirilen bu metni bir daha TBMM’ye geri gönderemez."
		],
		correctIndex: 4,
		explanation: "Anayasa m.89/3 son cümlesi uyarınca Meclis, geri gönderilen kanunda yeni bir değişiklik yaparsa Cumhurbaşkanı değiştirilen kanunu tekrar Meclise geri gönderebilir.",
		legalBasis: "1982 Anayasası m.89"
	},
	{
		id: "anayasa-06",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 6,
		difficulty: "İleri",
		stem: "1982 Anayasası m.104 ve m.119 çerçevesinde \"Olağan Dönem Cumhurbaşkanlığı Kararnamesi (CBK)\" ile \"Olağanüstü Hal (OHAL) Cumhurbaşkanlığı Kararnamesi\" arasındaki farklara ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Olağan CBK yalnızca yürütme yetkisine ilişkin konularda çıkarılabilirken, OHAL CBK olağanüstü halin gerekli kıldığı her konuda (sosyal ve siyasi haklar dahil, çekirdek haklar hariç) düzenleme yapabilir.",
			"Olağan CBK ile kanunlarda farklı hükümler bulunması halinde kanun hükümleri uygulanır; OHAL CBK ise kanun hükmündedir.",
			"Olağan CBK’ların şekil ve esas bakımından Anayasaya uygunluğu Anayasa Mahkemesince denetlenir; OHAL CBK’lara karşı ise şekil ve esas bakımından Anayasa Mahkemesinde iptal davası açılamaz.",
			"OHAL CBK’lar yayımlandıkları gün TBMM onayına sunulur ve savaş ile mücbir sebepler dışında 3 ay içinde TBMM’de görüşülüp karara bağlanmazsa kendiliğinden yürürlükten kalkar.",
			"Anayasada münhasıran kanunla düzenlenmesi öngörülen konularda Olağan CBK çıkarılamaz ancak kanunda açıkça düzenlenen konularda mevcut kanuna aykırı olmamak şartıyla Olağan CBK çıkarılabilir."
		],
		correctIndex: 4,
		explanation: "Anayasa m.104/17’nin açık hükmüne göre \"Kanunda açıkça düzenlenen konularda Cumhurbaşkanlığı kararnamesi çıkarılamaz\"; dolayısıyla mevcut kanuna aykırı olmasa dahi kanunla açıkça düzenlenmiş bir alanda olağan CBK çıkarılması yasaktır.",
		legalBasis: "1982 Anayasası m.104/17, m.119, m.148"
	},
	{
		id: "anayasa-07",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 7,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 119. maddesi uyarınca Cumhurbaşkanı tarafından ilan edilen Olağanüstü Hal (OHAL) rejimiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Cumhurbaşkanı; savaş, savaşı gerektirecek bir durumun baş göstermesi, seferberlik, ayaklanma, şiddet olayları, tabii afet, tehlikeli salgın hastalık veya ağır ekonomik bunalım hallerinde OHAL ilan edebilir.",
			"OHAL ilanı süresi altı ayı geçemez; karar verildiği gün Resmi Gazete’de yayımlanır ve aynı gün TBMM’nin onayına sunulur.",
			"TBMM tatilde ise derhal toplantıya çağrılır; Meclis gerekli gördüğü takdirde olağanüstü halin süresini kısaltabilir, uzatabilir veya olağanüstü hali kaldırabilir.",
			"Cumhurbaşkanının talebiyle TBMM her defasında dört ayı geçmemek üzere süreyi uzatabilir; savaş hallerinde bu dört aylık süre şartı aranmaz.",
			"OHAL döneminde vatandaşlara getirilecek para, mal ve çalışma yükümlülüklerinin kapsamı ile hakların sınırlandırılma usulü yalnızca Cumhurbaşkanlığı yönetmeliğiyle düzenlenir."
		],
		correctIndex: 4,
		explanation: "Anayasa m.119/5 uyarınca olağanüstü hallerde vatandaşlar için getirilecek para, mal ve çalışma yükümlülükleri ile 15. maddedeki ilkeler doğrultusunda temel hak ve hürriyetlerin nasıl sınırlanacağı veya geçici olarak durdurulacağı kanunla (2935 sayılı OHAL Kanunu) düzenlenir.",
		legalBasis: "1982 Anayasası m.119 · 2935 Sayılı OHAL Kanunu"
	},
	{
		id: "anayasa-08",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 8,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 146. maddesine göre 15 üyeden oluşan Anayasa Mahkemesinin üye seçilme kaynağı ve dağılımı aşağıdakilerin hangisinde doğru verilmiştir?",
		options: [
			"TBMM: 2 Sayıştay + 1 Baro Başkanı (3 üye); Cumhurbaşkanı: 3 Yargıtay + 2 Danıştay + 3 YÖK + 4 üst kademe yönetici/avukat/hakim-savcı/raportör (12 üye)",
			"TBMM: 3 Sayıştay + 2 Baro Başkanı (5 üye); Cumhurbaşkanı: 4 Yargıtay + 3 Danıştay + 3 YÖK (10 üye)",
			"TBMM: 1 Sayıştay + 2 Yargıtay (3 üye); Cumhurbaşkanı: 4 Danıştay + 4 YÖK + 4 yönetici (12 üye)",
			"TBMM: 3 doğrudan hukukçu (3 üye); Cumhurbaşkanı: 5 Yargıtay + 4 Danıştay + 3 YÖK (12 üye)",
			"TBMM: 2 Sayıştay + 1 Baro Başkanı (3 üye); Cumhurbaşkanı: 4 Yargıtay + 3 Danıştay + 2 YÖK + 3 serbest avukat (12 üye)"
		],
		correctIndex: 0,
		explanation: "Anayasa m.146 uyarınca TBMM 3 üye seçer (2’si Sayıştay genel kurulunca gösterilen üçer adaydan, 1’i baro başkanlarının serbest avukatlar arasından göstereceği 3 adaydan); Cumhurbaşkanı ise 12 üye seçer (3’ü Yargıtay’dan, 2’si Danıştay’dan, 3’ü YÖK’ün göstereceği öğretim üyelerinden, 4’ü ise üst kademe yöneticileri, serbest avukatlar, birinci sınıf hakim-savcılar veya en az 5 yıl raportörlük yapmış AYM raportörleri arasından).",
		legalBasis: "1982 Anayasası m.146"
	},
	{
		id: "anayasa-09",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 9,
		difficulty: "İleri",
		stem: "1982 Anayasası’na göre kanunların şekil bakımından Anayasaya aykırılığı iddiasıyla açılacak iptal davası (soyut norm denetimi) ile ilgili aşağıdaki kurallardan hangisi yanlıştır?",
		options: [
			"Şekil bozukluğuna dayalı iptal davası kanunun Resmi Gazete’de yayımlanmasından itibaren 10 gün içinde açılabilir.",
			"Kanunların şekil bakımından denetlenmesi, son oylamanın öngörülen çoğunlukla yapılıp yapılmadığı hususu ile sınırlıdır.",
			"TBMM’de en fazla üyeye sahip iki siyasi parti grubu, kanunların şekil bakımından iptali için dava açabilir.",
			"Kanunların şekil bakımından Anayasaya aykırılığı somut norm denetimi (itiraz yolu) ile ileri sürülemez.",
			"Anayasa Mahkemesi tarafından şekil bakımından iptal edilen bir kanun, şekil eksiklikleri giderilerek TBMM tarafından yeniden yasalaştırılabilir."
		],
		correctIndex: 2,
		explanation: "Anayasa m.148/2 ve m.150 uyarınca kanunların şekil bakımından iptali davasını yalnızca Cumhurbaşkanı veya TBMM üyelerinin beşte biri (120 milletvekili) açabilir; TBMM’de en fazla üyeye sahip iki siyasi parti grubu yalnızca esas bakımından iptal davası açabilir, şekil bakımından açamaz.",
		legalBasis: "1982 Anayasası m.148, m.150, m.151"
	},
	{
		id: "anayasa-10",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 10,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 152. ve 153. maddelerine göre somut norm denetimi (itiraz yolu) ve iptal kararlarının etkileriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Bir davaya bakmakta olan mahkeme, uygulanacak bir kanun veya CBK hükmünü Anayasaya aykırı görürse veya taraflardan birinin aykırılık iddiasının ciddi olduğu kanısına varırsa Anayasa Mahkemesinin bu konuda vereceği karara kadar davayı geri bırakır.",
			"Anayasa Mahkemesi, işin kendisine gelişinden başlamak üzere 5 ay içinde kararını verir ve açıklar; bu süre içinde karar verilmezse mahkeme davayı yürürlükteki kanun hükümlerine göre sonuçlandırır.",
			"Anayasa Mahkemesinin işin esasına girerek verdiği ret kararının Resmi Gazete’de yayımlanmasından sonra 10 yıl geçmedikçe aynı kanun hükmünün Anayasaya aykırılığı iddiasıyla tekrar itiraz başvurusu yapılamaz.",
			"Anayasa Mahkemesince Anayasaya aykırı bulunarak iptal edilen kanun hükmünün, daha önce yürürlükten kaldırdığı eski kanun hükmü iptal kararıyla birlikte kendiliğinden yeniden yürürlüğe girer.",
			"Anayasa Mahkemesi gerekli gördüğü hallerde, iptal hükmünün yürürlüğe gireceği tarihi kararın Resmi Gazete’de yayımlandığı günden başlayarak bir yılı geçmemek üzere ayrıca kararlaştırabilir."
		],
		correctIndex: 3,
		explanation: "Anayasa Mahkemesi kanun koyucu gibi hareketle yeni bir uygulamaya yol açacak biçimde hüküm tesis edemez; iptal edilen bir kanunun ilga ettiği önceki kanun hükümleri iptal kararıyla kendiliğinden yürürlüğe girmez (yasama organı doğan boşluğu doldurur).",
		legalBasis: "1982 Anayasası m.152, m.153"
	},
	{
		id: "anayasa-11",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 11,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 159. maddesine göre Hakimler ve Savcılar Kurulu (HSK) üyelerinin seçimi ve çalışma esaslarıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Kurul 13 üyeden oluşur, iki daire halinde çalışır ve görev süresi 4 yıldır; süresi biten üyeler bir kez daha seçilebilir.",
			"Adalet Bakanı Kurulun Başkanıdır; Adalet Bakanlığı ilgili bakan yardımcısı Kurulun tabii üyesidir.",
			"Cumhurbaşkanı Kurulun 4 üyesini seçer: 3’ünü adli yargı hakim ve savcıları arasından, 1’ini idari yargı hakim ve savcıları arasından atar.",
			"TBMM Kurulun 7 üyesini seçer: 3’ünü Yargıtay üyeleri, 1’ini Danıştay üyeleri, 3’ünü ise yükseköğretim kurumlarının hukuk dallarında görev yapan öğretim üyeleri ile avukatlar arasından seçer.",
			"TBMM’nin HSK üye seçiminde adaylar Anayasa ve Adalet Komisyonlarından kurulu Karma Komisyonda 2/3 ve 3/5 oyla belirlenir; Genel Kurulda ilk iki oylamada 2/3 ve 3/5 sağlanamazsa son oylamada salt çoğunlukla (301) seçim tamamlanır."
		],
		correctIndex: 4,
		explanation: "Anayasa m.159/4 uyarınca TBMM Genel Kurulunda HSK üye seçiminde birinci oylamada üye tamsayısının 2/3 (400), ikinci oylamada 3/5 (360) çoğunluk aranır; ikinci oylamada da üye seçilemezse bu oylamada en çok oy alan iki aday arasında ad çekme (kura) usulü ile üye seçimi tamamlanır (salt çoğunluk oylaması yapılmaz).",
		legalBasis: "1982 Anayasası m.159"
	},
	{
		id: "anayasa-12",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 12,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 67. ve 76. maddeleri çerçevesinde oy kullanma ve milletvekili seçilme yeterliliğiyle ilgili aşağıdaki ifadelerden hangisi doğrudur?",
		options: [
			"Taksirli suçlardan hüküm giyenler dahil ceza infaz kurumlarında bulunan tüm hükümlüler oy kullanamaz.",
			"Ceza infaz kurumlarında bulunan tutuklular oy kullanamaz.",
			"Yüz kızartıcı suçlardan (zimmet, irtikap, rüşvet, hırsızlık vb.) mahkum olanlar affa uğramış olsalar bile milletvekili seçilemezler.",
			"Taksirli suçlar dahil toplam bir yıl veya daha fazla hapis cezasına mahkum olanlar milletvekili seçilemezler.",
			"Seçim kanunlarında yapılan değişiklikler, yürürlüğe girdiği tarihten itibaren 6 ay içinde yapılacak seçimlerde uygulanmaz."
		],
		correctIndex: 2,
		explanation: "Anayasa m.76/2 gereği taksirli suçlar hariç toplam bir yıl veya daha fazla hapis cezası ile zimmet, ihtilas, irtikap, rüşvet, hırsızlık, dolandırıcılık, sahtecilik, inancı kötüye kullanma, dolanlı iflas gibi yüz kızartıcı suçlardan hüküm giymiş olanlar affa uğramış olsalar bile milletvekili seçilemezler. Taksirli suçtan hükümlüler ile tutuklular oy kullanabilir; seçim kanunu değişiklikleri 1 yıl içinde uygulanmaz.",
		legalBasis: "1982 Anayasası m.67, m.76"
	},
	{
		id: "anayasa-13",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 13,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 101., 106. ve 116. maddeleri çerçevesinde Cumhurbaşkanlığı seçimi, vekalet ve seçimlerin yenilenmesiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Cumhurbaşkanı makamının herhangi bir nedenle boşalması halinde 45 gün içinde Cumhurbaşkanı seçimi yapılır; yenisi seçilene kadar en yaşlı Cumhurbaşkanı yardımcısı Cumhurbaşkanlığına vekalet eder.",
			"Cumhurbaşkanının hastalık veya yurt dışına çıkma gibi sebeplerle geçici olarak görevinden ayrılması hallerinde, Cumhurbaşkanının görevlendireceği Cumhurbaşkanı yardımcısı vekalet eder.",
			"Cumhurbaşkanının ikinci döneminde TBMM tarafından üye tamsayısının beşte üç (360) çoğunluğuyla seçimlerin yenilenmesine karar verilmesi halinde, Cumhurbaşkanı bir defa daha aday olabilir.",
			"Cumhurbaşkanının kendisinin seçimlerin yenilenmesine karar vermesi halinde de Cumhurbaşkanının ikinci döneminde ise bir kez daha aday olabilme hakkı doğar.",
			"Genel seçime bir yıl veya daha az kalmışken Cumhurbaşkanlığı makamı boşalırsa, TBMM seçimi de Cumhurbaşkanı seçimiyle birlikte yenilenir ve 60 gün içinde birlikte yapılır."
		],
		correctIndex: 3,
		explanation: "Anayasa m.116/3’e göre yalnızca Cumhurbaşkanının ikinci döneminde TBMM tarafından seçimlerin yenilenmesine karar verilmesi halinde Cumhurbaşkanı bir defa daha aday olabilir; Cumhurbaşkanının kendi kararıyla seçimleri yenilemesi halinde üçüncü dönem adaylık imkanı doğmaz.",
		legalBasis: "1982 Anayasası m.101, m.106, m.116"
	},
	{
		id: "anayasa-14",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 14,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 83. maddesinde düzenlenen \"yasama sorumsuzluğu\" ve \"yasama dokunulmazlığı\" arasındaki farklara ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Yasama sorumsuzluğu mutlak ve sürekli olup milletvekilliği sona erdikten sonra da devam eder; TBMM tarafından kaldırılamaz.",
			"Milletvekilinin Meclis çalışmalarındaki söz ve düşüncelerini Meclis dışında tekrarlaması da TBMM Başkanlık Divanınca yasaklanmamışsa sorumsuzluk kapsamındadır.",
			"Seçimden önce soruşturmasına başlanılmış olmak kaydıyla Anayasa’nın 14. maddesindeki durumlar ile ağır cezayı gerektiren suçüstü hali dokunulmazlık kapsamı dışındadır.",
			"Yasama dokunulmazlığı bulunan milletvekili aleyhine hukuk davası (tazminat davası) açılamaz ve icra takibi yapılamaz.",
			"Dokunulmazlığın kaldırılması milletvekilini tutuklama/yargılama engelini kaldırır ancak milletvekilliğini sona erdirmez."
		],
		correctIndex: 3,
		explanation: "Yasama dokunulmazlığı (m.83/2) yalnızca ceza soruşturması ve kovuşturması bakımından \"tutulamama, sorguya çekilememe, tutuklanamama ve yargılanamama\" güvencesi sağlar; milletvekili aleyhine özel hukuk (tazminat/alacak) davaları açılabilir ve icra takibi yapılabilir.",
		legalBasis: "1982 Anayasası m.83"
	},
	{
		id: "anayasa-15",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 15,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 94. ve 98. maddelerine göre TBMM’nin iç işleyişi ve denetim araçlarıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"TBMM Başkanlık Divanı için bir yasama döneminde iki seçim yapılır; ilk seçilenlerin görev süresi 2 yıl, ikinci devre için seçilenlerin süresi o yasama döneminin sonuna kadardır.",
			"TBMM Başkanı seçiminin 1. ve 2. oylamalarında üye tamsayısının 2/3’ü (400), 3. oylamada salt çoğunluğu (301) aranır; 4. oylamada en çok oy alan aday seçilir.",
			"TBMM Başkanı ve oturumu yöneten Başkanvekili, Genel Kurulda yapılan oylamalarda oy kullanamazlar.",
			"Yazılı soru, en geç on beş gün içinde cevaplandırılmak üzere milletvekillerinin yalnızca Cumhurbaşkanına, Cumhurbaşkanı yardımcılarına ve bakanlara yazılı olarak soru sormalarından ibarettir.",
			"2017 Anayasa değişikliği ile gensoru ve sözlü soru kaldırılmıştır."
		],
		correctIndex: 3,
		explanation: "Anayasa m.98/son uyarınca yazılı soru, en geç on beş gün içinde cevaplandırılmak üzere milletvekillerinin Cumhurbaşkanı yardımcılarına ve bakanlara yazılı olarak soru sormalarından ibarettir (Cumhurbaşkanının kendisine doğrudan yazılı soru yöneltilemez).",
		legalBasis: "1982 Anayasası m.94, m.98"
	},
	{
		id: "anayasa-16",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 16,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 161. maddesi uyarınca Merkezi Yönetim Bütçe Kanunu’nun hazırlanması, görüşülmesi ve süresinde yürürlüğe girememesi halinde uygulanacak geçici rejime ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Cumhurbaşkanı merkezi yönetim bütçe kanunu teklifini mali yılbaşından en az 75 gün önce TBMM’ye sunar.",
			"Bütçe teklifi TBMM Bütçe Komisyonunda (Plan ve Bütçe Komisyonu) 55 gün içinde görüşülüp kabul edilir; ardından Genel Kurulda yeni mali yılbaşına kadar karara bağlanır.",
			"TBMM üyeleri bütçe kanunu teklifinin Genel Kurulda görüşülmesi sırasında gider artırıcı veya gelirleri azaltıcı önerilerde bulunamazlar.",
			"Bütçe kanununun süresinde yürürlüğe konulamaması halinde geçici bütçe kanunu çıkarılır; geçici bütçe kanununun da çıkarılamaması durumunda yeni bütçe kabul edilinceye kadar bir önceki yılın bütçesi yeniden değerleme oranına göre artırılarak uygulanır.",
			"Kesin hesap kanunu teklifi, ilgili olduğu mali yılın sonundan başlayarak en geç üç ay içinde Cumhurbaşkanı tarafından TBMM’ye sunulur."
		],
		correctIndex: 4,
		explanation: "Anayasa m.161/son uyarınca kesin hesap kanunu teklifi, ilgili olduğu mali yılın sonundan başlayarak en geç 6 ay içinde Cumhurbaşkanı tarafından TBMM’ye sunulur; Sayıştay genel uygunluk bildirimini sunulmasından başlayarak en geç 75 gün içinde Meclise verir.",
		legalBasis: "1982 Anayasası m.161"
	},
	{
		id: "anayasa-17",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 17,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 90. maddesi uyarınca milletlerarası antlaşmaların onaylanması ve iç hukuktaki değeri hakkında aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Milletlerarası antlaşmaların onaylanması kural olarak Türkiye Büyük Millet Meclisinin onaylamayı bir kanunla uygun bulmasına bağlıdır.",
			"Ekonomik, ticari veya teknik ilişkileri düzenleyen ve süresi bir yılı aşmayan antlaşmalar, Devlet maliyesi bakımından yüklenme getirmemek ve kişi hallerine/mülkiyet haklarına dokunmamak şartıyla yayımlanma ile yürürlüğe konulabilir ve iki ay içinde TBMM’nin bilgisine sunulur.",
			"Usulüne göre yürürlüğe konulmuş milletlerarası antlaşmalar kanun hükmündedir ve bunlar hakkında Anayasaya aykırılık iddiası ile Anayasa Mahkemesine başvurulamaz.",
			"Temel hak ve özgürlüklere ilişkin milletlerarası antlaşmalarla kanunların aynı konuda farklı hükümler içermesi nedeniyle çıkabilecek uyuşmazlıklarda milletlerarası antlaşma hükümleri esas alınır.",
			"Usulüne göre yürürlüğe konulmuş milletlerarası antlaşmalara karşı Danıştay’da iptal davası açılabilir."
		],
		correctIndex: 4,
		explanation: "Milletlerarası antlaşmalar kanun hükmünde olup Anayasa m.90/son gereği bunlar hakkında Anayasaya aykırılık iddiasıyla AYM’ye başvurulamayacağı gibi idari yargıda (Danıştay’da) da iptal davasına konu edilemezler.",
		legalBasis: "1982 Anayasası m.90"
	},
	{
		id: "anayasa-18",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 18,
		difficulty: "İleri",
		stem: "1982 Anayasası m.68–69 ve 2820 sayılı Siyasi Partiler Kanunu uyarınca siyasi partilerin kuruluşu, mali denetimi ve kapatılmasına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Siyasi partiler önceden izin almaksızın kurulur; en az 30 Türk vatandaşı tarafından kurulabilir ve partilere üye olabilmek için 18 yaşını doldurmak gerekir.",
			"Siyasi partilerin gelir ve giderlerinin amaçlarına uygunluğunun denetimi Sayıştayın yardımını alarak Anayasa Mahkemesi tarafından yapılır.",
			"Bir siyasi partinin kapatılmasına, Yargıtay Cumhuriyet Başsavcısının açacağı dava üzerine Anayasa Mahkemesi tarafından dosya üzerinden veya sözlü açıklamalar dinlenerek kesin olarak karar verilir.",
			"Anayasa Mahkemesi, temelli kapatma yerine, dava konusu fiillerin ağırlığına göre ilgili siyasi partinin Devlet yardımından kısmen veya tamamen yoksun bırakılmasına da karar verebilir.",
			"Temelli kapatılan bir siyasi partinin beyan ve eylemleriyle kapatılmaya neden olan kurucu ve üyeleri, kapatma kararının Resmi Gazete’de yayımlanmasından itibaren 10 yıl süreyle başka bir partinin kurucusu, yöneticisi, denetçisi veya üyesi olamaz."
		],
		correctIndex: 4,
		explanation: "Anayasa m.69/9 gereği temelli kapatılmasına beyan veya faaliyetleriyle sebep olan kurucular dahil üyeler, Anayasa Mahkemesinin temelli kapatmaya ilişkin kesin kararının Resmi Gazete’de gerekçeli olarak yayımlanmasından başlayarak 5 yıl süreyle bir başka partinin kurucusu, üyesi, yöneticisi ve deneticisi olamazlar.",
		legalBasis: "1982 Anayasası m.68, m.69 · 2820 Sayılı Siyasi Partiler Kanunu"
	},
	{
		id: "anayasa-19",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 19,
		difficulty: "İleri",
		stem: "Türk anayasacılık tarihinde yürürlüğe giren anayasalar ve kurumsal yenilikleriyle ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"1876 Kanun-i Esasi (1909 değişiklikleri sonrası): Padişahın sürgün yetkisi kaldırıldı, hükümetin meclise karşı sorumluluğu benimsendi ve meclisi fesih yetkisi zorlaştırıldı.",
			"1921 Teşkilat-ı Esasiye Kanunu: Meclis hükümeti sistemi benimsendi, yumuşak ve çerçeve anayasa niteliği taşıdı, ayrı bir yargı bölümü düzenlemedi.",
			"1924 Teşkilat-ı Esasiye Kanunu: Çoğunlukçu demokrasi anlayışını benimsedi; ancak 1928’de \"Devletin dini İslam’dır\" ibaresi çıkarıldı ve 1937’de Atatürk ilkeleri Anayasaya girdi.",
			"1961 Anayasası: Çift meclisli yasama (Millet Meclisi ve Cumhuriyet Senatosu), Anayasa Mahkemesi, Milli Güvenlik Kurulu ve Devlet Planlama Teşkilatını kurdu.",
			"1982 Anayasası: Başlangıçtan itibaren tek dereceli seçim, yüzde 10 ülke barajı ve Başbakanın Yüce Divanda yargılanması usulünü doğrudan Anayasa metninde düzenledi."
		],
		correctIndex: 4,
		explanation: "Yüzde 10 (günümüzde 2022 değişikliğiyle %7) seçim barajı Anayasa metninde değil, 2839 sayılı Milletvekili Seçimi Kanunu’nda düzenlenmiştir; 1982 Anayasasında seçim barajına dair bir oran yer almaz."
	},
	{
		id: "anayasa-20",
		subjectId: "anayasa",
		category: "ALAN",
		numberInSubject: 20,
		difficulty: "İleri",
		stem: "1982 Anayasası m.149 ve 6216 sayılı Anayasa Mahkemesinin Kuruluşu ve Yargılama Usulleri Hakkında Kanun uyarınca Anayasa Mahkemesinin çalışma düzeniyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Anayasa Mahkemesi iki bölüm ve Genel Kurul halinde çalışır; bölümler başkanvekili başkanlığında dört üyenin katılımıyla toplanır ve bireysel başvuruları karara bağlar.",
			"Genel Kurul, Mahkeme Başkanının veya Başkanın belirleyeceği başkanvekilinin başkanlığında en az on üye ile toplanır.",
			"Siyasi partilere ilişkin dava ve başvurular, iptal ve itiraz davaları ile Yüce Divan sıfatıyla yürütülecek yargılamalara Genel Kurul bakar.",
			"Bireysel başvurularda kabul edilebilirlik incelemesi yapmak üzere komisyonlar oluşturulabilir.",
			"Anayasa Mahkemesi üyeleri görev süresi olan 12 yılın dolmasının ardından TBMM veya Cumhurbaşkanı tarafından bir dönem daha yeniden seçilebilirler."
		],
		correctIndex: 4,
		explanation: "Anayasa m.147 uyarınca Anayasa Mahkemesi üyeleri 12 yıl için seçilirler ve bir kimse iki defa Anayasa Mahkemesi üyesi seçilemez (üyeler 65 yaşını doldurunca emekliye ayrılırlar).",
		legalBasis: "1982 Anayasası m.147, m.149 · 6216 Sayılı Kanun"
	},
	{
		id: "idare-01",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "İdare hukukunda \"yetki devri\", \"imza devri\" ve \"vekalet\" kurumlarının hukuki sonuçlarıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Yetki devri, kanunda açıkça öngörülmesi şartıyla yapılır; karar alma yetkisi ve buna bağlı sorumluluk devralan makama geçer.",
			"İmza devri kişiye yönelik olduğundan devreden veya devralan kamu görevlisinin görevi değiştiğinde imza devri kendiliğinden sona erer.",
			"Yetki devrinde yetkiyi devreden amir, devrettiği konuda artık kendi adına bizzat işlem yapma yetkisini kural olarak koruyamaz (yetkiyi geri almadıkça); imza devrinde ise devreden makam dilediği an bizzat imza atabilir.",
			"Yetkiyi devralan makam, devreden makamın yazılı talimat vermesi halinde kanuni dayanak aranmaksızın bu yetkiyi bir alt makama yeniden devredebilir (alt yetki devri).",
			"Vekalet, asıl makam sahibinin yokluğu veya boşalması halinde geçici olarak görev ve yetkilerin başka bir görevli tarafından yürütülmesidir; vekil asılın tüm yetkilerini kullanır."
		],
		correctIndex: 3,
		explanation: "Yetki devrinde \"alt yetki devri yasağı\" geçerlidir; kanunda açıkça izin verilmedikçe yetkiyi devralan makam devreden amirin yazılı izniyle dahi yetkiyi üçüncü bir makama devredemez."
	},
	{
		id: "idare-02",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "İdari işlemlerdeki \"yetki sakatlığı\" halleri ile yaptırımları eşleştirildiğinde aşağıdakilerden hangisi \"yokluk\" yaptırımına tabi olan bir örnek değildir?",
		options: [
			"Hiçbir memuriyet sıfatı bulunmayan bir vatandaşın kendisini kaymakam yerine koyarak yıkım kararı vermesi (yetki gasbı)",
			"Bir ilçe belediye meclisinin, adli yargı alanına giren bir boşanma davasını karara bağlaması (fonksiyon gasbı)",
			"Bir bakanlığın, tamamen başka bir bakanlığın görev ve yetki alanına giren bir konuda açık ve ağır biçimde işlem tesis etmesi (ağır yetki tecavüzü)",
			"Valinin imzalaması gereken bir atama onayının, yetkisi olmadığı halde vali yardımcısı tarafından imzalanması (basit yetki tecavüzü)",
			"İdareye tamamen yabancı ve olağanüstü koşullarda dahi meşruiyet kazandırılamayan fiili memur teorisi dışı işlemler"
		],
		correctIndex: 3,
		explanation: "Aynı idari teşkilat içinde hiyerarşik/yatay makamlar arasındaki yetki kayması niteliğindeki \"basit yetki tecavüzü\" (ve yer/zaman bakımından yetkisizlik) idari işlemin iptal edilebilirlik yaptırımına yol açar; yetki gasbı, fonksiyon gasbı ve ağır-bariz yetki tecavüzü ise yokluk doğurur."
	},
	{
		id: "idare-03",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "İdari işlemin \"şekil\" ve \"usul\" unsurlarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İdari işlemler kural olarak yazılı şekle tabidir; ancak acil kolluk emirleri gibi istisnai hallerde sözlü veya işaretlerle de tesis edilebilir.",
			"İşlemin sonucunu etkileme potansiyeli bulunan danışma görüşü alınmaması veya savunma hakkının kullandırılmaması \"asli şekil sakatlığı\" sayılır ve işlemin iptalini gerektirir.",
			"İşlemin esasını ve sonucunu etkilemeyen önemsiz usul eksiklikleri \"tali şekil sakatlığı\" olarak değerlendirilir ve tek başına iptal sebebi yapılmaz.",
			"İdari yargı mercileri, idari işlemin yetki unsurundaki sakatlığı re’sen gözetmekle birlikte, şekil ve sebep sakatlıklarını yalnızca davacı ileri sürdüğünde inceleyebilir.",
			"\"Usulde paralellik ilkesi\" uyarınca, aksi mevzuatta öngörülmedikçe bir idari işlem hangi makam ve usulle tesis edilmişse aynı makam ve usulle geri alınır veya kaldırılır."
		],
		correctIndex: 3,
		explanation: "İdari yargıda re’sen araştırma ilkesi geçerlidir; hakim yalnızca yetki unsurunu değil, işlemin sebep, konu, şekil ve amaç unsurlarındaki hukuka aykırılıkları da dosya kapsamından re’sen inceleyebilir."
	},
	{
		id: "idare-04",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "İdarenin tesis ettiği bireysel bir idari işlemin hukuka aykırı olduğunun sonradan anlaşılması üzerine idarece geri alınması ve kaldırılması (ilga) konusunda Danıştay İBK (E.1968/8, K.1973/14) uyarınca aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Yükümlendirici (kişi aleyhine hak daraltıcı) hukuka aykırı bireysel işlemler, idare tarafından süre sınırına bağlı olmaksızın geri alınabilir.",
			"Yararlandırıcı (hak doğurucu) hukuka aykırı bireysel işlemler, ilgilinin hilesi veya açık hata bulunmadıkça ancak dava açma süresi (60 gün) içinde geri alınabilir.",
			"İlgilinin idareyi aldatması (hilesi) veya yokluk/açık hata hallerinde yararlandırıcı işlem dava açma süresi geçtikten sonra dahi geri alınabilir.",
			"Hukuka uygun olarak tesis edilmiş hak doğurucu bir bireysel işlem, idarenin takdir yetkisine dayanılarak geçmişe etkili olarak geri alınabilir.",
			"İdari işlemin geleceğe etkili olarak ortadan kaldırılmasına \"ilga (kaldırma)\" adı verilir."
		],
		correctIndex: 3,
		explanation: "Hukuka uygun olarak tesis edilmiş ve kazanılmış hak doğurmuş bir bireysel idari işlem, hukuki güvenlik ve kazanılmış hakların korunması ilkesi gereği kural olarak geçmişe etkili biçimde geri alınamaz; yalnızca kanunda öngörülen koşullarda geleceğe etkili olarak kaldırılabilir.",
		legalBasis: "Danıştay İBK E.1968/8, K.1973/14"
	},
	{
		id: "idare-05",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 124. maddesi ve 2575 sayılı Danıştay Kanunu m.24 çerçevesinde yönetmeliklerle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Cumhurbaşkanı, bakanlıklar ve kamu tüzel kişileri, kendi görev alanlarını ilgilendiren kanunların ve Cumhurbaşkanlığı kararnamelerinin uygulanmasını sağlamak üzere ve bunlara aykırı olmamak şartıyla yönetmelik çıkarabilirler.",
			"Hangi yönetmeliklerin Resmi Gazete’de yayımlanacağı kanunla belirlenir.",
			"Cumhurbaşkanı, bakanlıklar ile kamu kurum ve kuruluşlarınca çıkarılan ve ülke çapında uygulanacak yönetmeliklerin iptali davalarına ilk derece mahkemesi olarak Danıştay bakar.",
			"Bir belediye meclisi tarafından çıkarılan ve yalnızca o belediye sınırları içinde uygulanacak yönetmeliğe karşı açılacak iptal davasına ilk derece mahkemesi olarak idare mahkemesi bakar.",
			"Tüzük çıkarma yetkisi 2017 Anayasa değişikliği sonrasında yalnızca bakanlıklara devredilmiştir."
		],
		correctIndex: 4,
		explanation: "2017 Anayasa değişikliği ile m.115 yürürlükten kaldırılarak \"Tüzük\" çıkarma yetkisi Türk hukuk sisteminden tamamen çıkarılmıştır (daha önce çıkarılmış mevcut tüzükler ise yürürlükte kalmaya devam eder).",
		legalBasis: "1982 Anayasası m.124 · 2575 Sayılı Danıştay Kanunu m.24"
	},
	{
		id: "idare-06",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 6,
		difficulty: "İleri",
		stem: "İdari sözleşmeler ve kamu hizmetlerinin görülme usulleriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Bir sözleşmenin idari sözleşme sayılabilmesi için taraflardan en az birinin kamu idaresi/kamu tüzel kişisi olması, konusunun kamu hizmeti olması ve idareye özel hukuku aşan ayrıcalıklı yetkiler tanıması gerekir.",
			"Yap-İşlet-Devret (3996 s.K.) sözleşmeleri ile 4734/4735 sayılı kanunlara göre imzalanan kamu ihale sözleşmeleri kural olarak özel hukuk hükümlerine tabi olup uyuşmazlıkları adli yargıda görülür.",
			"Kamu hizmeti imtiyaz sözleşmelerinde sermaye, kâr ve zarar tamamen özel hukuk kişisine aittir; imtiyaz şartlaşma ve sözleşmeleri hakkında Danıştay iki ay içinde düşüncesini bildirir.",
			"Müşterek emanet usulünde kamu hizmetinin yürütülmesinde kâr ve zarar idareye ait olmakla birlikte hizmeti işleten özel kişiye elde edilen hasılat üzerinden pay verilir.",
			"İdari sözleşmelerin uygulanmasından doğan uyuşmazlıkların tamamı, tahkim şartı bulunsa dahi yalnızca idari yargıda çözümlenebilir."
		],
		correctIndex: 4,
		explanation: "1999 Anayasa değişikliği (m.125/1) uyarınca kamu hizmetleri ile ilgili imtiyaz şartlaşma ve sözleşmelerinde bunlardan doğan uyuşmazlıkların milli veya milletlerarası tahkim yoluyla çözülmesi öngörülebilir.",
		legalBasis: "1982 Anayasası m.125, m.155"
	},
	{
		id: "idare-07",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 7,
		difficulty: "İleri",
		stem: "\"İdari kolluk\" ve \"adli kolluk\" arasındaki ayrıma ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İdari kolluk suç işlenmeden önce kamu düzenini korumaya yönelik önleyici nitelikte iken, adli kolluk suç işlendikten sonra delil toplama ve failleri yakalamaya yönelik bastırıcı niteliktedir.",
			"İdari kolluk işlemlerinden doğan uyuşmazlıklara idari yargıda, adli kolluk faaliyetlerinden doğan uyuşmazlıklara ise kural olarak adli yargıda bakılır.",
			"İdari kolluk yetkileri kural olarak düzenleyici işlem ve bireysel işlem yapma yetkilerini içerir; adli kolluk ise düzenleyici işlem yapamaz.",
			"Genel idari kolluk makamları merkezde Cumhurbaşkanı ve İçişleri Bakanı, illerde Vali, ilçelerde Kaymakamdır.",
			"Belediye zabıtası ve köy korucusu gibi özel idari kolluk birimleri hiçbir koşulda adli kolluk görevi ifa edemez."
		],
		correctIndex: 4,
		explanation: "Aynı personel/teşkilat somut olayın niteliğine göre hem idari kolluk hem adli kolluk görevi yürütebilir (fonksiyonel ayrım); örneğin suç işlenmesine tanık olan polis, jandarma veya özel kolluk görevlileri CMK kapsamında adli kolluk sıfatıyla suçüstü müdahalesinde bulunup Cumhuriyet savcısına bildirim yapar."
	},
	{
		id: "idare-08",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 8,
		difficulty: "İleri",
		stem: "İdarenin mali sorumluluğunu kaldıran veya azaltan nedenlerle ilgili aşağıdaki eşleştirmelerden hangisi hukuken doğrudur?",
		options: [
			"Mücbir sebep (deprem, sel vb. dışsal ve önlenemez olay), yalnızca hizmet kusuru sorumluluğunu kaldırır; kusursuz sorumluluğu etkilemez.",
			"Beklenmeyen (umulmayan) hal (ör. kamu hizmetinin iç bünyesindeki araç arızası), hizmet kusuru sorumluluğunu kaldırırken tehlike (risk) ilkesine dayalı kusursuz sorumluluğu ortadan kaldırmaz.",
			"Zarar görenin kendi ağır kusuru idarenin tazminat sorumluluğunu hiçbir durumda azaltamaz.",
			"Üçüncü kişinin kusuru, idarenin kusursuz sorumluluk hallerinde dahi tam tazminat ödemesini gerektirir.",
			"Hizmet kusuru ile idare ajanının kişisel kusurunun birleştiği görev kusurlarında zarar gören yalnızca memurun kendisine adli yargıda dava açabilir."
		],
		correctIndex: 1,
		explanation: "Mücbir sebep idarenin faaliyetinin dışından gelen, öngörülemez ve önlenemez olay olup illiyet bağını kestiğinden hem kusur hem de kusursuz sorumluluğu kaldırır; buna karşılık beklenmeyen hal (kaza) idarenin faaliyeti içinde doğduğundan yalnız kusur sorumluluğunu kaldırır, risk ilkesine dayalı kusursuz sorumluluğu kaldırmaz; görev kusurunda ise Anayasa m.129/5 uyarınca dava idare aleyhine açılır, idare rücu eder.",
		legalBasis: "1982 Anayasası m.125, m.129"
	},
	{
		id: "idare-09",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 9,
		difficulty: "İleri",
		stem: "657 sayılı Devlet Memurları Kanunu’nun 126., 127. ve 135. maddeleri uyarınca memur disiplin hukuku süreleri hakkında aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Uyarma, kınama ve aylıktan kesme cezaları disiplin amirleri tarafından; kademe ilerlemesinin durdurulması cezası disiplin kurulunun kararı alındıktan sonra atamaya yetkili amirler tarafından verilir.",
			"Devlet memurluğundan çıkarma cezası amirlerin bu yoldaki isteği üzerine, memurun bağlı bulunduğu kurumun yüksek disiplin kurulu kararı ile verilir.",
			"Uyarma, kınama, aylıktan kesme ve kademe ilerlemesinin durdurulması cezalarında fiilin öğrenildiği tarihten itibaren 1 ay içinde, Devlet memurluğundan çıkarma cezasında ise 6 ay içinde disiplin soruşturmasına başlanmalıdır.",
			"Disiplin cezasını gerektiren fiil ve hallerin işlendiği tarihten itibaren nihayet 2 yıl içinde disiplin cezası verilmediği takdirde ceza verme yetkisi zamanaşımına uğrar.",
			"Disiplin cezalarına karşı memurların itiraz süresi kararın tebliğinden itibaren 15 gün olup, itiraz yoluna başvurulmadan doğrudan idari yargıda dava açılamaz."
		],
		correctIndex: 4,
		explanation: "657 DMK m.135 uyarınca disiplin amirleri tarafından verilen uyarma, kınama ve aylıktan kesme cezalarına karşı disiplin kuruluna, kademe ilerlemesinin durdurulması cezasına karşı yüksek disiplin kuruluna kararın tebliğinden itibaren 7 gün içinde itiraz edilebilir (15 gün değil); ayrıca Anayasa m.129/3 gereği tüm disiplin cezalarına karşı doğrudan yargı yolu açıktır (itiraz zorunlu ön şart değildir).",
		legalBasis: "657 Sayılı DMK m.126, m.127, m.135"
	},
	{
		id: "idare-10",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 10,
		difficulty: "İleri",
		stem: "657 sayılı Devlet Memurları Kanunu’nun 137–145. maddelerinde düzenlenen \"görevden uzaklaştırma\" tedbirine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Atamaya yetkili amirler, bakanlık ve genel müdürlük müfettişleri, illerde valiler ve ilçelerde kaymakamlar (ilçe idare şube başkanları hakkında valinin muvafakatiyle) görevden uzaklaştırmaya yetkilidir.",
			"Görevden uzaklaştırılan memur hakkında görevden uzaklaştırmayı izleyen 10 iş günü içinde soruşturmaya başlanması şarttır.",
			"Görevden uzaklaştırma tedbiri, ceza kovuşturması nedeniyle uygulandığı haller dışında en çok 3 ay devam edebilir; bu süre sonunda karar verilmezse memur görevine başlatılır.",
			"Görevden uzaklaştırılan ve görevi ile ilgili olsun veya olmasın herhangi bir suçtan tutuklanan veya gözaltına alınan memurlara bu süre içinde aylıklarının üçte ikisi (2/3) ödenir.",
			"Görevden uzaklaştırma bir disiplin cezası niteliğinde olduğundan, tedbir kararından önce memurun yazılı savunmasının alınması zorunludur."
		],
		correctIndex: 4,
		explanation: "657 DMK m.137 uyarınca görevden uzaklaştırma bir disiplin cezası değil, kamu hizmetinin gerektirdiği hallerde görevi başında kalmasında sakınca görülen memurlar hakkında alınan ihtiyati bir tedbirdir; bu nedenle savunma alma şartı aranmaz.",
		legalBasis: "657 Sayılı DMK m.137–145"
	},
	{
		id: "idare-11",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 11,
		difficulty: "İleri",
		stem: "657 sayılı Devlet Memurları Kanunu m.94–97 uyarınca memurluktan çekilme (istifa) ve yeniden atanma yasaklarıyla ilgili aşağıdaki eşleştirmelerden hangisi doğrudur?",
		options: [
			"Usulüne uygun çekilenler (yerine atanan gelene kadar veya 1 ay bekleyenler) 1 yıl; usulüne uymadan çekilenler 2 yıl geçmeden dönemezler.",
			"Usulüne uygun çekilenler 6 ay; yerine atananın gelmesini veya 1 aylık süreyi beklemeden çekilenler 1 yıl; devir ve teslim ile yükümlü olup bu işlemi tamamlamadan çekilenler 3 yıl geçmeden Devlet memurluğuna alınamazlar.",
			"Olağanüstü hal, seferberlik ve savaş hallerinde yerine atanacaklar gelip işe başlamadıkça görevini bırakanlar 5 yıl geçtikten sonra yeniden atanabilirler.",
			"Mezuniyetsiz ve mazeretsiz olarak kesintisiz 5 gün göreve gelmeyen memur müstafi sayılır ve 6 ay süreyle memurluğa dönemez.",
			"Çekilme isteğini yazılı olarak bildiren memur, amiri kabul etmese dahi aynı gün görevini terk edebilir ve bekleme süresine tabi değildir."
		],
		correctIndex: 1,
		explanation: "657 DMK m.94 ve m.97 uyarınca: usulüne uygun çekilenler 6 ay, bekleme süresine (yerine atanan gelene kadar en fazla 1 ay) uymadan çekilenler 1 yıl, devir-teslim yapmadan çekilenler 3 yıl geçmeden memuriyete alınamazlar; OHAL/seferberlik/savaş halinde izinsiz görev bırakanlar ise hiçbir surette Devlet memurluğuna alınamazlar; müstafi sayılma süresi ise kesintisiz 10 gündür.",
		legalBasis: "657 Sayılı DMK m.94, m.96, m.97"
	},
	{
		id: "idare-12",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 12,
		difficulty: "İleri",
		stem: "2577 sayılı İdari Yargılama Usulü Kanunu’nun (İYUK) 14. maddesine göre dava dilekçeleri üzerinde yapılacak \"ilk inceleme\" hususlarının kanundaki inceleme sırası aşağıdakilerin hangisinde doğru verilmiştir?",
		options: [
			"Ehliyet – Süre aşımı – Görev ve yetki – Husumet – İdari merci tecavüzü",
			"Görev ve yetki – İdari merci tecavüzü – Ehliyet – İdari davaya konu olacak kesin ve yürütülmesi gereken işlem olup olmadığı – Süre aşımı – Husumet – m.3 ve m.5’e uygunluk",
			"Süre aşımı – Görev ve yetki – Husumet – Ehliyet – İdari merci tecavüzü",
			"İdari merci tecavüzü – Süre aşımı – Görev ve yetki – Ehliyet – Kesin ve yürütülmesi gereken işlem",
			"m.3 ve m.5’e uygunluk – Görev ve yetki – Ehliyet – Süre aşımı – Husumet"
		],
		correctIndex: 1,
		explanation: "2577 sayılı İYUK m.14/3 uyarınca dilekçeler şu sırayla incelenir: a) Görev ve yetki, b) İdari merci tecavüzü, c) Ehliyet, d) İdari davaya konu olacak kesin ve yürütülmesi gereken bir işlem olup olmadığı, e) Süre aşımı, f) Husumet, g) 3. ve 5. maddelere uygun olup olmadıkları.",
		legalBasis: "2577 Sayılı İYUK m.14"
	},
	{
		id: "idare-13",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 13,
		difficulty: "İleri",
		stem: "2577 sayılı İYUK m.11’e göre kendisine bir idari işlem tebliğ edilen ilgili, tebliğden sonraki 20. günde bir üst makama (yoksa işlemi yapmış olan makama) başvurarak işlemin kaldırılmasını istemiştir. İdarenin 30 gün boyunca hiçbir cevap vermemesi halinde, ilgilinin (genel 60 günlük dava açma süresine tabi idare mahkemesinde) kalan dava açma süresi ve zımni ret tarihi hakkında aşağıdakilerden hangisi doğrudur?",
		options: [
			"İstek 60. günün sonunda zımnen reddedilmiş sayılır ve yeni baştan 60 gün dava açma süresi başlar.",
			"Başvurunun yapıldığı tarihten itibaren 30 gün geçmesiyle istek reddedilmiş sayılır; başvuru öncesinde 20 gün geçtiği için 30 günlük zımni ret süresinin bitimini izleyen günden itibaren kalan 40 gün içinde dava açılabilir.",
			"Üst makama başvuru dava açma süresini keser; zımni ret tarihinden itibaren yeniden 60 gün süre işler.",
			"İdare 30 gün içinde cevap vermese bile ilgili 6 ay daha cevap beklemek zorundadır.",
			"Zımni ret tarihinden itibaren yalnızca 15 gün içinde dava açılabilir."
		],
		correctIndex: 1,
		explanation: "7331 sayılı Kanun değişikliği sonrası İYUK m.11 uyarınca üst makama başvuru, işlemeye başlamış olan dava açma süresini durdurur (kesmez). 30 gün içinde cevap verilmezse istek reddedilmiş sayılır ve durmuş olan dava açma süresi (60 - 20 = 40 gün) kaldığı yerden işlemeye devam eder.",
		legalBasis: "2577 Sayılı İYUK m.11 (7331 s.K. değ.)"
	},
	{
		id: "idare-14",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 14,
		difficulty: "İleri",
		stem: "2577 sayılı İYUK m.27 uyarınca \"yürütmenin durdurulması\" (YD) kurumuna ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Danıştay veya idari mahkemeler, idari işlemin uygulanması halinde telafisi güç veya imkansız zararların doğması ve idari işlemin açıkça hukuka aykırı olması şartlarının birlikte gerçekleşmesi durumunda, davalı idarenin savunması alındıktan veya savunma süresi geçtikten sonra gerekçe göstererek yürütmenin durdurulmasına karar verebilir.",
			"Uygulanmakla etkisi tükenecek olan idari işlemlerin yürütülmesi, savunma alındıktan sonra yeniden karar verilmek üzere, idarenin savunması alınmaksızın da durdurulabilir.",
			"Yürütmenin durdurulması istemleri hakkında verilen kararlara karşı, kararın tebliğini izleyen günden itibaren 7 gün içinde bir defaya mahsus olmak üzere itiraz edilebilir.",
			"Aynı sebeplere dayanılarak ikinci kez yürütmenin durdurulması isteminde bulunulamaz.",
			"Kamu görevlileri hakkında tesis edilen atama, naklen atama, görev ve unvan değişikliği işlemleri hiçbir koşulda uygulanmakla etkisi tükenecek işlem sayılmaz ve savunma alınmadan YD kararı verilebilir."
		],
		correctIndex: 4,
		explanation: "İYUK m.27/2’nin açık düzenlemesine göre kamu görevlileri hakkında tesis edilen atama, naklen atama, görev ve unvan değişikliği, geçici veya sürekli görevlendirmelere ilişkin idari işlemler \"uygulanmakla etkisi tükenecek işlemlerden sayılmaz\"; dolayısıyla bu işlemlerde davalı idarenin savunması alınmadan (veya savunma süresi geçmeden) yürütmenin durdurulması kararı verilemez.",
		legalBasis: "2577 Sayılı İYUK m.27"
	},
	{
		id: "idare-15",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 15,
		difficulty: "İleri",
		stem: "2577 sayılı İYUK m.12 ve m.13 uyarınca tam yargı davalarının açılma usulüne ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İdari işlemlerden hakları ihlal edilenler doğrudan tam yargı davası açabilecekleri gibi, iptal ve tam yargı davalarını birlikte de açabilirler.",
			"İdari işlem nedeniyle önce iptal davası açanlar, bu davanın karara bağlanması üzerine (veya kararın kesinleşmesiyle) kanun yollarına göre tebliğden itibaren 60 günlük dava açma süresi içinde tam yargı davası açabilirler.",
			"İdari eylemlerden hakları ihlal edilenlerin idari dava açmadan önce, eylemi öğrendikleri tarihten itibaren 1 yıl ve her halde eylem tarihinden itibaren 5 yıl içinde ilgili idareye başvurup haklarının yerine getirilmesini istemeleri zorunludur.",
			"İdareye m.13 kapsamında yapılan ön başvuru 30 gün içinde cevap verilmemek suretiyle zımnen reddedilirse, bu 30 günlük sürenin bitimini izleyen günden itibaren 60 gün içinde tam yargı davası açılabilir.",
			"Adli yargıda yanlışlıkla açılan tam yargı davasının görev yönünden reddi kararının kesinleşmesinden itibaren idari yargıda açılacak davalarda 30 günlük genel ek süre içinde dahi ön karar (m.13) başvurusu yapılmamışsa dava doğrudan reddedilir."
		],
		correctIndex: 4,
		explanation: "İYUK m.13/2 uyarınca görevli olmayan adli yargı mercilerine açılan tam yargı davasının görev yönünden reddi halinde, sonradan idari yargı mercilerine açılacak davalarda idareye başvurma (ön karar) şartı aranmaz; İYUK m.9 gereği adli yargının görevsizlik kararının kesinleşmesini izleyen günden itibaren 30 gün içinde idari yargıda dava açılır.",
		legalBasis: "2577 Sayılı İYUK m.9, m.12, m.13"
	},
	{
		id: "idare-16",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 16,
		difficulty: "İleri",
		stem: "2942 sayılı Kamulaştırma Kanunu hükümlerine göre kamulaştırma süreci ve dava yollarıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Belediye encümeninin kamu yararı kararı ilçelerde kaymakam, il merkezlerinde vali tarafından; köy ihtiyar meclisinin kamu yararı kararı ise ilçelerde kaymakam, merkez ilçede vali tarafından onaylanır.",
			"İdare, kamulaştırma bedelinin tespiti ve taşınmazın idare adına tescili için taşınmazın bulunduğu yer Asliye Hukuk Mahkemesine başvurur.",
			"Malik, kamulaştırma işleminin iptali için tebligat tarihinden itibaren 30 gün içinde idari yargıda iptal davası açabilir.",
			"Taşınmaz malın kamulaştırma bedelinin kesinleşmesinden itibaren 5 yıl içinde kamulaştırma amacına uygun hiçbir işlem veya tesisat yapılmazsa, eski malik bedeli yasal faiziyle ödeyerek 1 yıl içinde taşınmazını geri alabilir.",
			"2942 sayılı Kanun m.27 kapsamındaki acele kamulaştırma kararları, ilgili belediye meclisinin talebi üzerine doğrudan Çevre, Şehircilik ve İklim Değişikliği Bakanı tarafından verilir."
		],
		correctIndex: 4,
		explanation: "2942 sayılı Kanun m.27 uyarınca acele kamulaştırma; yurt savunması ihtiyacına veya aceleliğine Cumhurbaşkanınca karar alınacak hallerde ya da özel kanunlarda öngörülen olağanüstü durumlarda Cumhurbaşkanı kararı ile (kıymet takdiri dışındaki işlemler sonradan tamamlanmak üzere) gerçekleştirilir.",
		legalBasis: "2942 Sayılı Kamulaştırma Kanunu m.6, m.10, m.14, m.23, m.27"
	},
	{
		id: "idare-17",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 17,
		difficulty: "İleri",
		stem: "Kamu mallarının türleri ve hukuki rejimine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Sahipsiz mallar (kıyılar, kayalar, tepeler, dağlar ve onlardan çıkan kaynaklar) ile orta malları (meralar, yaylaklar, kışlaklar, yollar, meydanlar) herkesin doğrudan ortak yararlanmasına açık kamusal mallardır.",
			"Hizmet malları (hükümet konakları, okullar, devlet hastaneleri), kamu hizmetinin görülmesine tahsis edilmiş olup tahsis kararı kaldırılmadıkça özel mala dönüşmezler.",
			"Kamu malları devir ve ferağ edilemez, zamanaşımı yoluyla iktisap edilemez, haczedilemez ve kamulaştırılamaz.",
			"Kamu mallarının özel kişilerce izinsiz işgali (fuzuli şagil) halinde, 2886 sayılı Devlet İhale Kanunu m.75 uyarınca ecrimisil talep edilir ve taşınmaz mülki idare amirince en geç 15 gün içinde tahliye ettirilir.",
			"Kamu mallarının tahsis amacına aykırı biçimde belediye encümeni kararıyla icra takibine konu edilerek haczedilmesi mümkündür."
		],
		correctIndex: 4,
		explanation: "Kamu malları haczedilemez ve cebri icraya konu edilemez; 5393 sayılı Belediye Kanunu m.15/son ve İİK m.82 uyarınca da belediyelerin kamu hizmetinde fiilen kullanılan malları haczedilemez.",
		legalBasis: "2886 Sayılı Kanun m.75 · 5393 Sayılı Kanun m.15 · 3621 Sayılı Kıyı Kanunu"
	},
	{
		id: "idare-18",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 18,
		difficulty: "İleri",
		stem: "657 sayılı Devlet Memurları Kanunu’nda düzenlenen izin hakları ve adaylık statüsüyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Hizmet süresi 1 yıldan 10 yıla kadar (10 yıl dahil) olan devlet memurlarının yıllık izin süresi 20 gün, 10 yıldan fazla olanların ise 30 gündür.",
			"Memura eşinin doğum yapması halinde isteği üzerine 10 gün babalık izni; kendisinin veya çocuğunun evlenmesi ya da eş, çocuk, anne, baba veya kardeşinin ölümü halinde isteği üzerine 7 gün mazeret izni verilir.",
			"Adaylık süresi 1 yıldan az, 2 yıldan çok olamaz ve adaylık süresi içinde aday memurun başka kurumlara nakli yapılamaz.",
			"Adaylık devresi içinde veya sonunda başarısız olanların memurlukla ilişkileri kesilir ve sağlık nedenleri hariç 3 yıl süreyle Devlet memurluğuna alınmazlar.",
			"Bir önceki yıl kullanılmayan yıllık izinler memurun talebi halinde takip eden beş yıl boyunca biriktirilerek topluca kullanılabilir."
		],
		correctIndex: 4,
		explanation: "657 DMK m.103 uyarınca birbirini izleyen iki yılın izni bir arada verilebilir; cari yıl ile bir önceki yıl hariç, önceki yıllara ait kullanılmayan izin hakları düşer (5 yıl biriktirilemez).",
		legalBasis: "657 Sayılı DMK m.54, m.56–57, m.102–104"
	},
	{
		id: "idare-19",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 19,
		difficulty: "İleri",
		stem: "4734 sayılı Kamu İhale Kanunu ve 2886 sayılı Devlet İhale Kanunu arasındaki temel farklar ve idari başvuru yollarıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"4734 sayılı Kanun idarelerin mal/hizmet alımları ile yapım işlerini (gider ihalelerini); 2886 sayılı Kanun ise satım, kiraya verme, trampa ve mülkiyetin gayri ayni hak tesisi gibi gelir getirici işlemleri düzenler.",
			"4734 sayılı Kanunda temel ihale usulleri açık ihale, belli istekliler arasında ihale ve pazarlık usulüdür; doğrudan temin bir ihale usulü değil istisnai bir alım yöntemidir.",
			"4734 sayılı Kanun kapsamındaki ihale sürecine ilişkin hukuka aykırılık iddialarında ilgililer öncelikle ihaleyi yapan idareye şikayet, ardından Kamu İhale Kurumuna (KİK) itirazen şikayet başvurusunda bulunmak zorundadır.",
			"Şikayet ve itirazen şikayet başvuruları, dava açılması öncesi tüketilmesi gereken zorunlu idari başvuru yollarıdır.",
			"4734 sayılı Kanuna göre ihaleyi kazanan yükleniciyle imzalanan ihale sözleşmesinin uygulanmasından doğan uyuşmazlıklar idari yargıda görülür."
		],
		correctIndex: 4,
		explanation: "4734 sayılı Kanun kapsamındaki ihale sürecinde sözleşme imzalanana kadar yapılan işlemler idari işlem olup idari yargının (itirazen şikayet sonrası KİK kararına karşı idare mahkemesi) görev alanına girer; ancak sözleşme imzalandıktan sonra sözleşmenin uygulanmasından doğan uyuşmazlıklar 4735 sayılı Kanun gereği özel hukuk hükümlerine tabi olduğundan adli yargıda görülür.",
		legalBasis: "4734 Sayılı KİK m.18, m.22, m.54–56 · 4735 Sayılı Kanun · 2886 Sayılı DİK"
	},
	{
		id: "idare-20",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 20,
		difficulty: "İleri",
		stem: "2577 sayılı İYUK’ta (6545 sayılı Kanun sonrası) düzenlenen kanun yolları (istinaf, temyiz ve kararların uygulanması) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İdare ve vergi mahkemelerinin kararlarına karşı, başka kanunlarda farklı süre öngörülse dahi kararın tebliğinden itibaren 30 gün içinde Bölge İdare Mahkemesine (BİM) istinaf yoluna başvurulabilir.",
			"Bölge İdare Mahkemesi kararları kural olarak kesindir; ancak İYUK m.46’da sayılan davalara (düzenleyici işlemler, parasal sınırı aşan tam yargı ve vergi davaları, meslekten çıkarma, imar/kamulaştırma/ihale vb.) ilişkin BİM kararlarına karşı 30 gün içinde Danıştay’da temyiz yoluna başvurulabilir.",
			"2577 sayılı İYUK’ta olağan kanun yolu olarak \"kararın düzeltilmesi\" yolu 2014 yılında (6545 s.K.) yürürlükten kaldırılmıştır.",
			"İdari yargı mercilerince verilen esasa ve yürütmenin durdurulmasına ilişkin kararların icaplarına göre idare, gecikmeksizin ve kararın tebliğinden itibaren en geç 30 gün içinde işlem tesis etmeye veya eylemde bulunmaya mecburdur.",
			"İstinaf incelemesi sırasında Bölge İdare Mahkemesi, ilk derece mahkemesi kararını hukuka uygun bulmazsa dosyayı her halde yeniden karar verilmek üzere ilk derece mahkemesine geri göndermek zorundadır."
		],
		correctIndex: 4,
		explanation: "İYUK m.45/4 uyarınca BİM, ilk derece mahkemesi kararını hukuka uygun bulmadığı takdirde istinaf başvurusunun kabulü ile ilk derece mahkemesi kararının kaldırılmasına karar vererek işin esası hakkında kendisi yeniden hüküm kurar (sadece ilk inceleme üzerine verilen kararlara karşı vb. istisnai hallerde geri gönderir).",
		legalBasis: "2577 Sayılı İYUK m.28, m.45, m.46"
	},
	{
		id: "idare-21",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 21,
		difficulty: "İleri",
		stem: "5326 sayılı Kabahatler Kanunu uyarınca idari yaptırımlara karşı başvuru ve yargı yoluyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İdari para cezası ve mülkiyetin kamuya geçirilmesine ilişkin idari yaptırım kararlarına karşı, kanunda aksine hüküm yoksa kararın tebliği veya tefhimi tarihinden itibaren en geç 15 gün içinde Sulh Ceza Hakimliğine başvurulabilir.",
			"Kanunda açıkça idari yargı yoluna gidileceği öngörülen özel haller (ör. SPK, EPDK, Rekabet Kurulu, RTÜK cezaları) ile idari yargının görev alanına giren bir işlemle birlikte verilen idari yaptırımlara karşı idare mahkemesinde dava açılır.",
			"İdari yaptırım kararına karşı sulh ceza hakimliğine başvuruda bulunulması kararın yerine getirilmesini kendiliğinden durdurmaz.",
			"Kabahatler Kanunu kapsamındaki idari para cezaları maktu veya nispi olarak kanunla öngörülür; ancak Cumhurbaşkanı ve valiler de genel emirle doğrudan yeni kabahat türü ve idari para cezası miktarı ihdas edebilir.",
			"İdari para cezasını kanun yoluna başvurmadan önce ödeyen kişiden cezanın dörtte üçü (3/4) tahsil edilir (peşin ödeme indirimi)."
		],
		correctIndex: 3,
		explanation: "5326 sayılı Kabahatler Kanunu m.4’te düzenlenen kanunilik ilkesi uyarınca hangi fiillerin kabahat oluşturduğu ancak kanunla belirlenir (yürütme veya mülki idare amirleri yalnızca kanunun açıkça yetki verdiği çerçevede emir/yasak kapsamını belirleyebilir; kendi başına yeni kabahat veya ceza miktarı ihdas edemezler).",
		legalBasis: "5326 Sayılı Kabahatler Kanunu m.4, m.17, m.27"
	},
	{
		id: "idare-22",
		subjectId: "idare",
		category: "ALAN",
		numberInSubject: 22,
		difficulty: "İleri",
		stem: "2247 sayılı Uyuşmazlık Mahkemesinin Kuruluş ve İşleyişi Hakkında Kanun ve 1982 Anayasası m.158 uyarınca Uyuşmazlık Mahkemesiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Adli ve idari yargı mercileri arasındaki görev ve hüküm uyuşmazlıklarını kesin olarak çözümlemeye yetkilidir.",
			"Uyuşmazlık Mahkemesinin başkanlığını Anayasa Mahkemesince kendi üyeleri arasından görevlendirilen üye yapar.",
			"Diğer mahkemelerle Anayasa Mahkemesi arasındaki görev uyuşmazlıklarında Anayasa Mahkemesinin kararı esas alınır.",
			"Adli yargıda açılan bir davada davalı idare tarafından görev itirazında bulunulması ve itirazın reddedilmesi üzerine, ilgili Başsavcı tarafından olumlu görev uyuşmazlığı çıkarılabilir.",
			"Hüküm uyuşmazlığının doğabilmesi için adli ve idari yargı mercilerince verilen çelişkili kararların kesinleşmiş olması şart değildir; istinaf aşamasındaki kararlar için de hüküm uyuşmazlığı başvurusu yapılabilir."
		],
		correctIndex: 4,
		explanation: "2247 sayılı Kanun m.24 uyarınca hüküm uyuşmazlığının doğabilmesi için adli ve idari yargı mercilerinden en az ikisi tarafından, görevle ilgili olmaksızın kesin olarak verilmiş veya kesinleşmiş, aynı konuya ve sebebe ilişkin, taraflarından en az biri aynı olan ve kararlar arasındaki çelişki yüzünden hakkın yerine getirilmesi olanaksız bulunan haller gereklidir.",
		legalBasis: "1982 Anayasası m.158 · 2247 Sayılı Kanun m.17, m.24"
	}
];
// src/data/questions/idari_mahalli_ekonomi.ts
var IDARI_MAHALLI_EKONOMI_QUESTIONS = [
	{
		id: "idari_yapi-01",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 123. maddesinde düzenlenen \"idarenin bütünlüğü\" ilkesini sağlayan \"hiyerarşi\" ve \"idari vesayet\" denetimleri arasındaki hukuki farklara ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Hiyerarşi aynı kamu tüzel kişiliği içinde geçerliyken, idari vesayet merkezi idare ile ayrı kamu tüzel kişiliğine sahip yerinden yönetim kuruluşları arasında uygulanır.",
			"Hiyerarşi yetkisi kanunda açıkça yazılmasa dahi idarenin doğasından doğan olağan bir yetkidir; idari vesayet yetkisi ise istisnai olup ancak kanunla öngörülen hallerde kullanılabilir.",
			"Hem hiyerarşik denetim hem de idari vesayet denetimi kural olarak yalnızca hukukilik denetimini kapsar; yerindelik denetimi hiçbir şekilde idari vesayette uygulanamaz.",
			"Hiyerarşik amir, kanunda özel olarak yasaklanmadıkça astın işlemlerini iptal edebilir, geri alabilir, değiştirebilir veya düzeltilmesini isteyebilir; ancak kanunda açık yetki olmadıkça astın yerine geçip doğrudan işlem tesis edemez.",
			"İdari vesayet makamı, kanunda açıkça istisna öngörülmedikçe yerinden yönetim organının yerine geçerek onun adına doğrudan idari işlem tesis edemez (ikame yasağı)."
		],
		correctIndex: 2,
		explanation: "Hiyerarşi denetimi hem hukuka uygunluk hem de yerindelik denetimini içerir; idari vesayet de kural olarak hukukilik denetimi olmakla birlikte kanunda açıkça öngörülen hallerde (ör. onay yetkilerinde) yerindelik denetimini de kapsayabilir.",
		legalBasis: "1982 Anayasası m.123, m.127/5"
	},
	{
		id: "idari_yapi-02",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "5442 sayılı İl İdaresi Kanunu’nun 2. maddesi uyarınca mülki idare bölümlerinin kurulması ve değiştirilmesine ilişkin aşağıdaki yetki eşleştirmelerinden hangisi doğrudur?",
		options: [
			"Yeni il ve ilçe kurulması, kaldırılması, merkezlerinin belirtilmesi, adlarının değiştirilmesi ve bir ilçenin başka bir ile bağlanması Cumhurbaşkanı kararıyla yapılır.",
			"Bir köy veya kasabanın aynı il içinde bir ilçeden diğerine bağlanması, yeniden köy kurulması ve köy adlarının değiştirilmesi doğrudan Valinin kararıyla kesinleşir.",
			"Bir köy veya kasabanın aynı il içinde bir ilçeden diğerine bağlanması, İçişleri Bakanlığının kararı ve Cumhurbaşkanının tasdiki (onayı) ile yapılır.",
			"Yeniden köy kurulması ve yerinin değiştirilmesi İçişleri Bakanlığı kararıyla kesinleşir; Cumhurbaşkanı onayına sunulmaz.",
			"İl ve ilçe sınırlarının değiştirilmesi için yalnızca İl Genel Meclisi kararının Resmi Gazete’de yayımlanması yeterlidir."
		],
		correctIndex: 2,
		explanation: "5442 sayılı Kanun m.2’ye göre: il ve ilçe kurulması, kaldırılması, merkez ve adlarının değiştirilmesi, bir ilçenin başka ile bağlanması kanun ile; bucak kurulması/kaldırılması ile bir köy veya kasabanın aynı il içinde başka ilçeye bağlanması İçişleri Bakanlığının kararı ve Cumhurbaşkanının tasdiki ile; yeniden köy kurulması, yerinin ve adının değiştirilmesi, aynı ilçe içinde bağlanması ise Çevre/İçişleri mevzuatı gereği İçişleri Bakanlığının tasvibi/tasdiki ile yapılır.",
		legalBasis: "5442 Sayılı İl İdaresi Kanunu m.2"
	},
	{
		id: "idari_yapi-03",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "5442 sayılı İl İdaresi Kanunu’na göre \"Vali\" ve \"Kaymakam\"ın hukuki statüsü ve yetkileri karşılaştırıldığında aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Vali ilde Devletin ve Cumhurbaşkanının temsilcisi ve idari yürütme vasıtasıdır; Kaymakam ise ilçede yalnızca Cumhurbaşkanının idari yürütme vasıtasıdır (Devleti temsil etmez).",
			"Vali 3 No’lu CBK I sayılı cetvel kapsamında doğrudan Cumhurbaşkanı kararıyla atanan istisnai memurdur; Kaymakam ise güvenceli meslek memurudur.",
			"Vali kanunların ve CBK’ların verdiği yetkiye dayanarak genel emir çıkarabilir ve aykırı davrananlara Kabahatler Kanunu m.32 uyarınca idari para cezası uygulanmasını sağlayabilir; Kaymakam genel emir çıkaramaz.",
			"Vali ilde yabancı konsolosluklarla ve komşu devletlerin sınır makamlarıyla doğrudan yazışabilir; Kaymakam yalnızca valilik aracılığıyla yazışma yapabilir.",
			"Hem Vali hem de Kaymakam, 1982 Anayasası m.126 uyarınca doğrudan \"yetki genişliği\" ilkesine dayanarak merkezi idare adına merkeze danışmadan karar alma yetkisine sahiptir."
		],
		correctIndex: 4,
		explanation: "1982 Anayasası m.126/2’de \"İllerin idaresi yetki genişliği esasına dayanır\" hükmü yer alır; dolayısıyla yetki genişliği ilkesi yalnızca il idaresinin başı olan Valiye tanınmıştır, Kaymakam yetki genişliğine sahip değildir.",
		legalBasis: "1982 Anayasası m.126 · 5442 Sayılı Kanun m.9, m.11/C, m.27"
	},
	{
		id: "idari_yapi-04",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "5442 sayılı İl İdaresi Kanunu m.11 ve m.32 uyarınca Valinin ve Kaymakamın kolluk ve olağanüstü durum yetkileriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Vali, il sınırları içinde bulunan genel ve özel bütün kolluk kuvvet ve teşkilatının amiridir.",
			"Vali, il içinde çıkabilecek toplumsal olayları elindeki kolluk kuvvetleriyle bastıramayacağını anlarsa, en yakın askeri birlik komutanlığından yardım isteyebilir; askeri komutanlık bu talebi gecikmeksizin yerine getirmek zorundadır.",
			"Vali, kamu düzeni ve güvenliğinin olağan hayatı durduracak şekilde bozulması halinde belirli kişilerin il sınırlarına giriş-çıkışını 15 günü geçmemek üzere sınırlayabilir ve belirli yerlere girişi yasaklayabilir.",
			"Kaymakam, ilçe sınırları içindeki genel ve özel kolluk kuvvetlerinin amiridir; suç işlenmesini önlemek ve kamu düzenini korumak için gereken tedbirleri alır.",
			"Kaymakam, ilçede asayişin bozulması durumunda kolluk kuvvetlerinin yetersiz kalması halinde ilçedeki askeri birliklerin komutanına doğrudan harekat emri vererek birlikleri sevk ve idare eder."
		],
		correctIndex: 4,
		explanation: "5442 sayılı Kanun m.32 ve m.11/D uyarınca Kaymakam olağanüstü ve acele hallerde en yakın askeri komutanlığa bildirimde bulunup yardım isteyebilir ancak askeri birliklerin komuta, sevk ve idaresi askeri komutanlığa aittir; mülki amir askeri birliklere harekat emri veremez.",
		legalBasis: "5442 Sayılı İl İdaresi Kanunu m.11, m.32"
	},
	{
		id: "idari_yapi-05",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "5442 sayılı İl İdaresi Kanunu m.57 ve m.58’de düzenlenen \"İl İdare Kurulu\" ve \"İlçe İdare Kurulu\"nun oluşumuyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İl İdare Kurulu; Valinin başkanlığında Hukuk İşleri Müdürü, Defterdar, Milli Eğitim Müdürü, Çevre-Şehircilik/Bayındırlık Müdürü, Sağlık Müdürü ve Tarım-Orman Müdüründen oluşur.",
			"İlçe İdare Kurulu; Kaymakamın başkanlığında Yazı İşleri Müdürü, Malmüdürü, İlçe Sağlık Müdürü (Hükümet Tabibi), İlçe Milli Eğitim Müdürü ve İlçe Tarım/Orman Müdüründen (Veteriner/Ziraat temsilcisi) oluşur.",
			"Vali ve Kaymakam gerekli gördükleri hallerde diğer idare şube başkanlarını da bilgi almak üzere kurul toplantılarına çağırabilirler; ancak bu kişilerin oy hakkı yoktur.",
			"İl ve İlçe İdare Kurullarının adli ve idari yargı yetkileri bugün tümüyle kaldırılmış olup yalnızca idari ve istişari kararlar alırlar.",
			"İl ve İlçe İdare Kurullarında oyların eşitliği halinde toplantıya katılan en kıdemli müdürün oyu iki oy sayılır."
		],
		correctIndex: 4,
		explanation: "5442 sayılı Kanun m.61 uyarınca İl ve İlçe İdare Kurullarında oyların eşitliği halinde Kurul Başkanının (Vali veya Kaymakamın) bulunduğu tarafın oyu üstün sayılır.",
		legalBasis: "5442 Sayılı İl İdaresi Kanunu m.57–61"
	},
	{
		id: "idari_yapi-06",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 6,
		difficulty: "İleri",
		stem: "5442 sayılı İl İdaresi Kanunu uyarınca Kaymakamın ilçedeki kamu görevlileri ve adli/askeri makamlarla ilişkilerine dair aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Kaymakam, ilçedeki genel idare memurları (adli ve askeri makamlar hariç) hakkında 657 DMK uyarınca uyarma ve kınama cezası verebilir; daha ağır disiplin cezaları için teklifte bulunabilir.",
			"Kaymakam, ilçe idare şube başkanları hakkındaki görevden uzaklaştırma tedbirini ancak valinin muvafakati ile uygulayabilir; diğer ilçe memurları için doğrudan uygulayıp valiye bildirir.",
			"Kaymakam, ilçedeki adli ve askeri daireler dışındaki bütün devlet daire ve müesseselerini bizzat veya vasıtasıyla denetleyebilir.",
			"İlçe idare şube başkanlarının yıllık izinleri kaymakamın görüşü alınarak vali veya ilgili amirlerce; diğer ilçe memurlarının izinleri ise ilgili şube başkanının inhası üzerine kaymakam tarafından verilir.",
			"Kaymakam, ilçedeki adli işlerin gecikmesini önlemek amacıyla Cumhuriyet başsavcılığı ve mahkeme kalemlerindeki derdest dosyaları bizzat teftiş edip talimat verebilir."
		],
		correctIndex: 4,
		explanation: "5442 sayılı Kanun m.29 ve Anayasa m.138 gereği Kaymakam, hakimlerin ve Cumhuriyet savcılarının yargısal görevlerine müdahale edemez; adliyeyi ve cezaevlerinin yargısal işleyişini teftiş edemez (yalnızca cezaevlerinin sağlık ve koruma şartlarını genel idari gözetim kapsamında inceleyebilir).",
		legalBasis: "5442 Sayılı İl İdaresi Kanunu m.29–34"
	},
	{
		id: "idari_yapi-07",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 7,
		difficulty: "İleri",
		stem: "1 No’lu Cumhurbaşkanlığı Kararnamesi uyarınca Cumhurbaşkanlığı Merkez Teşkilatı içinde yer alan \"Politika Kurulları\" ve \"Ofisler\" arasındaki yapısal farklara ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Cumhurbaşkanlığı Ofisleri (Dijital Dönüşüm, Finans, İnsan Kaynakları, Yatırım Ofisleri) kamu tüzel kişiliğini haiz, idari ve mali özerkliğe sahip özel bütçeli kuruluşlardır.",
			"Cumhurbaşkanlığı Politika Kurulları doğrudan Cumhurbaşkanına bağlı danışma ve politika geliştirme organları olup ayrı bir kamu tüzel kişilikleri yoktur.",
			"Cumhurbaşkanı, Politika Kurullarının başkanıdır ve kurul üyeleri en az üç kişiden oluşur.",
			"Cumhurbaşkanlığı Politika Kurulları, bakanlıkların ve kamu kurumlarının uyguladığı projelere karşı doğrudan iptal veya yürütmeyi durdurma kararı alma yetkisine sahiptir.",
			"1 No’lu CBK kapsamında İdari İşler Başkanı, en yüksek devlet memuru sıfatını taşır."
		],
		correctIndex: 3,
		explanation: "1 No’lu CBK uyarınca Politika Kurulları Cumhurbaşkanına politika önerileri sunan ve uygulamaları izleyip raporlayan istişari/politika organlarıdır; bakanlıkların idari işlemlerini iptal veya yürütmesini durdurma gibi icrai/yargısal yetkileri yoktur.",
		legalBasis: "1 No’lu Cumhurbaşkanlığı Kararnamesi"
	},
	{
		id: "idari_yapi-08",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 8,
		difficulty: "İleri",
		stem: "1 No’lu Cumhurbaşkanlığı Kararnamesi ve 1982 Anayasası m.106 çerçevesinde Bakanlık teşkilat yapısıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Bakanlıkların kurulması, kaldırılması, görev ve yetkileri, teşkilat yapısı ile merkez ve taşra teşkilatlarının kurulması Cumhurbaşkanlığı kararnamesiyle düzenlenir.",
			"Bakanlar, Türkiye Büyük Millet Meclisi üyeleri veya milletvekili seçilme yeterliğine sahip olanlar arasından Cumhurbaşkanı tarafından atanır ve görevden alınır; milletvekili olanlar bakan atanırsa TBMM üyelikleri sona erer.",
			"Bakan yardımcıları, bakanın emrinde ve ona bağlı olarak görev yapar; bakanlıklarda teşkilat hiyerarşisi içinde bakandan sonra gelen en üst amirlerdir.",
			"Jandarma Genel Komutanlığı, Sahil Güvenlik Komutanlığı ve Emniyet Genel Müdürlüğü, İçişleri Bakanlığının \"bağlı kuruluşları\" arasında yer alır.",
			"Bakanlıkların taşra teşkilatları yalnızca bölge müdürlükleri şeklinde kurulabilir; il ve ilçe teşkilatları ancak kanunla ihdas edilebilir."
		],
		correctIndex: 4,
		explanation: "Anayasa m.106/son ve 1 No’lu CBK uyarınca bakanlıkların merkez ve taşra teşkilatlarının (bölge, il ve ilçe birimleri dahil) kurulması Cumhurbaşkanlığı kararnamesiyle düzenlenir.",
		legalBasis: "1982 Anayasası m.106 · 1 No’lu CBK"
	},
	{
		id: "idari_yapi-09",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 9,
		difficulty: "İleri",
		stem: "3 No’lu Üst Kademe Kamu Yöneticileri ile Kamu Kurum ve Kuruluşlarında Atama Usullerine Dair Cumhurbaşkanlığı Kararnamesi uyarınca I ve II sayılı cetvellerdeki atamalar karşılaştırıldığında aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Valiler ve Bakan Yardımcıları 3 No’lu CBK eki (I) sayılı cetvelde yer alır ve Cumhurbaşkanı kararıyla atanır.",
			"Kaymakamlar, Vali Yardımcıları ve İl Emniyet Müdürleri 3 No’lu CBK eki (II) sayılı cetvelde yer alır ve Cumhurbaşkanı onayı ile atanır.",
			"(I) sayılı cetvelde yer alan yöneticilerin görev süresi, atandıkları tarihte görevde bulunan Cumhurbaşkanının görev süresini geçemez; Cumhurbaşkanının görevi sona erdiğinde bunların görevi de kendiliğinden sona erer (yenisi atanıncaya kadar göreve devam ederler).",
			"Vali atanabilmek için kamuda en az 5 yıl çalışmış olma ve 4 yıllık yükseköğrenim mezunu olma gibi genel şartlar aranır; meslek memuru (mülki idare amiri) olma şartı mutlak değildir.",
			"(II) sayılı cetvelde yer alan Kaymakam ve Vali Yardımcılarının görev süreleri de her halükarda Cumhurbaşkanının görev süresinin bitimiyle birlikte kendiliğinden sona erer."
		],
		correctIndex: 4,
		explanation: "3 No’lu CBK m.4 gereği görev süresinin Cumhurbaşkanının görev süresiyle sınırlı olması kuralı yalnızca (I) sayılı cetveldeki üst kademe yöneticiler (Valiler, Bakan Yardımcıları vb.) için geçerlidir; (II) sayılı cetveldeki Kaymakam ve Vali Yardımcıları gibi meslek memurlarının görevi CB değişimiyle kendiliğinden sona ermez.",
		legalBasis: "3 No’lu CBK m.2–4, I ve II Sayılı Cetveller"
	},
	{
		id: "idari_yapi-10",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 10,
		difficulty: "İleri",
		stem: "3152 sayılı Kanun m.28/A (ve ilgili CBK düzenlemeleri) uyarınca büyükşehir belediyesi bulunan 30 ilde kurulan Yatırım İzleme ve Koordinasyon Başkanlıkları (YİKOB) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Valiye bağlı olarak görev yapar ve kamu tüzel kişiliğine sahiptir.",
			"Genel bütçe kapsamındaki kamu idarelerinin ildeki yatırım ve hizmetlerinin etkin biçimde yapılmasını, izlenmesini ve koordine edilmesini sağlar.",
			"112 Acil Çağrı Merkezi hizmetleri, temsil-tören-ağırlama işleri ve valiliklerce yürütülecek afete hazırlık hizmetlerini koordine eder.",
			"YİKOB, seçimle oluşan bir yerel yönetim birimi olup karar organı İl Genel Meclisidir.",
			"Merkezi idarenin taşrada yapacağı ancak kapasite eksikliği nedeniyle yürütemediği yatırım, yapım ve bakım işlerini gerektiğinde üstlenebilir."
		],
		correctIndex: 3,
		explanation: "YİKOB mahalli idare (yerel yönetim) değil, merkezi idarenin taşra teşkilatına bağlı kamu tüzel kişiliğini haiz özel bir taşra birimidir; seçimle gelen bir meclisi yoktur ve başkanı Vali, yürütme amiri ise Vali Yardımcısı/Başkandır.",
		legalBasis: "3152 Sayılı Kanun m.28/A · 6360 Sayılı Kanun"
	},
	{
		id: "idari_yapi-11",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 11,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 118. ve 160. maddeleri çerçevesinde merkezi idarenin yardımcı kuruluşları (MGK ve Sayıştay) ile ilgili aşağıdaki ifadelerden hangisi doğrudur?",
		options: [
			"Jandarma Genel Komutanı ve Emniyet Genel Müdürü Milli Güvenlik Kurulunun tabii üyeleridir.",
			"Milli Güvenlik Kurulu kararları yürütme organı bakımından hukuken bağlayıcı olup Cumhurbaşkanı kararlarına üstün tutulur.",
			"Sayıştay Başkan ve üyeleri Cumhurbaşkanı tarafından 12 yıllığına atanır.",
			"Sayıştayın kesin hükümleri hakkında ilgililer yazılı bildirim tarihinden itibaren 15 gün içinde bir kereye mahsus olmak üzere karar düzeltilmesi isteminde bulunabilirler; bu kararlar dolayısıyla idari yargı yoluna başvurulamaz.",
			"Sayıştay, mahalli idarelerin hesaplarını denetleyemez; bu denetim yalnızca İçişleri Bakanlığı mülkiye müfettişlerine aittir."
		],
		correctIndex: 3,
		explanation: "Anayasa m.160 uyarınca Sayıştay hem merkezi yönetim bütçesi kapsamındaki idareleri hem sosyal güvenlik kurumlarını hem de mahalli idareleri TBMM adına denetler ve kesin hükümlerine karşı 15 gün içinde karar düzeltme yolu açıktır (idari yargı kapalıdır); Başkan ve üyeleri TBMM tarafından seçilir; MGK’da Jandarma Genel Komutanı 2017’de çıkarılmıştır.",
		legalBasis: "1982 Anayasası m.118, m.160"
	},
	{
		id: "idari_yapi-12",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 12,
		difficulty: "İleri",
		stem: "1982 Anayasası m.108 ve 5 No’lu Cumhurbaşkanlığı Kararnamesi uyarınca Devlet Denetleme Kurulu (DDK) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Cumhurbaşkanlığına bağlı olup Başkan ve 8 üye olmak üzere toplam 9 üyeden oluşur; Başkan ve üyeleri Cumhurbaşkanı tarafından atanır.",
			"2017 Anayasa değişikliği ile Silahlı Kuvvetler de DDK’nın inceleme, araştırma ve denetleme kapsamına dahil edilmiştir.",
			"2017 Anayasa değişikliği ile DDK’ya, denetleme ve incelemenin yanı sıra doğrudan \"idari soruşturma\" yapma yetkisi de tanınmıştır.",
			"DDK, yargı organları hariç tüm kamu kurum ve kuruluşlarında, sermayesinin yarısından fazlasına bu kuruluşların katıldığı her türlü kuruluşta, kamu kurumu niteliğindeki meslek kuruluşlarında, işçi-işveren kuruluşlarında ve kamuya yararlı derneklerle vakıflarda denetim yapabilir.",
			"DDK, Cumhurbaşkanının talebine gerek olmaksızın kendi re’sen aldığı kararla tüm bakanlıklarda idari soruşturma başlatıp memurları görevden alabilir."
		],
		correctIndex: 4,
		explanation: "Anayasa m.108 uyarınca DDK inceleme, araştırma, denetleme ve idari soruşturma faaliyetlerini \"Cumhurbaşkanının isteği üzerine\" gerçekleştirir ve doğrudan memur görevden alma/atama yetkisine sahip değildir (tedbir önerir veya yetkili mercie bildirir).",
		legalBasis: "1982 Anayasası m.108 · 5 No’lu CBK"
	},
	{
		id: "idari_yapi-13",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 13,
		difficulty: "İleri",
		stem: "4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun uyarınca görevleri sebebiyle işledikleri suçlardan dolayı haklarında soruşturma izni vermeye yetkili mercilerle ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"İlçede görevli memurlar ve diğer kamu görevlileri hakkında: Kaymakam",
			"İlde ve merkez ilçede görevli memurlar ve diğer kamu görevlileri hakkında: Vali",
			"Bölge düzeyinde teşkilatlanan kurum ve kuruluşlarda görev yapan memurlar hakkında: Görev yaptıkları ilin Valisi",
			"Kaymakamlar ve Valiler hakkında: İçişleri Bakanı",
			"Cumhurbaşkanı kararıyla atanan merkez ve il teşkilatı memurları hakkında: İlgili Bakan (veya Cumhurbaşkanınca atananlarda Cumhurbaşkanı/yetkili organ)"
		],
		correctIndex: 3,
		explanation: "4483 sayılı Kanun m.3 uyarınca ilçede görevli memurlar için Kaymakam, il ve merkez ilçede görevliler ile Kaymakamlar hakkında Vali soruşturma izni verir; İçişleri Bakanı ise Valiler, büyükşehir belediye başkanları ile il ve merkez ilçe belediye başkanları hakkında soruşturma izni vermeye yetkilidir.",
		legalBasis: "4483 Sayılı Kanun m.3"
	},
	{
		id: "idari_yapi-14",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 14,
		difficulty: "İleri",
		stem: "4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun uyarınca ön inceleme süresi, soruşturma izni kararına itiraz süresi ve itirazı inceleyecek merci hakkında aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Yetkili merci, soruşturma izni konusundaki kararını suçun öğrenilmesinden itibaren ön inceleme dahil en geç 30 gün içinde verir; bu süre zorunlu hallerde 15 günü geçmemek üzere bir defa uzatılabilir.",
			"Soruşturma izni verilmesine ilişkin karara karşı hakkında inceleme yapılan memur, izin verilmemesine ilişkin karara karşı ise Cumhuriyet başsavcılığı veya şikayetçi itiraz yoluna gidebilir.",
			"İtiraz süresi, yetkili merciin kararının tebliğinden itibaren 10 gündür.",
			"Kaymakamın verdiği soruşturma izni veya izinsizlik kararlarına karşı itirazlar, yargı çevresindeki Bölge İdare Mahkemesine yapılır.",
			"İtiraz üzerine Bölge İdare Mahkemesi veya Danıştay Birinci Dairesi tarafından verilen kararlara karşı bir üst mahkemede temyiz yoluna başvurulabilir."
		],
		correctIndex: 4,
		explanation: "4483 sayılı Kanun m.9/son uyarınca itirazlar öncelikle incelenir ve en geç üç ay içinde karara bağlanır; itiraz üzerine Danıştay Birinci Dairesi veya Bölge İdare Mahkemesi tarafından verilen kararlar kesindir (temyiz yolu yoktur).",
		legalBasis: "4483 Sayılı Kanun m.7, m.9"
	},
	{
		id: "idari_yapi-15",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 15,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 135. maddesinde düzenlenen kamu kurumu niteliğindeki meslek kuruluşları (Barolar, TOBB, TMMOB, TTB vb.) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Kanunla kurulurlar ve organları kendi üyeleri tarafından kanunda gösterilen usullere göre yargı gözetimi altında gizli oyla seçilir.",
			"Kamu tüzel kişiliğine sahip olan hizmet yerinden yönetim kuruluşlarıdır.",
			"Meslek icra edebilmek için üyelik zorunludur; ancak kamu kurum ve kuruluşları ile kamu iktisadi teşebbüslerinde asli ve sürekli görevlerde çalışanların meslek kuruluşlarına girme mecburiyeti yoktur.",
			"Amaçları dışında faaliyet gösteren meslek kuruluşlarının sorumlu organlarının görevine, adalet bakanlığı veya ilgili bakanlığın istemi üzerine mahkeme kararıyla son verilir ve yerlerine yenileri seçilir.",
			"Milli güvenliğin, kamu düzeninin gerektirdiği hallerde gecikmesinde sakınca varsa Vali bir meslek kuruluşu organını görevden uzaklaştırırsa, bu kararını 7 gün içinde görevli hakimin onayına sunmak zorundadır."
		],
		correctIndex: 4,
		explanation: "Anayasa m.135/7 uyarınca milli güvenliğin, kamu düzeninin, suç işlenmesini veya suçun devamını önlemenin yahut yakalamanın gerektirdiği hallerde gecikmede sakınca varsa kanunla bir merci (Vali/İçişleri) meslek kuruluşunu faaliyetten men ile yetkilendirilebilir; ancak bu merciin kararı 24 saat içinde görevli hakimin onayına sunulur ve hakim kararını 48 saat içinde açıklar, aksi halde bu idari karar kendiliğinden yürürlükten kalkar.",
		legalBasis: "1982 Anayasası m.135"
	},
	{
		id: "idari_yapi-16",
		subjectId: "idari_yapi",
		category: "ALAN",
		numberInSubject: 16,
		difficulty: "İleri",
		stem: "Düzenleyici ve Denetleyici Kurumlar (DDK’lar hariç; RTÜK, BDDK, SPK, EPDK, Rekabet Kurumu, KİK, BTK, KVKK vb.) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Kamu tüzel kişiliğine, idari ve mali özerkliğe sahip hizmet yerinden yönetim kuruluşlarıdır.",
			"Bütçeleri 5018 sayılı Kamu Mali Yönetimi ve Kontrol Kanunu eki (III) sayılı cetvelde yer alır ve Sayıştay denetimine tabidir.",
			"Kendi görev alanlarında yönetmelik ve tebliğ gibi düzenleyici işlemler çıkarabilir ve idari yaptırım (para cezası, lisans iptali vb.) uygulayabilirler.",
			"Kurul üyelerinin bağımsızlığını güvence altına almak amacıyla kararları ilgili bakanlığın yerindelik onayına veya hiyerarşik emrine tabi değildir.",
			"RTÜK üyelerinin tamamı Cumhurbaşkanı tarafından, diğer düzenleyici kurul üyelerinin tamamı ise TBMM tarafından seçilir."
		],
		correctIndex: 4,
		explanation: "Anayasa m.133 uyarınca RTÜK’ün 9 üyesi TBMM Genel Kurulunca (siyasi parti gruplarının üye sayısı oranında) seçilirken; BDDK, SPK, EPDK, Rekabet Kurumu, KİK, BTK gibi kurulların üyeleri 3 No’lu CBK kapsamında Cumhurbaşkanı tarafından atanır.",
		legalBasis: "1982 Anayasası m.133 · 5018 Sayılı Kanun (III) Sayılı Cetvel · 3 No’lu CBK"
	},
	{
		id: "mahalli_idareler-01",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "1982 Anayasası’nın 127. maddesinde düzenlenen mahalli idareler rejimiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Mahalli idareler il, belediye veya köy halkının mahalli müşterek ihtiyaçlarını karşılamak üzere kuruluş esasları kanunla belirtilen ve karar organları seçmenler tarafından seçilerek oluşturulan kamu tüzel kişileridir.",
			"Mahalli idarelerin seçimleri beş yılda bir yapılır; ancak milletvekili genel veya ara seçiminden önceki veya sonraki bir yıl içinde yapılması gereken mahalli idareler organlarına veya bu organların üyelerine ilişkin genel veya ara seçimler milletvekili genel veya ara seçimleriyle birlikte yapılır.",
			"Mahalli idarelerin seçilmiş organlarının, organlık sıfatını kazanmalarına ilişkin itirazların çözümü ve kaybetmeleri konusundaki denetim yargı yolu ile olur.",
			"Görevleri ile ilgili bir suç sebebi ile hakkında soruşturma veya kovuşturma açılan mahalli idare organları veya bu organların üyelerini İçişleri Bakanı geçici bir tedbir olarak kesin hükme kadar görevden uzaklaştırabilir.",
			"Mahalli idarelerin kendi aralarında birlik kurmaları, birlik kurma kararını alan belediye ve il genel meclislerinin ortak onayıyla doğrudan gerçekleşir; merkezi idarenin iznine tabi değildir."
		],
		correctIndex: 4,
		explanation: "Anayasa m.127/son uyarınca \"Mahalli idarelerin belirli kamu hizmetlerinin görülmesi amacı ile kendi aralarında Cumhurbaşkanının izni ile birlik kurmaları, görevleri, yetkileri, maliye ve kolluk işleri ve merkezi idare ile karşılıklı bağ ve ilgileri kanunla düzenlenir.\" (2017 öncesi Bakanlar Kurulu izniydi, 2017 ile Cumhurbaşkanı izni oldu.)",
		legalBasis: "1982 Anayasası m.127"
	},
	{
		id: "mahalli_idareler-02",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "5393 sayılı Belediye Kanunu m.4–9 uyarınca belediye ve mahalle kurulmasına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İl ve ilçe merkezlerinde nüfus şartı aranmaksızın belediye kurulması zorunludur.",
			"İl ve ilçe merkezleri dışında nüfusu 5.000 ve üzerinde olan yerleşim birimlerinde, Çevre-Şehircilik/İçişleri süreçleri ve Danıştayın görüşü üzerine Cumhurbaşkanı kararı ile belediye kurulabilir.",
			"İçme ve kullanma suyu havzaları ile sit ve diğer koruma alanlarında ve meskun sahası bağlı olduğu il veya ilçe belediyesi ile nüfusu 50.000 ve üzerinde olan bir belediyenin sınırına 5.000 metreden daha yakın olan yerlerde yeni belediye kurulamaz.",
			"Belediye sınırları içinde mahalle kurulması, kaldırılması, birleştirilmesi, bölünmesi, adlarıyla sınırlarının tespiti ve değiştirilmesi belediye meclisinin kararı ve kaymakamın görüşü üzerine valinin onayı ile olur.",
			"Bir veya birden fazla köyün, sınırları bitişik belediyeye katılabilmesi için yalnızca ilgili belediye meclisinin salt çoğunlukla karar alması yeterlidir; köy seçmenlerinin oyuna başvurulmaz."
		],
		correctIndex: 4,
		explanation: "5393 sayılı Kanun m.8 uyarınca belde, köy veya bunların bazı kısımlarının bir başka beldeye katılabilmesi için o yerin sakinlerinin oylamaya katılıp yarısından fazlasının olumlu oy vermesi (plebisit) ve ardından katılınacak belediye meclisinin kabulü gerekir.",
		legalBasis: "5393 Sayılı Belediye Kanunu m.4, m.8, m.9"
	},
	{
		id: "mahalli_idareler-03",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "5393 sayılı Belediye Kanunu m.20–23 uyarınca belediye meclisinin toplanması ve meclis kararlarının kesinleşmesiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Belediye meclisi, her ayın ilk haftası, önceden kararlaştırdığı günde toplanır ve meclisin bir yıl içinde en fazla bir ay tatil yapma hakkı vardır.",
			"Belediye başkanı hukuka aykırı gördüğü meclis kararlarını, gerekçesini de belirterek yeniden görüşülmek üzere 5 gün içinde meclise iade edebilir.",
			"Yeniden görüşülmesi istenilmeyen kararlar ile yeniden görüşülmesi istenip de belediye meclisi üye tamsayısının salt çoğunluğuyla ısrar edilen kararlar kesinleşir.",
			"Kesinleşen belediye meclisi kararları en geç 7 gün içinde mahallin en büyük mülki idare amirine gönderilir; mülki idare amirine gönderilmeyen kararlar yürürlüğe girmez.",
			"Mülki idare amiri hukuka aykırı gördüğü kesinleşmiş belediye meclisi kararlarını doğrudan iptal ederek yürürlükten kaldırabilir."
		],
		correctIndex: 4,
		explanation: "5393 sayılı Kanun m.23/son gereği mülki idare amiri (kaymakam veya vali) hukuka aykırı gördüğü belediye meclisi kararlarını doğrudan iptal edemez; ancak 10 gün içinde idari yargıya başvurabilir (Anayasa m.127 gereği yerindelik ve iptal yetkisi kaldırılmıştır).",
		legalBasis: "5393 Sayılı Belediye Kanunu m.20, m.23"
	},
	{
		id: "mahalli_idareler-04",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "5393 sayılı Belediye Kanunu m.26’ya göre belediye meclisinin bilgi edinme ve denetim yolları arasında yer alan \"faaliyet raporunun yetersiz görülmesi\" ve \"gensoru\" mekanizmaları hakkında aşağıdaki ifadelerden hangisi doğrudur?",
		options: [
			"2017 Anayasa değişikliğiyle birlikte 5393 sayılı Belediye Kanunu’ndaki gensoru ve soru mekanizmaları da yürürlükten kaldırılmıştır.",
			"Belediye başkanı tarafından meclise sunulan bir önceki yıla ait faaliyet raporundaki açıklamalar, meclis üye tamsayısının dörtte üç (3/4) çoğunluğuyla yeterli görülmezse, yetersizlik kararıyla görüşmeleri kapsayan tutanak meclis başkan vekili tarafından mahallin mülki idare amirine gönderilir ve Vali dosyayı gerekçeli görüşüyle birlikte Danıştay’a gönderir.",
			"Yetersizlik kararı belediye meclisi üyelerinin salt çoğunluğu (1/2+1) ile alınırsa belediye başkanının görevi otomatik olarak sona erer.",
			"Gensoru önergesinin meclis gündemine alınabilmesi için meclis üye tamsayısının yarısından bir fazlasının önerge vermesi ve belediye başkanının 1 ay içinde düşürülmesi şarttır.",
			"Denetim komisyonu yalnızca belediye encümeni üyeleri arasından seçilir ve meclis üyeleri komisyonda yer alamaz."
		],
		correctIndex: 1,
		explanation: "5393 sayılı Kanun m.26 uyarınca belediye meclisi bilgi edinme ve denetim yetkisini faaliyet raporunu değerlendirme, denetim komisyonu, soru, genel görüşme ve gensoru yoluyla kullanır; faaliyet raporu üye tamsayısının 3/4 çoğunluğuyla yetersiz görülürse dosya Vali tarafından gerekçeli görüşle Danıştay’a gönderilir ve Danıştay’ca yetersizlik kararı verilirse belediye başkanı düşer.",
		legalBasis: "5393 Sayılı Belediye Kanunu m.26"
	},
	{
		id: "mahalli_idareler-05",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "5393 sayılı Belediye Kanunu m.33 uyarınca il belediyeleri ve nüfusu 100.000’in üzerindeki belediyeler ile diğer belediyelerde \"Belediye Encümeni\"nin üye sayısı ve bileşimi aşağıdakilerin hangisinde doğru verilmiştir?",
		options: [
			"İl ve 100.000+ belediyelerde 7 üye (Başkan + 3 meclis üyesi + 3 birim amiri [biri mali hizmetler]); diğer belediyelerde 5 üye (Başkan + 2 meclis üyesi + 2 birim amiri [biri mali hizmetler])",
			"Tüm belediyelerde sabit 5 üye (Başkan + 2 meclis üyesi + 2 birim amiri)",
			"İl belediyelerinde 9 üye (Başkan + 4 meclis + 4 memur); ilçe belediyelerinde 5 üye",
			"İl ve 100.000+ belediyelerde 7 üye (Başkan + 4 meclis üyesi + 2 birim amiri); diğerlerinde 5 üye (Başkan + 3 meclis üyesi + 1 birim amiri)",
			"Belediye encümeni üyelerinin tamamı her yıl Belediye Başkanı tarafından memurlar arasından atanır."
		],
		correctIndex: 0,
		explanation: "5393 sayılı Kanun m.33’e göre Belediye Encümeni; il belediyelerinde ve nüfusu 100.000’in üzerindeki belediyelerde belediye başkanının başkanlığında, belediye meclisinin seçeceği 3 üye ile belediye başkanının birim amirleri arasından seçeceği biri mali hizmetler birim amiri olmak üzere 3 üyeden (toplam 7 kişi); diğer belediyelerde ise 2 meclis üyesi + 2 birim amirinden (toplam 5 kişi) oluşur.",
		legalBasis: "5393 Sayılı Belediye Kanunu m.33"
	},
	{
		id: "mahalli_idareler-06",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 6,
		difficulty: "İleri",
		stem: "5393 sayılı Belediye Kanunu m.45 ve m.46 uyarınca belediye başkanlığının boşalması veya belediye başkanının görevden uzaklaştırılması hallerinde uygulanacak usule ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Belediye başkanlığının herhangi bir nedenle boşalması halinde vali tarafından belediye meclisinin 10 gün içinde toplanması sağlanır.",
			"Meclis, başkanlığın boşalması durumunda yeni belediye başkanı seçer; belediye başkanının görevden uzaklaştırılması, tutuklanması veya kamu hizmetinden yasaklanması halinde ise başkan vekili seçer.",
			"Belediye meclisi ilk iki oylamada üye tamsayısının üçte iki (2/3), üçüncü oylamada salt çoğunluk oyuyla başkan veya başkan vekili seçer; üçüncü oylamada da salt çoğunluk sağlanamazsa en çok oy alan iki aday arasında dördüncü oylama yapılır ve en fazla oy alan seçilir.",
			"Belediye başkanının terör veya terör örgütlerine yardım ve yataklık suçları sebebiyle görevden uzaklaştırılması veya tutuklanması halinde, büyükşehir ve il belediyelerinde İçişleri Bakanı, diğer belediyelerde ise Vali tarafından belediye başkanı görevlendirilir.",
			"Belediye meclisi yeni belediye başkanını seçtiğinde, seçilen yeni belediye başkanının görev süresi sıfırdan 5 yıl olarak yeniden başlar."
		],
		correctIndex: 4,
		explanation: "5393 sayılı Kanun m.45 uyarınca boşalma üzerine meclis tarafından seçilen yeni belediye başkanının görev süresi, yerine seçildiği başkanın görev süresinin kalan kısmı ile sınırlıdır (sıfırdan 5 yıl başlamaz).",
		legalBasis: "5393 Sayılı Belediye Kanunu m.45, m.46"
	},
	{
		id: "mahalli_idareler-07",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 7,
		difficulty: "İleri",
		stem: "5216 sayılı Büyükşehir Belediyesi Kanunu’na göre büyükşehir belediye meclisinin oluşumu ve kararlarının kesinleşmesiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Büyükşehir belediye meclisi doğrudan ayrı bir oy pusulasıyla seçilmez; büyükşehir kapsamındaki ilçe belediye başkanları ile ilçe belediye meclislerinin her birinin kendi üyeleri arasından beşte bir oranında seçeceği üyelerden oluşur.",
			"Büyükşehir belediye başkanı, büyükşehir belediye meclisinin ve büyükşehir belediye encümeninin başkanıdır.",
			"Büyükşehir belediye başkanı, hukuka aykırı gördüğü meclis kararlarını 7 gün içinde gerekçesini belirterek yeniden görüşülmek üzere belediye meclisine iade edebilir.",
			"Yeniden görüşülmesi istenip de büyükşehir belediye meclisi üye tamsayısının salt çoğunluğuyla ısrar edilen kararlar kesinleşir.",
			"Büyükşehir kapsamındaki ilçe belediye meclislerinin aldığı imara ilişkin kararlar, büyükşehir belediye meclisine gönderilmeden ilçe belediye başkanının imzasıyla doğrudan yürürlüğe girer."
		],
		correctIndex: 4,
		explanation: "5216 sayılı Kanun m.14 uyarınca ilçe belediye meclisleri tarafından alınan imara ilişkin kararlar, kararın gelişinden itibaren üç ay içinde büyükşehir belediye meclisi tarafından nazım imar planına uygunluğu yönünden incelenerek aynen veya değiştirilerek kabul edildikten sonra büyükşehir belediye başkanına gönderilir.",
		legalBasis: "5216 Sayılı Büyükşehir Belediyesi Kanunu m.12, m.14"
	},
	{
		id: "mahalli_idareler-08",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 8,
		difficulty: "İleri",
		stem: "5216 sayılı Büyükşehir Belediyesi Kanunu m.7 uyarınca büyükşehir belediyesi ile büyükşehir ilçe belediyeleri arasındaki görev ve yetki paylaşımına ilişkin aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"1/5.000 ile 1/25.000 arasındaki nazım imar planlarını yapmak: Büyükşehir Belediyesi",
			"Nazım imar planına uygun 1/1.000 ölçekli uygulama imar planlarını yapmak: İlçe Belediyesi",
			"İtfaiye, acil yardım, kurtarma, mezarlıklar, toptancı haller ve yolcu/yük terminalleri hizmetleri: Büyükşehir Belediyesi",
			"Katı atıkların toplanması ve aktarma istasyonuna taşınması: İlçe Belediyesi; aktarma istasyonundan bertaraf/düzenli depolama tesislerine taşınması ve bertarafı: Büyükşehir Belediyesi",
			"Büyükşehir sınırları içindeki tüm gayrisıhhi müesseseler ile sıhhi işyerlerinin tamamının ruhsatlandırılması ve denetlenmesi yalnızca İlçe Belediyesine aittir; Büyükşehir Belediyesinin ruhsat yetkisi yoktur."
		],
		correctIndex: 4,
		explanation: "5216 sayılı Kanun m.7/d ve m.7/j uyarınca birinci sınıf gayrisıhhi müesseseleri ruhsatlandırmak ve denetlemek ile büyükşehir belediyesi tarafından yapılan/işletilen alanlardaki işyerlerine ruhsat vermek Büyükşehir Belediyesinin görevidir; 2. ve 3. sınıf GSM ile sıhhi müesseseler ilçe belediyelerine aittir.",
		legalBasis: "5216 Sayılı Büyükşehir Belediyesi Kanunu m.7"
	},
	{
		id: "mahalli_idareler-09",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 9,
		difficulty: "İleri",
		stem: "6360 sayılı Kanun ve 5216 sayılı Kanun ek madde 3 (7254 sayılı Kanunla eklenen \"kırsal mahalle\" düzenlemesi) çerçevesinde aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"6360 sayılı Kanunla büyükşehir olan 30 ildeki il özel idareleri ile bu iller sınırları içindeki belde belediyeleri ve köylerin tüzel kişilikleri kaldırılmıştır.",
			"Köylere veya belediyelere ait olup tüzel kişiliği kaldırılarak mahalleye dönüşen yerleşim yerleri, kırsal yerleşim özelliği taşıyorsa \"kırsal mahalle\" veya \"kırsal yerleşik alan\" olarak belirlenebilir.",
			"Bir mahallenin kırsal mahalle olarak belirlenebilmesi için ilgili ilçe belediye meclisinin kararı ve teklifi üzerine büyükşehir belediye meclisinin (en geç 90 gün içinde) karar alması gerekir.",
			"Kırsal mahalle veya kırsal yerleşik alan statüsü verilen yerlerde gelir vergisinden muaf esnaf ile basit usulde mükelleflerce bizzat işyeri olarak kullanılan binalar, mesken amaçlı binalar ve zirai istihsalde kullanılan binalar emlak vergisinden muaftır.",
			"Kırsal mahalle statüsü verilen yerleşim yerleri yeniden eski köy tüzel kişiliğini kazanarak 442 sayılı Köy Kanunu uyarınca Köy Derneği ve Köy Bütçesi oluştururlar."
		],
		correctIndex: 4,
		explanation: "5216 sayılı Kanun Ek m.3 ile getirilen \"kırsal mahalle\" statüsü, mahalleye emlak vergisi muafiyeti ve %50’ye varan su/harç indirimleri gibi mali kolaylıklar tanır ancak köy tüzel kişiliğini geri getirmez; yerleşim yeri belediye mahallesi statüsünde kalmaya devam eder.",
		legalBasis: "6360 Sayılı Kanun · 5216 Sayılı Kanun Ek m.3"
	},
	{
		id: "mahalli_idareler-10",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 10,
		difficulty: "İleri",
		stem: "5302 sayılı İl Özel İdaresi Kanunu uyarınca il özel idaresinin organları ve işleyişiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İl özel idaresinin organları; İl Genel Meclisi, İl Encümeni ve Vali’dir.",
			"İl Genel Meclisi kendi üyeleri arasından en az iki yıl için başkanını seçer (ilk seçim 2 yıl, sonraki seçim dönem sonuna kadardır); Vali İl Genel Meclisinin başkanı değildir.",
			"İl Encümeni; Valinin başkanlığında, genel sekreter ile il genel meclisinin kendi üyeleri arasından seçeceği 3 üye ve valinin her yıl birim amirleri arasından seçeceği 2 üyeden (biri mali hizmetler birim amiri) oluşur.",
			"Vali, hukuka aykırı gördüğü il genel meclisi kararlarını 7 gün içinde gerekçesini belirterek yeniden görüşülmek üzere meclise iade edebilir; yeniden görüşülmesi istenip üye tamsayısının salt çoğunluğuyla ısrar edilen kararlar kesinleşir.",
			"İl Özel İdaresinin bütçesi ve kesin hesabı üzerinde son karar yetkisi her ilde İl Özel İdaresi Genel Sekreterine aittir."
		],
		correctIndex: 4,
		explanation: "5302 sayılı Kanun m.10 uyarınca İl Özel İdaresinin stratejik planını, bütçesini ve kesin hesabını görüşmek ve kabul etmek İl Genel Meclisinin görev ve yetkisidir.",
		legalBasis: "5302 Sayılı İl Özel İdaresi Kanunu m.10–25"
	},
	{
		id: "mahalli_idareler-11",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 11,
		difficulty: "İleri",
		stem: "442 sayılı Köy Kanunu uyarınca köy yönetiminin işleyişi ve kaymakamın köy kararları üzerindeki vesayet yetkisiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"442 sayılı Kanuna göre nüfusu 150’den aşağı olan yurtlar köy olmayıp, nüfusu 2.000’den aşağı olan yurtlara köy, 2.000 ile 20.000 arasında olanlara kasaba denir.",
			"Köyün organları Köy Derneği (köydeki bütün seçmenler), Köy Muhtarı ve İhtiyar Meclisidir; köy öğretmeni ve köy imamı ihtiyar meclisinin tabii üyeleridir.",
			"Köy muhtarının görevleri \"Devlet işleri\" ve \"Köy işleri\" olarak ikiye ayrılır; muhtarın köy faydasına olmayan kararlarını kaymakam bozabilir ancak onun yerine kendi karar alıp uygulayamaz (ikame yasağı).",
			"Köy bütçesinin uygulanması ve harcamaları köy ihtiyar meclisinin kararıyla yapılır ve Kaymakamın veya Valinin onayına tabi değildir.",
			"İmece köy işlerinin köylünün bedenen çalışmasıyla görülmesi, salma ise köy giderleri için köylüden gelir/durumuna göre salınan mali yükümlülüktür."
		],
		correctIndex: 3,
		explanation: "442 sayılı Köy Kanunu ve 5442 sayılı Kanun uyarınca köy bütçesi ilçelerde kaymakamın, merkez ilçelerde valinin tasdiki (onayı) ile yürürlüğe girer; ayrıca muhtar köy işlerinde kaymakamın gözetim ve vesayeti altındadır.",
		legalBasis: "442 Sayılı Köy Kanunu m.1, m.13–16, m.24, m.40"
	},
	{
		id: "mahalli_idareler-12",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 12,
		difficulty: "İleri",
		stem: "5355 sayılı Mahalli İdare Birlikleri Kanunu m.18 uyarınca kurulan \"Köylere Hizmet Götürme Birlikleri (KHGB)\" ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"İlçelerde köylere yönelik altyapı ve kamu hizmetlerini yürütmek üzere Cumhurbaşkanının izniyle kurulur ve kamu tüzel kişiliğini haizdir.",
			"Birliğin başkanı ilçelerde Kaymakam, merkez ilçede Vali veya görevlendireceği Vali Yardımcısıdır.",
			"Birlik Meclisi; birlik başkanı (Kaymakam), ilçedeki il genel meclisi üyeleri ve üye köylerin muhtarlarından oluşur.",
			"Birlik Encümeni; birlik başkanının başkanlığında, meclisin kendi üyeleri arasından bir yıl için seçeceği iki il genel meclisi üyesi ve iki köy muhtarı olmak üzere toplam 5 üyeden oluşur.",
			"Köylere Hizmet Götürme Birliklerinin yaptığı tüm yapım ve mal alım ihaleleri eksiksiz biçimde 4734 sayılı Kamu İhale Kanunu’nun genel hükümlerine tabidir; istisna uygulanmaz."
		],
		correctIndex: 4,
		explanation: "5355 sayılı Kanun m.18 ve 4734 sayılı Kanun uyarınca Köylere Hizmet Götürme Birliklerinin yapım, mal ve hizmet alımı ihaleleri kendi özel yönetmeliğindeki (KHGB İhale Yönetmeliği) basitleştirilmiş ihale usullerine göre yürütülür ve 4734’ten istisnadır (4734 Yasaklar/Ceza hükümleri hariç).",
		legalBasis: "5355 Sayılı Mahalli İdare Birlikleri Kanunu m.18"
	},
	{
		id: "mahalli_idareler-13",
		subjectId: "mahalli_idareler",
		category: "ALAN",
		numberInSubject: 13,
		difficulty: "İleri",
		stem: "5393 sayılı Belediye Kanunu m.28 ve m.30 uyarınca belediye meclisi üyeliğinin sona ermesi ve belediye meclisinin feshi süreçleriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Belediye meclisi üyeliği ölüm ve istifa durumunda kendiliğinden sona erer; özürsüz veya izinsiz olarak arka arkaya üç birleşim günü veya bir yıl içinde yapılan toplantıların yarısına katılmayan üyenin üyeliğinin düşmesine meclis üye tamsayısının salt çoğunluğuyla karar verilir.",
			"Belediye meclisi, kendisine kanunla verilen görevleri süresi içinde yapmayı ihmal eder ve bu durum belediyeye ait işleri sekteye uğratırsa veya belediyeye verilen görevlerle ilgisi olmayan siyasi konularda karar alırsa İçişleri Bakanlığının bildirimi üzerine Danıştay kararı ile feshedilir.",
			"İçişleri Bakanlığı, belediye meclisinin feshine dair bildirim ile birlikte, karar verilinceye kadar meclis toplantılarının ertelenmesini de isteyebilir; Danıştay bu hususu en geç bir ay içinde karara bağlar.",
			"Feshedilen belediye meclisinin yerine yeni meclis seçilinceye kadar, meclis görevi belediye encümeninin memur üyeleri tarafından yürütülür.",
			"Meclis üyeleriyle ilgili ihale yasağı kapsamı yalnız belediye başkanı için geçerlidir; belediye meclisi üyeleri belediyeye karşı doğrudan veya dolaylı olarak taahhüt ve ihaleye girebilirler."
		],
		correctIndex: 4,
		explanation: "5393 sayılı Kanun m.28 uyarınca belediye başkanı ve meclis üyeleri, görevleri süresince ve görevlerinin sona ermesinden itibaren belirli sürelerde (başkan 2 yıl, meclis üyesi 1 yıl) belediye ve bağlı kuruluşlarına karşı doğrudan doğruya veya dolaylı olarak taahhüde giremez, komisyonculuk ve temsilcilik yapamaz.",
		legalBasis: "5393 Sayılı Belediye Kanunu m.28–31"
	},
	{
		id: "ekonomi-01",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 1,
		difficulty: "İleri",
		stem: "Tüketici teorisinde bir malın fiyatının düşmesi durumunda ortaya çıkan \"ikame etkisi\" ve \"gelir etkisi\" arasındaki ilişki dikkate alındığında, aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Normal mallarda fiyat düştüğünde hem ikame etkisi hem de gelir etkisi aynı yönde çalışarak talep edilen miktarı artırır.",
			"Düşük (fakir) mallarda fiyat düştüğünde ikame etkisi talep edilen miktarı artırırken, gelir etkisi talep edilen miktarı azaltıcı yönde çalışır.",
			"Giffen malında fiyat düştüğünde negatif gelir etkisi mutlak değerce pozitif ikame etkisinden büyük olduğu için talep miktarı azalır ve talep eğrisi pozitif eğimli olur.",
			"Hicksgil ikame etkisi hesaplanırken tüketicinin satın alma gücü sabit tutulur (bütçe doğrusu başlangıç tüketim demetinden geçirilir); Slutsky yönteminde ise fayda düzeyi sabit tutulur.",
			"Tüm Giffen malları aynı zamanda düşük maldır; ancak her düşük mal Giffen malı değildir."
		],
		correctIndex: 3,
		explanation: "Ayrıştırmada tam tersi geçerlidir: Hicks yönteminde tüketicinin ilk fayda (kayıtsızlık eğrisi) düzeyi sabit tutulurken, Slutsky yönteminde tüketicinin ilk tüketim demetini alabilecek reel satın alma gücü sabit tutulur."
	},
	{
		id: "ekonomi-02",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 2,
		difficulty: "İleri",
		stem: "Tam rekabet, monopol ve monopolcü rekabet piyasalarının uzun dönem denge özellikleriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Tam rekabette uzun dönemde P = MC = min ATC gerçekleşir; ekonomik kâr sıfırdır ve tam kapasitede üretim yapılır.",
			"Monopolde talep fiyat esnekliğinin mutlak değerinin 1’den küçük olduğu (inelastik) bölgede marjinal hasılat (MR) negatiftir; kâr maksimizasyonu yapan monopolcü daima talebin esnek olduğu (|e_d| > 1) bölgede üretim yapar.",
			"Monopolde piyasa gücünü ölçen Lerner Endeksi L = (P - MC) / P = 1 / |e_d| formülüyle hesaplanır ve tam rekabette sıfıra eşittir.",
			"Monopolcü rekabette uzun dönemde firmaların talep eğrisi ortalama toplam maliyet (ATC) eğrisinin minimum noktasının solunda teğet olur; bu durum \"aşırı (fazla) kapasite\" yaratır.",
			"Monopolcü rekabet piyasasında uzun dönemde firmalar giriş engelleri bulunduğu için daima pozitif aşırı kâr elde etmeye devam ederler."
		],
		correctIndex: 4,
		explanation: "Monopolcü rekabet piyasasında uzun dönemde piyasaya giriş ve çıkış serbest olduğundan mevcut aşırı kârlar yeni firmaları piyasaya çeker ve uzun dönem dengesinde ekonomik kâr sıfırlanır (P = ATC); ancak teğetlik min ATC’nin solunda gerçekleştiği için fazla kapasite oluşur."
	},
	{
		id: "ekonomi-03",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 3,
		difficulty: "İleri",
		stem: "Dışsallıklar ve kamusal mallar teorisiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Negatif dışsallık yayan bir üretim faaliyetinde marjinal sosyal maliyet (MSC), marjinal özel maliyetten (MPC) büyüktür ve piyasa sosyal optimumdan daha fazla üretim gerçekleştirir.",
			"Pigou vergisi, negatif dışsallığı içselleştirmek amacıyla sosyal optimum çıktı düzeyindeki marjinal dışsal maliyete eşit birim vergi konulmasını öngörür.",
			"Coase Teoremi’ne göre mülkiyet hakları açıkça tanımlanmış ve işlem maliyetleri sıfırsa, taraflar aralarında pazarlık yaparak mülkiyet hakkının ilk kime verildiğinden bağımsız olarak aynı etkin çıktı düzeyine ulaşabilir.",
			"Tam kamusal mallarda (tüketimde rakipsiz ve dışlanamaz) piyasa talep eğrisi, bireysel talep eğrilerinin miktar ekseninde yatay olarak toplanmasıyla elde edilir.",
			"Kamusal mallarda bireylerin faydalarını gizleyerek maliyetlere katılmaktan kaçınması \"bedavacılık (free-rider) sorunu\" olarak adlandırılır ve piyasa başarısızlığına yol açar."
		],
		correctIndex: 3,
		explanation: "Özel mallarda piyasa talep eğrisi bireysel talep eğrilerinin yatay (miktar) toplamı ile elde edilirken; tüketimde rekabet olmayan tam kamusal mallarda aynı miktar herkesçe eşanlı tüketildiğinden toplam talep (marjinal sosyal fayda) bireysel talep eğrilerinin dikey (fiyat/marjinal ödeme istekliliği) toplamıyla elde edilir (Samuelson koşulu)."
	},
	{
		id: "ekonomi-04",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 4,
		difficulty: "İleri",
		stem: "Dışa açık bir Keynesyen ekonomide marjinal tüketim eğilimi (c) = 0,80, marjinal gelir vergisi oranı (t) = 0,25 ve marjinal ithalat eğilimi (m) = 0,20 olarak verilmiştir.\nBuna göre otonom kamu harcamalarının (ΔG) 120 milyar TL artırılması halinde denge milli gelirdeki (ΔY) artış kaç milyar TL olur?",
		options: [
			"150 milyar TL",
			"200 milyar TL",
			"250 milyar TL",
			"300 milyar TL",
			"600 milyar TL"
		],
		correctIndex: 1,
		explanation: "Dışa açık ve gelir vergili ekonomide harcama çarpanı k = 1 / [1 - c(1 - t) + m] formülüyle hesaplanır. Değerler yerine konursa: c(1 - t) = 0,80 × (1 - 0,25) = 0,80 × 0,75 = 0,60. Payda = 1 - 0,60 + 0,20 = 0,60. Çarpan k = 1 / 0,60 = 5/3. Dolayısıyla ΔY = (5/3) × 120 = 200 milyar TL olur."
	},
	{
		id: "ekonomi-05",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 5,
		difficulty: "İleri",
		stem: "Tam sermaye hareketliliğinin geçerli olduğu Mundell-Fleming (küçük açık ekonomi) modelinde döviz kuru rejimine göre para ve maliye politikalarının etkinliğiyle ilgili aşağıdaki ifadelerden hangisi doğrudur?",
		options: [
			"Sabit döviz kuru rejiminde para politikası tam etkindir; maliye politikası ise tamamen etkisizdir.",
			"Sabit döviz kuru rejiminde maliye politikası tam etkindir; para politikası ise Merkez Bankasının kuru savunma zorunluluğu nedeniyle etkisizdir.",
			"Esnek (dalgalı) döviz kuru rejiminde genişletici maliye politikası ulusal parayı değer kaybettirerek ihracatı artırır ve tam etkinlik sağlar.",
			"Esnek döviz kuru rejiminde para politikası tamamen etkisizdir.",
			"Tam sermaye hareketliliği altında hem sabit kur, hem bağımsız para politikası hem de serbest sermaye dolaşımı aynı anda sürdürülebilir."
		],
		correctIndex: 1,
		explanation: "Mundell-Fleming modelinde tam sermaye hareketliliği varken: Sabit kurda genişletici maliye politikası faiz baskısı -> sermaye girişi -> CB döviz alıp TL basar (LM sağa kayar) ve maliye politikası tam etkin olur, para politikası ise rezervi erittiğinden etkisizdir. Esnek kurda ise para politikası tam etkin, maliye politikası ulusal parayı değerlendirip net ihracatı düşürdüğünden etkisizdir (İmkansız Üçlü / Trilemma)."
	},
	{
		id: "ekonomi-06",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 6,
		difficulty: "İleri",
		stem: "IS-LM analizinde \"tam dışlama (complete crowding-out)\" etkisinin ortaya çıktığı durum ve bunun klasik iktisattaki karşılığı aşağıdakilerden hangisidir?",
		options: [
			"LM eğrisinin yatay eksene paralel olduğu likidite tuzağı bölgesinde maliye politikası tam dışlamaya yol açar.",
			"LM eğrisinin dikey eksene paralel olduğu Klasik bölgede (para talebinin faiz esnekliği sıfır iken) genişletici maliye politikası faizleri yükselterek özel yatırımları kamu harcaması artışı kadar azaltır ve milli geliri artıramaz.",
			"IS eğrisinin dikey olduğu durumda para politikası tam etkindir.",
			"Yatırımların faiz esnekliğinin sıfır olduğu durumda genişletici maliye politikası tam dışlama yaratır.",
			"Tam dışlama yalnızca deflasyonist açık dönemlerinde ortaya çıkar."
		],
		correctIndex: 1,
		explanation: "LM eğrisi dikey olduğunda (para talebinin faiz duyarlılığı sıfır -> Klasik bölge), genişletici maliye politikası IS eğrisini sağa kaydırsa bile hasıla artamaz; faiz oranı yükselir ve yükselen faiz özel yatırımları kamu harcaması artışı kadar dışlar (tam dışlama)."
	},
	{
		id: "ekonomi-07",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 7,
		difficulty: "İleri",
		stem: "Enflasyon, işsizlik ve Phillips eğrisi yaklaşımlarına ilişkin aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Kısa dönem Phillips eğrisi negatif eğimli olup işsizlik ile enflasyon arasında bir ödünleşim (trade-off) bulunduğunu gösterir.",
			"Uzun dönemde beklenen enflasyon gerçekleşen enflasyona eşitlendiğinden Phillips eğrisi doğal işsizlik oranı (NAIRU) düzeyinde dikey hale gelir ve kalıcı bir enflasyon-işsizlik değiş tokuşu kalmaz.",
			"Rasyonel beklentiler hipotezine göre öngörülen (beklenen) para politikası değişiklikleri kısa dönemde dahi reel üretim ve işsizlik üzerinde etkili olamaz.",
			"Okun Yasası, reel GSYH’nin potansiyel düzeyinin altında kalması (hasıla açığı) ile işsizlik oranının doğal işsizlik oranının üzerine çıkması arasında negatif doğrusal bir ilişki tanımlar.",
			"Talep çekişli enflasyon, ekonomideki toplam arzın olumsuz şoklarla (petrol/hammadde fiyat artışı) daralması sonucunda ortaya çıkar."
		],
		correctIndex: 4,
		explanation: "Olumsuz arz şokları (enerji, hammadde, kur veya ücret maliyetlerindeki sıçramalar) nedeniyle toplam arz eğrisinin (SRAS) sola kaymasıyla oluşan enflasyon \"maliyet itişli enflasyon\"dur ve durgunlukla birleştiğinde stagflasyona yol açar."
	},
	{
		id: "ekonomi-08",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 8,
		difficulty: "İleri",
		stem: "Döviz kuru değişiminin dış ticaret dengesini iyileştirebilmesi için (başlangıçta ticaret dengesi sıfıra yakınken) ihracat ve ithalat talep esnekliklerinin mutlak değerleri toplamının 1’den büyük olması gerektiğini belirten koşul ve devalüasyon sonrası dış ticaret dengesinin önce bozulup zamanla iyileşmesini açıklayan etki aşağıdakilerin hangisinde sırasıyla verilmiştir?",
		options: [
			"Mundell-Fleming Koşulu – Fisher Etkisi",
			"Marshall-Lerner Koşulu – J Eğrisi Etkisi",
			"Ricardo Eşitliği – Olivera-Tanzi Etkisi",
			"Satın Alma Gücü Paritesi – Tobin Etkisi",
			"Baumol-Tobin Koşulu – Pigou Etkisi"
		],
		correctIndex: 1,
		explanation: "Marshall-Lerner koşuluna (|e_x| + |e_m| > 1) göre devalüasyonun dış ticaret dengesini iyileştirmesi için esneklikler toplamı 1’den büyük olmalıdır; kısa dönemde sözleşmeler nedeniyle esneklikler düşük olduğundan denge önce bozulur, orta vadede miktar uyumlarıyla iyileşir (J eğrisi etkisi)."
	},
	{
		id: "ekonomi-09",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 9,
		difficulty: "İleri",
		stem: "5018 sayılı Kamu Mali Yönetimi ve Kontrol Kanunu’nda yer alan merkezi yönetim bütçesi kapsamı (cetveller) ve bütçe ilkeleriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
		options: [
			"Merkezi yönetim bütçesi; (I) sayılı cetvelde Genel Bütçe kapsamındaki kamu idarelerini, (II) sayılı cetvelde Özel Bütçeli idareleri ve (III) sayılı cetvelde Düzenleyici ve Denetleyici Kurumları kapsar.",
			"Sosyal Güvenlik Kurumları (SGK ve İŞKUR) 5018 sayılı Kanuna ekli (IV) sayılı cetvelde yer alır ve merkezi yönetim bütçesi kapsamında yer almazlar (kendi bütçeleri vardır).",
			"Mahalli idareler 5018 sayılı Kanun kapsamında genel yönetim mali istatistiklerine dahil olmakla birlikte kendi meclisleri tarafından kabul edilen bütçelere sahiptir.",
			"Adem-i tahsis (tahsis edilmeme) ilkesi gereği belirli gelirlerin belirli giderlere tahsis edilmemesi esastır; tüm gelirler Hazine birliğinde toplanır.",
			"5018 sayılı Kanuna göre Cumhurbaşkanı, merkezi yönetim bütçe kanunu teklifini mali yılbaşından en az 60 gün önce TBMM’ye sunar; Kesin Hesap Kanunu teklifini ise ilgili mali yılın sonundan itibaren en geç 3 ay içinde TBMM’ye sunar."
		],
		correctIndex: 4,
		explanation: "Anayasa m.161 ve 5018 sayılı Kanun m.18, m.42 uyarınca Cumhurbaşkanı merkezi yönetim bütçe kanunu teklifini mali yılbaşından en az 75 gün önce, kesin hesap kanunu teklifini ise ilgili olduğu mali yılın sonundan başlayarak en geç 6 ay içinde TBMM’ye sunar.",
		legalBasis: "1982 Anayasası m.161 · 5018 Sayılı KMYKK m.12, m.18, m.42"
	},
	{
		id: "ekonomi-10",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 10,
		difficulty: "İleri",
		stem: "5018 sayılı Kamu Mali Yönetimi ve Kontrol Kanunu’na göre kamu harcama sürecindeki aktörlerin görev ve yetkileriyle ilgili aşağıdaki eşleştirmelerden hangisi yanlıştır?",
		options: [
			"Üst Yönetici (bakanlıklarda bakan, diğer kamu idarelerinde en üst yönetici; il özel idaresinde vali, belediyede belediye başkanı): İdarenin stratejik plan ve bütçe hedeflerinin gerçekleştirilmesi ile iç kontrol sisteminin kurulmasından sorumludur.",
			"Harcama Yetkilisi: Bütçeyle ödenek tahsis edilen her bir harcama biriminin en üst yöneticisidir; harcama talimatı verme ve bütçe ödeneklerinin etkili, ekonomik ve verimli kullanılmasından sorumludur.",
			"Gerçekleştirme Görevlisi: Harcama talimatı üzerine işin yaptırılması, mal veya hizmetin alınması, teslim almaya ilişkin işlemlerin yapılması, belgelendirilmesi ve ödeme emri belgesinin düzenlenmesi görevlerini yürütür.",
			"Muhasebe Yetkilisi: Gelir ve alacakların tahsili, giderlerin hak sahiplerine ödenmesi ile muhasebe kayıtlarının tutulmasından sorumludur; ödeme aşamasında ön mali kontrolün ötesinde giderin yerindeliğini denetleme yetkisine sahiptir.",
			"Harcama yetkilisi ile muhasebe yetkilisi görevi aynı kişide birleşemez."
		],
		correctIndex: 3,
		explanation: "5018 sayılı Kanun m.61 uyarınca muhasebe yetkilisi ödeme aşamasında yalnızca yetkililerin imzasını, ödemeye ilişkin belgelerin tamamlığını, maddi hata bulunup bulunmadığını ve hak sahibinin kimliğini kontrol etmekle yükümlüdür; harcamanın yerindeliğini veya kamu yararına uygunluğunu denetleyemez.",
		legalBasis: "5018 Sayılı KMYKK m.11, m.31–33, m.61"
	},
	{
		id: "ekonomi-11",
		subjectId: "ekonomi",
		category: "ALAN",
		numberInSubject: 11,
		difficulty: "İleri",
		stem: "Parasal aktarım ve kaydi para yaratma sürecinde, bankacılık sisteminde zorunlu karşılık oranının (r_r) %15, nakit tercih oranının (c) %10 ve serbest rezerv oranının (e) %5 olduğu bir ekonomide basit/genişletilmiş para çarpanı (m) aşağıdakilerden hangisine eşittir?",
		options: [
			"3,00",
			"3,33",
			"3,67",
			"4,00",
			"5,00"
		],
		correctIndex: 2,
		explanation: "Genişletilmiş para çarpanı formülü m = (1 + c) / (r_r + e + c) şeklindedir. Değerler yerine konulursa: m = (1 + 0,10) / (0,15 + 0,05 + 0,10) = 1,10 / 0,30 = 11 / 3 ≈ 3,67 olur."
	}
];
// src/data/questions/index.ts
var CORE_EXAM_QUESTIONS = [
	...GYGK_QUESTIONS,
	...ANAYASA_IDARE_QUESTIONS,
	...IDARI_MAHALLI_EKONOMI_QUESTIONS
];
var ALL_QUESTIONS = [
	...CORE_EXAM_QUESTIONS,
	...ALL_2709_QUESTIONS,
	...ALL_ANAYASA_KARMA_QUESTIONS,
	...ALL_5442_QUESTIONS,
	...ALL_IDARE13_QUESTIONS,
	...ALL_MAHALLI7_QUESTIONS,
	...ALL_ANAYASA10_QUESTIONS,
	...ALL_IDARI_YAPI_QUESTIONS,
	...ALL_DEMOKRATIKLESME_QUESTIONS,
	...ALL_EKONOMI_QUESTIONS,
	...ALL_SOSYO_EKONOMIK_QUESTIONS,
	...ALL_INKILAP_QUESTIONS,
	...ALL_TURKCE_QUESTIONS,
	...ALL_GENEL_DENEME_QUESTIONS
];
var QUESTION_MAP = ALL_QUESTIONS.reduce((acc, q) => {
	acc[q.id] = q;
	return acc;
}, {});
var SUBJECT_QUESTION_COUNTS = ALL_QUESTIONS.reduce((acc, q) => {
	acc[q.subjectId] = (acc[q.subjectId] ?? 0) + 1;
	return acc;
}, {
	turkce: 0,
	inkilap: 0,
	sosyo_ekonomik: 0,
	demokratiklesme: 0,
	anayasa: 0,
	idare: 0,
	idari_yapi: 0,
	mahalli_idareler: 0,
	ekonomi: 0
});
function getQuestionsForMode(mode, subjectId, reviewQuestionIds, testPackId) {
	if (testPackId) {
		const packKarma = ANAYASA_KARMA_TEST_PACKS.find((p) => p.id === testPackId);
		if (packKarma) return packKarma.questions;
		const pack2709 = ANAYASA_2709_TEST_PACKS.find((p) => p.id === testPackId);
		if (pack2709) return pack2709.questions;
		const pack5442 = IL_IDARESI_5442_TEST_PACKS.find((p) => p.id === testPackId);
		if (pack5442) return pack5442.questions;
		const packIdare = ALL_IDARE13_TEST_PACKS.find((p) => p.id === testPackId);
		if (packIdare) return packIdare.questions;
		const packMahalli = ALL_MAHALLI7_TEST_PACKS.find((p) => p.id === testPackId);
		if (packMahalli) return packMahalli.questions;
		const packAnayasa10 = ALL_ANAYASA10_TEST_PACKS.find((p) => p.id === testPackId);
		if (packAnayasa10) return packAnayasa10.questions;
		const packIdariYapi = ALL_IDARI_YAPI_TEST_PACKS.find((p) => p.id === testPackId);
		if (packIdariYapi) return packIdariYapi.questions;
		const packDemokratiklesme = ALL_DEMOKRATIKLESME_TEST_PACKS.find((p) => p.id === testPackId);
		if (packDemokratiklesme) return packDemokratiklesme.questions;
		const packEkonomi = ALL_EKONOMI_TEST_PACKS.find((p) => p.id === testPackId);
		if (packEkonomi) return packEkonomi.questions;
		const packSosyo = SOSYO_EKONOMIK_TEST_PACKS.find((p) => p.id === testPackId);
		if (packSosyo) return packSosyo.questions;
		const packInkilap = INKILAP_TEST_PACKS.find((p) => p.id === testPackId);
		if (packInkilap) return packInkilap.questions;
		const packTurkce = TURKCE_TEST_PACKS.find((p) => p.id === testPackId);
		if (packTurkce) return packTurkce.questions;
		const packGenelDeneme = GENEL_DENEME_PACKS.find((p) => p.id === testPackId);
		if (packGenelDeneme) return packGenelDeneme.questions;
	}
	if (mode === "full") return CORE_EXAM_QUESTIONS;
	if (mode === "gygk") return CORE_EXAM_QUESTIONS.filter((q) => q.category === "GYGK");
	if (mode === "alan") return CORE_EXAM_QUESTIONS.filter((q) => q.category === "ALAN");
	if (mode === "subject" && subjectId) return CORE_EXAM_QUESTIONS.filter((q) => q.subjectId === subjectId);
	if (mode === "review" && reviewQuestionIds) return reviewQuestionIds.map((id) => QUESTION_MAP[id]).filter((q) => Boolean(q));
	return CORE_EXAM_QUESTIONS;
}
var TEST_PACK_GROUPS = [
	{
		lawCode: "anayasa-karma",
		packs: ANAYASA_KARMA_TEST_PACKS
	},
	{
		lawCode: "2709",
		packs: ANAYASA_2709_TEST_PACKS
	},
	{
		lawCode: "5442",
		packs: IL_IDARESI_5442_TEST_PACKS
	},
	...Object.entries(IDARE_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({
		lawCode,
		packs
	})),
	...Object.entries(MAHALLI_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({
		lawCode,
		packs
	})),
	...Object.entries(ANAYASA_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({
		lawCode,
		packs
	})),
	...Object.entries(IDARI_YAPI_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({
		lawCode,
		packs
	})),
	...Object.entries(DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({
		lawCode,
		packs
	})),
	{
		lawCode: "demokratiklesme-karma",
		packs: DEMOKRATIKLESME_KARMA_TEST_PACKS
	},
	...Object.entries(EKONOMI_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({
		lawCode,
		packs
	})),
	{
		lawCode: "sosyo_ekonomik",
		packs: SOSYO_EKONOMIK_TEST_PACKS
	},
	{
		lawCode: "inkilap",
		packs: INKILAP_TEST_PACKS
	},
	{
		lawCode: "turkce",
		packs: TURKCE_TEST_PACKS
	},
	{
		lawCode: "genel-deneme",
		packs: BASE_GENEL_DENEME_PACKS
	}
];
function isFreePreviewPackId(testPackId) {
	for (const group of TEST_PACK_GROUPS) if (group.packs[0]?.id === testPackId) return true;
	return false;
}
function getNextTestPack(testPackId) {
	for (const group of TEST_PACK_GROUPS) {
		if (group.packs.findIndex((p) => p.id === testPackId) === -1) continue;
		const { advancedPacks, easyPacks } = splitPacksByDifficulty(group.packs, group.lawCode);
		const tierPacks = easyPacks.some((p) => p.id === testPackId) ? easyPacks : advancedPacks;
		const tierIdx = tierPacks.findIndex((p) => p.id === testPackId);
		if (tierIdx !== -1 && tierIdx + 1 < tierPacks.length) return {
			nextPack: tierPacks[tierIdx + 1],
			currentIndex: tierIdx,
			totalInTier: tierPacks.length
		};
		return null;
	}
	return null;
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
// src/components/QuestionExplanationBox.tsx
var import_jsx_runtime = require_jsx_runtime();
var OPTION_LETTERS$3 = [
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
			text: `${OPTION_LETTERS$3[question.correctIndex]}) ${question.options[question.correctIndex]}`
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
// src/components/AnalyticsPage.tsx
var OPTION_LETTERS$2 = [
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
												children: [OPTION_LETTERS$2[latestWrongIdx], ")"]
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
												children: [OPTION_LETTERS$2[q.correctIndex], ")"]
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
// src/utils/resendClient.ts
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
var TOPIC_OPTIONS = [
	"Mevzuat / PDF Güncelleme Talebi",
	"Yeni Konu veya Test Önerisi",
	"Kullanım Deneyimi ve Görüş",
	"Teknik Destek"
];
var CONTACT_STORAGE_KEY = "mulkiye_contact_messages_v1";
function loadMessages() {
	try {
		const raw = localStorage.getItem(CONTACT_STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveMessages(items) {
	try {
		localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(items));
	} catch {}
}
var ContactPage = ({ onNavigate }) => {
	const [name, setName] = (0, import_react.useState)("");
	const [replyTo, setReplyTo] = (0, import_react.useState)("");
	const [topic, setTopic] = (0, import_react.useState)(TOPIC_OPTIONS[0]);
	const [reference, setReference] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [isSending, setIsSending] = (0, import_react.useState)(false);
	const [deliveryNotice, setDeliveryNotice] = (0, import_react.useState)(null);
	const [submittedRecord, setSubmittedRecord] = (0, import_react.useState)(null);
	const [history, setHistory] = (0, import_react.useState)(() => loadMessages());
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (isSending || !name.trim() || !message.trim()) return;
		setIsSending(true);
		const trimmedName = name.trim();
		const trimmedReference = reference.trim();
		const trimmedMessage = message.trim();
		const trimmedReplyTo = replyTo.trim();
		const mailResult = await sendViaResend({
			type: "contact",
			...trimmedReplyTo ? { replyTo: trimmedReplyTo } : {},
			payload: {
				name: trimmedName,
				topic,
				reference: trimmedReference,
				message: trimmedMessage
			}
		});
		const record = {
			id: `msg-${Date.now()}`,
			name: trimmedName,
			topic,
			reference: trimmedReference,
			message: trimmedMessage,
			createdAtIso: (/* @__PURE__ */ new Date()).toISOString()
		};
		const next = [record, ...history].slice(0, 30);
		setHistory(next);
		saveMessages(next);
		setDeliveryNotice({
			sent: mailResult.sent,
			detail: mailResult.error
		});
		setSubmittedRecord(record);
		setIsSending(false);
	};
	const handleReset = () => {
		setName("");
		setReplyTo("");
		setTopic(TOPIC_OPTIONS[0]);
		setReference("");
		setMessage("");
		setDeliveryNotice(null);
		setSubmittedRecord(null);
	};
	const handleDeleteRecord = (id) => {
		const next = history.filter((item) => item.id !== id);
		setHistory(next);
		saveMessages(next);
	};
	const handleClearAll = () => {
		setHistory([]);
		saveMessages([]);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-12 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center border-b border-slate-200 dark:border-slate-800 pb-3.5 space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl sm:text-3xl font-bold text-[#0F2942] dark:text-sky-200",
					children: "Bize Ulaşın"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs sm:text-sm text-slate-500 dark:text-slate-400",
					children: "Mevzuat güncellemeleri, yeni içerik önerileri ve teknik destek taleplerinizi platform içi formdan iletebilirsiniz"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#F0F7FF] dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl p-3.5 flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
						className: "w-4 h-4 text-[#0F2942] dark:text-sky-300 shrink-0 mt-0.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-[#0F2942] dark:text-sky-200",
							children: "Doğrudan E-posta ve Platform İçi İletişim"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-600 dark:text-slate-300 leading-relaxed",
							children: "Mesajınız doğrudan yönetici e-posta kutusuna iletilir ve tarayıcı kaydınıza işlenir. Yanıt bekliyorsanız e-posta adresinizi ekleyebilirsiniz."
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#F0F7FF] dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl p-3.5 flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
						className: "w-4 h-4 text-[#0F2942] dark:text-sky-300 shrink-0 mt-0.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-[#0F2942] dark:text-sky-200",
								children: "Hatalı Soru ve Gizlilik Bildirimi"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-600 dark:text-slate-300 leading-relaxed",
								children: "Belirli bir soru veya şıkla ilgili düzeltme talepleriniz için doğrudan soru bildirim aracını kullanabilirsiniz."
							}),
							onNavigate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-3 pt-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onNavigate("report"),
									className: "inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] dark:text-sky-300 hover:underline cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
										className: "w-3 h-3",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hatalı Soru Bildir" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onNavigate("privacy"),
									className: "inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F2942] dark:hover:text-sky-200 hover:underline cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
										className: "w-3 h-3",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gizlilik ve Yasal Uyarı" })]
								})]
							})
						]
					})]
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
							children: deliveryNotice?.sent ? "İletiniz E-posta ile Gönderildi" : "İletiniz Yerel Olarak Kaydedildi"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs sm:text-sm text-slate-600 dark:text-slate-300",
							children: [
								submittedRecord.topic,
								" başlıklı mesajınız not alındı",
								submittedRecord.reference ? ` (${submittedRecord.reference})` : "",
								".",
								" ",
								deliveryNotice?.sent ? "Mesajınız başarıyla e-posta olarak iletildi." : deliveryNotice?.detail || "Kayıt cihazınıza kaydedildi."
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleReset,
						className: "px-4 py-2 text-xs font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 rounded-lg transition-colors cursor-pointer",
						children: "Yeni Mesaj Oluştur"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "contact-name",
								className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
								children: "Ad Soyad veya Rumuz"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "contact-name",
								type: "text",
								required: true,
								value: name,
								onChange: (e) => setName(e.target.value),
								placeholder: "Örn. Aday Kaymakam",
								className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "contact-topic",
								className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
								children: "Konu Başlığı"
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
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "contact-email",
								className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
								children: "E-posta Adresiniz (Yanıt İçin - İsteğe Bağlı)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "contact-email",
								type: "email",
								value: replyTo,
								onChange: (e) => setReplyTo(e.target.value),
								placeholder: "ornek@eposta.com",
								className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "contact-reference",
								className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
								children: "İlgili Kanun / Modül (İsteğe Bağlı)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "contact-reference",
								type: "text",
								value: reference,
								onChange: (e) => setReference(e.target.value),
								placeholder: "Örn. 5442 Sayılı İl İdaresi Kanunu, PDF ve Kartlar",
								className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
							})]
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
							rows: 4,
							required: true,
							value: message,
							onChange: (e) => setMessage(e.target.value),
							placeholder: "Görüş, öneri veya mevzuat güncelleme talebinizi yazın...",
							className: "w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400 resize-y"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-slate-500 dark:text-slate-400",
							children: "İletiniz e-posta olarak gönderilir ve cihazınızdaki kayıt defterine eklenir."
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
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSending ? "Gönderiliyor..." : "Kaydet ve Gönder" })]
						})]
					})
				]
			}),
			history.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-sm font-bold text-[#0F2942] dark:text-sky-200",
						children: [
							"Gönderilen İletiler (",
							history.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-slate-500 dark:text-slate-400",
						children: "Bu tarayıcıda oluşturduğunuz iletişim kayıtları"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleClearAll,
						className: "text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline cursor-pointer",
						children: "Tümünü Temizle"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-slate-200 dark:divide-slate-800",
					children: history.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5 min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
									children: [
										item.topic,
										item.reference ? ` · ${item.reference}` : "",
										" ·",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular",
											children: new Date(item.createdAtIso).toLocaleDateString("tr-TR")
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-slate-800 dark:text-slate-100",
									children: item.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line break-words",
									children: item.message
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => handleDeleteRecord(item.id),
							"aria-label": "İletiyi sil",
							className: "p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
								className: "w-3.5 h-3.5",
								"aria-hidden": "true"
							})
						})]
					}, item.id))
				})]
			})
		]
	});
};
// src/components/ExamWorkspace.tsx
var OPTION_LETTERS$1 = [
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
										onOpenProModal(`${pack.title} ve tüm 20 tam deneme Makama Doğru Pro (899 TL / 6 Ay) kapsamındadır.`);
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
												onOpenProModal(`${nextPackInfo.nextPack.title} Makama Doğru Pro (899 TL / 6 Ay) üyeliği ile açılır.`);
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
														children: [OPTION_LETTERS$1[idx], ")"]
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
												children: [OPTION_LETTERS$1[idx], ")"]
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
// src/data/lawSummariesPart1.ts
var LAW_SUMMARIES_PART1 = {
	"pdf-2709": {
		summary: "Türkiye Cumhuriyeti’nin temel niteliklerini, temel hak ve ödevleri, yasama-yürütme-yargı organlarını ve işleyişini düzenleyen en üst normdur.",
		criticalPoints: [
			"İlk 3 madde değiştirilemez ve değiştirilmesi teklif dahi edilemez (m.4).",
			"TBMM 600 üyeden oluşur; toplantı yeter sayısı 200, en az karar yeter sayısı 151’dir.",
			"Olağan CBK’lar kanunla çatışırsa kanun hükümleri uygulanır; OHAL CBK’ları AYM denetimine tabi değildir."
		],
		detailedPoints: [
			"Cumhuriyetin nitelikleri (m.2): İnsan haklarına saygılı, Atatürk milliyetçiliğine bağlı, demokratik, laik ve sosyal bir hukuk Devleti.",
			"Temel hak ve hürriyetler özlerine dokunulmaksızın yalnızca kanunla ve ölçülülük ilkesine uygun olarak sınırlanabilir (m.13).",
			"Yasama yetkisi TBMM’ye aittir, devredilemez; Anayasa değişikliği teklifi en az 200 milletvekili ile verilir (kabul 360 / 400).",
			"Yürütme yetkisi ve görevi Cumhurbaşkanına aittir; kanunları 15 gün içinde yayımlar veya 301 ile aynen kabul edilmek üzere geri gönderir.",
			"Yargı yetkisi bağımsız ve tarafsız mahkemelerce kullanılır; AYM, Yargıtay, Danıştay ve Uyuşmazlık Mahkemesi yüksek mahkemelerdir."
		]
	},
	"pdf-584": {
		summary: "TBMM Genel Kurulunun, komisyonların, Başkanlık Divanının ve parlamento denetim yollarının çalışma esaslarını belirler.",
		criticalPoints: [
			"TBMM her yıl 1 Ekim’de kendiliğinden toplanır; bir yasama yılında tatil 3 ayı geçemez.",
			"Yazılı soru 15 gün içinde yanıtlanır; gensoru ve sözlü soru 2017’de kaldırılmıştır.",
			"Meclis soruşturması nisapları: 301 önerge · 360 soruşturma açılması · 400 Yüce Divan’a sevk."
		],
		detailedPoints: [
			"Siyasi parti grubu kurmak için en az 20 milletvekili gerekir; Danışma Kurulu Başkan ve grup başkanlarından oluşur.",
			"TBMM Başkanlık Divanı için bir yasama döneminde 2 seçim yapılır (ilk devre 2 yıl, ikinci devre dönem sonuna kadar).",
			"TBMM Başkanı 4 turlu gizli oyla seçilir (1-2. tur 400, 3. tur 301, 4. tur en çok oy alan).",
			"Komisyonlara gelen kanun teklifleri 45 gün içinde sonuçlandırılmazsa doğrudan Genel Kurul gündemine alınması istenebilir.",
			"Temel kanun olarak görüşülen tekliflerde her bölüm en fazla 30 maddeden oluşur."
		]
	},
	"pdf-6216": {
		summary: "Anayasa Mahkemesinin kuruluşunu, 15 üyesinin seçimini, norm denetimini, bireysel başvuruyu ve Yüce Divan yargılamasını düzenler.",
		criticalPoints: [
			"15 üye (12 CB + 3 TBMM); görev süresi 12 yıl, emeklilik yaşı 65; iki defa seçilemez.",
			"Genel Kurul en az 10 üye ile, Bölümler Başkanvekili + 4 üye ile toplanır.",
			"Bireysel başvuru süresi 30 gün; soyut norm denetimi şekil 10 gün / esas 60 gündür."
		],
		detailedPoints: [
			"Anayasa değişikliğinin iptali, siyasi partilerin kapatılması ve Devlet yardımından yoksun bırakma kararları 2/3 çoğunlukla alınır.",
			"Somut norm denetiminde (itiraz yolu) AYM 5 ay içinde karar verir; ret kararından sonra 10 yıl boyunca aynı hükme itiraz edilemez.",
			"Bireysel başvuru, Anayasa ve AİHS ortak alanındaki temel hakların kamu gücüyle ihlaline karşı olağan yollar tüketildikten sonra yapılır.",
			"İhlal tespitinde yeniden yargılama veya tazminata hükmedilir; yerindelik denetimi yapılamaz.",
			"Yüce Divan kararlarına karşı yalnızca AYM Genel Kuruluna 15 gün içinde yeniden inceleme başvurusu yapılabilir."
		]
	},
	"pdf-3376": {
		summary: "TBMM’de kabul edilen Anayasa değişikliklerinin halkoylamasına (referanduma) sunulma takvimini ve oylama usulünü düzenler.",
		criticalPoints: [
			"Halkoylaması, kanunun Resmi Gazete’de yayımını takip eden 60. günden sonraki ilk pazar günü yapılır.",
			"Oy pusulasında beyaz renk üzerinde \"Evet\", kahverengi renk üzerinde \"Hayır\" yer alır.",
			"Geçerli oyların yarısından fazlası (%50+1) \"Evet\" olursa değişiklik kabul edilmiş sayılır."
		],
		detailedPoints: [
			"360–399 arası oyla kabul edilen Anayasa değişiklikleri Cumhurbaşkanınca geri gönderilmezse zorunlu halkoylamasına gider.",
			"Propaganda dönemi oy verme gününden önceki 7. günde başlar ve bir gün önce saat 18.00’de sona erer.",
			"Yurt dışı seçmenler dış temsilciliklerde ve gümrük kapılarında oy kullanabilir.",
			"İlçe ve il seçim kurulu tutanaklarına itirazlar YSK tarafından kesin karara bağlanır.",
			"Kesin sonuçların Resmi Gazete’de ilanı ile Anayasa değişikliği yürürlüğe girer."
		]
	},
	"pdf-2820": {
		summary: "Siyasi partilerin kuruluşu, teşkilatlanması, finansmanı, mali denetimi ve kapatılma usullerini düzenleyen temel kanundur.",
		criticalPoints: [
			"En az 30 Türk vatandaşınca önceden izin almaksızın kurulur; büyük kongre 2–3 yılda bir toplanır.",
			"Hazine yardımı için son genel seçimde geçerli oyların %3’ünden fazlasını almak gerekir.",
			"Mali denetimi Sayıştay yardımıyla AYM yapar; kapatma davasını Yargıtay C. Başsavcısı açar."
		],
		detailedPoints: [
			"Hakimler, savcılar, memurlar, TSK mensupları ve yükseköğretim öncesi öğrenciler siyasi partilere üye olamaz.",
			"Köy ve mahallelerde teşkilat kurulamaz; yalnızca merkez, il, ilçe ve belde teşkilatları kurulabilir.",
			"Yabancı devletler ve kuruluşlardan maddi yardım alınması doğrudan temelli kapatma sebebidir.",
			"Parti kapatma kararında kapatmaya neden olan üyeler 5 yıl süreyle başka partinin kurucusu, yöneticisi veya denetçisi olamaz.",
			"Parti sicilleri Yargıtay Cumhuriyet Başsavcılığı tarafından tutulur."
		]
	},
	"pdf-2839": {
		summary: "TBMM’nin 600 milletvekilinin seçim çevrelerini, %7 ülke barajını, D’Hondt dağıtımını ve ara seçim şartlarını düzenler.",
		criticalPoints: [
			"Ülke seçim barajı %7’dir (7393 s.K.); ittifak halinde toplam oya bakılır, çevre barajı yoktur.",
			"Seçim çevreleri: 18’e kadar 1 çevre, 19–35 arası 2 çevre, 36+ milletvekili çıkaran iller 3 çevre.",
			"Milletvekili seçilme yaşı 18’dir; her il en az 1 milletvekili çıkarır."
		],
		detailedPoints: [
			"Milletvekillikleri seçim çevrelerinde D’Hondt nispi temsil sistemine göre dağıtılır.",
			"Partilerin seçime katılabilmesi için en az 6 ay önce 41 ilde teşkilat kurup büyük kongre yapması veya TBMM’de grubunun bulunması gerekir.",
			"Ara seçim genel seçimden 30 ay geçmedikçe ve genel seçime 1 yıl kala yapılamaz (bir ilin hiç üyesi kalmazsa 90 gün içinde yapılır).",
			"Hakim, savcı ve TSK mensupları aday olup seçilemezlerse eski mesleklerine dönemezler.",
			"Yurt dışı oylar Türkiye geneli oranları ölçüsünde il seçim çevrelerine yansıtılır."
		]
	},
	"pdf-6271": {
		summary: "Cumhurbaşkanının halk tarafından doğrudan seçilmesine ilişkin adaylık, iki turlu oylama ve kampanya finansmanı kurallarını belirler.",
		criticalPoints: [
			"Aday gösterme: TBMM’de grubu bulunan partiler, son seçimde tek/birlikte %5 alan partiler veya 100.000 seçmen.",
			"40 yaşını doldurmuş, yükseköğrenimli, milletvekili seçilme yeterliğine sahip Türk vatandaşı aday olabilir.",
			"İlk turda %50+1 çıkmazsa 2. pazar günü en çok oy alan 2 aday arasında ikinci tur yapılır."
		],
		detailedPoints: [
			"Bir kimse en fazla iki defa Cumhurbaşkanı seçilebilir (2. dönemde TBMM’nin seçimi yenilemesi istisnası saklıdır).",
			"İkinci tura kalan adaylardan biri ölür veya yeterliğini yitirirse 1. tur sırasına göre sonraki aday ikame edilir; tek aday kalırsa referandum yapılır.",
			"Makamın boşalması halinde 45 gün içinde yeni Cumhurbaşkanı seçimi yapılır.",
			"Adaylar yalnızca Türk vatandaşlarından bağış alabilir; seçim hesaplarını YSK denetler.",
			"Seçimlerin yenilenmesi kararı verilirse 60. günü takip eden ilk pazar günü TBMM ve CB seçimi birlikte yapılır."
		]
	},
	"pdf-7062": {
		summary: "Yüksek Seçim Kurulunun yapısını, 11 üyesinin seçim usulünü, genel müdürlüklerini ve kararlarının kesinliğini düzenler.",
		criticalPoints: [
			"7 asıl + 4 yedek = 11 üye (6’sını Yargıtay, 5’ini Danıştay Genel Kurulu seçer).",
			"YSK üyelerinin görev süresi 6 yıldır; süresi biten yeniden seçilebilir.",
			"YSK kararları kesindir; aleyhine AYM bireysel başvurusu dahil hiçbir yargı merciine gidilemez."
		],
		detailedPoints: [
			"YSK Başkanı ve Başkanvekili kendi üyeleri arasından gizli oyla ve salt çoğunlukla seçilir.",
			"Kurul 7 üye ile toplanır ve kararlarını katılanların salt çoğunluğuyla (en az 4 oy) alır.",
			"Boşalan üyeliğe yeni seçilen kişi kalan süreyi değil, tam 6 yıllık görev süresini tamamlar.",
			"Merkez teşkilatında Seçim Hizmetleri Genel Müdürlüğü ve Seçmen Kütüğü Genel Müdürlüğü bulunur.",
			"Taşrada il ve ilçe seçim kurulları seçim müdürlükleriyle birlikte görev yapar."
		]
	},
	"pdf-2935": {
		summary: "Olağanüstü hal ilanı usulünü, vatandaşlara getirilecek yükümlülükleri, mülki amir yetkilerini ve OHAL tedbirlerini düzenler.",
		criticalPoints: [
			"Cumhurbaşkanı en fazla 6 ay süreyle OHAL ilan eder; aynı gün Resmi Gazete’de yayımlanıp TBMM onayına sunulur.",
			"TBMM her defasında en fazla 4 ay uzatabilir (savaş halinde 4 ay sınırı aranmaz).",
			"OHAL tedbirlerine karşı açılan davalarda yürütmenin durdurulması kararı verilemez (m.33)."
		],
		detailedPoints: [
			"OHAL sebepleri: Savaş, kalkışma, şiddet hareketlerinin yaygınlaşması, tabii afet, salgın hastalık ve ağır ekonomik bunalım.",
			"Tabii afet ve salgın hastalıklarda 18–60 yaş arası vatandaşlara çalışma, para ve mal yükümlülüğü getirilebilir.",
			"Şiddet olayları OHAL’inde sokağa çıkma yasağı, yayın yasakları ve toplantı erteleme/yasaklama uygulanabilir.",
			"Bir ilde OHAL ilanında yetki ve koordinasyon o ilin valisine aittir; vali gerektiğinde askeri birliklerden yardım isteyebilir.",
			"OHAL CBK’ları 3 ay içinde TBMM’de görüşülmezse kendiliğinden yürürlükten kalkar."
		]
	},
	"pdf-5901": {
		summary: "Türk vatandaşlığının doğumla ve sonradan kazanılması, çıkma izni, kaybettirme ve Mavi Kart rejimini düzenler.",
		criticalPoints: [
			"Doğumla kazanmada esas ilke soy bağıdır; tamamlayıcı ilke doğum yeri esasıdır.",
			"Genel yoldan kazanma için geriye doğru kesintisiz 5 yıl, evlilik yoluyla kazanma için en az 3 yıl evlilik gerekir.",
			"Çıkma iznine İçişleri Bakanlığı, istisnai kazanma ve kaybettirmeye Cumhurbaşkanı karar verir."
		],
		detailedPoints: [
			"İstisnai yoldan vatandaşlık kazanmada 5 yıllık ikamet şartı aranmaz; Cumhurbaşkanı kararıyla kazanılır.",
			"Doğumla Türk vatandaşı olup çıkma izniyle ayrılanlar Mavi Kart haklarından (seçme-seçilme ve asli memuriyet hariç) yararlanır.",
			"Yalan beyan veya önemli hususları gizleyerek vatandaşlık kazananların kararı iptal edilir (geriye yürür).",
			"Evlat edinilen ergin olmayan yabancı milli güvenlik engeli yoksa vatandaşlık kazanabilir.",
			"Vatandaşlıktan kaybettirme ve ret kararlarına karşı idari yargı yolu açıktır."
		]
	},
	"pdf-2893": {
		summary: "Türk Bayrağının standart oranlarını, çekilip indirilme esaslarını, yarıya çekilme hallerini ve kullanım yasaklarını düzenler.",
		criticalPoints: [
			"Bayrağın boyu genişliğinin (G) 1,5 katıdır (2:3 oranı); uçkurluk genişliği 1/30 G’dir.",
			"10 Kasım’da ve milli yas ilan edilen günlerde yarıya çekilir.",
			"Yırtık, kirli, soluk kullanılamaz; elbise/üniforma ve ticari/siyasi amblem yapılamaz."
		],
		detailedPoints: [
			"Kamu kurumlarında ve yurt dışı temsilciliklerde sürekli çekili kalır; törenle çekilip indirilen yerlerde gün doğuşu-batışı esas alınır.",
			"Cumhurbaşkanı, şehitler, eski cumhurbaşkanları ve Tüzükteki kişilerin tabutlarına örtülebilir.",
			"Açılış törenlerinde Atatürk heykellerine ve resmi yemin törenlerinde masalara örtülebilir.",
			"Kanuna aykırı bayrakların satışı ve kullanımı valilik ve kaymakamlıklarca önlenir ve toplatılır.",
			"Ayın dış çapı 1/2 G, iç çapı 0,4 G, yıldız dairesi çapı 1/4 G oranındadır."
		]
	},
	"pdf-657": {
		summary: "Devlet memurlarının hizmet sınıflarını, ödev ve yasaklarını, disiplin cezalarını ve özlük haklarını düzenleyen temel personel kanunudur.",
		criticalPoints: [
			"Disiplin cezaları: Uyarma, Kınama, Aylıktan Kesme (1/30–1/8), Kademe İlerlemesinin Durdurulması (1–3 yıl), Çıkarma.",
			"Uyarma/kınama/aylıktan kesmede itiraz 7 gün; disiplin cezalarında savunma süresi en az 7 gündür.",
			"Adaylık süresi en az 1 yıl, en çok 2 yıldır; mazeretsiz kesintisiz 10 gün göreve gelmeyen çekilmiş sayılır."
		],
		detailedPoints: [
			"Temel ilkeler: Sınıflandırma (12 hizmet sınıfı), Kariyer ve Liyakat ilkeleri.",
			"İstihdam şekilleri: Memurlar (4/A), Sözleşmeli Personel (4/B), İşçiler (4/D) — geçici personel (4/C) kaldırılmıştır.",
			"Uyarma ve kınamada zamanaşımı 1 ay, aylıktan kesme ve kademe durdurmada 1 ay; çıkarma cezasında 6 aydır (her halde ceza zamanaşımı 2 yıl).",
			"İzinler: 1–10 yıl arası yıllık izin 20 gün, 10 yıldan fazla 30 gün; analık izni doğum öncesi 8 + sonrası 8 hafta.",
			"Tüm disiplin cezalarına karşı idari yargıda 60 gün içinde iptal davası açılabilir."
		]
	},
	"pdf-4483": {
		summary: "Memurlar ve diğer kamu görevlilerinin görevleri sebebiyle işledikleri suçlardan dolayı yargılanabilmeleri için ön inceleme ve soruşturma izni usulünü düzenler.",
		criticalPoints: [
			"İlçede görevli memurlar için izin mercii Kaymakam; ilde ve merkez ilçede görevliler için Vali’dir.",
			"Soruşturma izni verilip verilmemesine karar verme süresi ön inceleme dahil en çok 30 gün (+15 gün ek süre).",
			"İzin kararına karşı itiraz süresi tebliğden itibaren 10 gündür (Bölge İdare Mahkemesi veya Danıştay 2. Daire)."
		],
		detailedPoints: [
			"Kaymakamlar hakkında soruşturma iznini Vali (il veya bölge durumu dışında İçişleri Bakanı — merkez/il ayrımına dikkat: kaymakamlar ilde Vali, büyükşehir/merkezde İçişleri Bakanlığı yetkisi; m.3 ilçe/il ayrımı!).",
			"Valiler ve büyükşehir belediye başkanları hakkında soruşturma izni İçişleri Bakanı tarafından verilir.",
			"Ağır cezayı gerektiren suçüstü hallerinde genel hükümler doğrudan uygulanır, 4483 izni aranmaz.",
			"Disiplin soruşturması açılması için 4483 sayılı Kanuna göre izin alınmasına gerek yoktur.",
			"İtiraz merciinin vereceği kararlar kesindir."
		]
	},
	"pdf-3628": {
		summary: "Kamu görevlilerinin mal bildiriminde bulunma yükümlülüğünü ve rüşvet/yolsuzluk suçlarında soruşturma usullerini düzenler.",
		criticalPoints: [
			"Genel mal bildirimi sonu (0) ve (5) ile biten yılların en geç Şubat ayı sonuna kadar yenilenir.",
			"Mal varlığında önemli değişiklik olursa 1 ay içinde ek mal bildirimi verilmelidir.",
			"3628 kapsamındaki yolsuzluk ve rüşvet suçlarında 4483 sayılı Kanun (soruşturma izni) uygulanmaz!"
		],
		detailedPoints: [
			"Göreve başlarken, görevden ayrılırken (1 ay içinde) ve malvarlığında asgari aylık net tutarın 5 katını aşan artışta bildirim zorunludur.",
			"Mal bildirimleri gizlidir ve özlük dosyasında saklanır.",
			"Gerçeğe aykırı mal bildiriminde bulunan veya süresinde bildirim vermeyen memura hapis ve kamu hizmetinden yasaklama uygulanır.",
			"Haksız mal edinme tespit edilirse haksız edinilen malın zoralımına karar verilir.",
			"Kapsama giren suçlarda Cumhuriyet savcıları doğrudan soruşturma başlatır."
		]
	},
	"pdf-5176": {
		summary: "Kamu Görevlileri Etik Kurulunun kuruluşunu, etik davranış ilkelerini ve etik ihlal inceleme usulünü belirler.",
		criticalPoints: [
			"Kurul 11 üyeden oluşur; üyeleri Cumhurbaşkanı tarafından 4 yıl için seçilir.",
			"Cumhurbaşkanı, TBMM üyeleri, TSK, yargı mensupları ve üniversiteler bu Kanun kapsamı dışındadır.",
			"Başvurular kural olarak en az genel müdür ve eşiti üst düzey görevliler için doğrudan Kurula yapılır."
		],
		detailedPoints: [
			"Etik ilkeler: Saydamlık, tarafsızlık, dürüstlük, hesap verebilirlik ve kamu yararını gözetme.",
			"Genel müdürün altındaki kamu görevlileri hakkındaki başvurular kurumların kendi yetkili disiplin kurullarınca incelenir.",
			"Kurul incelemelerini başvuru veya ihbar tarihinden itibaren en geç 3 ay içinde sonuçlandırır.",
			"Kurulun etik ihlal tespit kararları Resmi Gazete’de yayımlanabilir (AYM iptali sonrası yayım hükmü yeniden düzenlenmiştir).",
			"Kurum içi etik komisyonları en az 3 kişiden oluşur."
		]
	},
	"pdf-4688": {
		summary: "Kamu görevlilerinin sendika ve konfederasyon kurma haklarını, toplu sözleşme sürecini ve Kamu Görevlileri Hakem Kurulunu düzenler.",
		criticalPoints: [
			"Sendika kurmak için önceden izin alınmaz; memurların grev ve toplu iş bırakma hakkı yoktur.",
			"Toplu sözleşme 2 yıl için Ağustos ayının ilk iş günü başlar ve en geç son iş günü tamamlanır.",
			"Anlaşmazlık halinde 11 üyeli Kamu Görevlileri Hakem Kurulu 5 iş günü içinde kesin karar verir."
		],
		detailedPoints: [
			"Mülki idare amirleri (vali, kaymakam), hakimler-savcılar, TSK, emniyet ve MİT mensupları sendika kuramaz ve üye olamaz.",
			"Toplam 11 hizmet kolu belirlenmiştir; sendikalar yalnızca kendi hizmet kolundaki iş yerlerinde kurulabilir.",
			"Sendika yöneticiliği nedeniyle aylıksız izne ayrılanların özlük hakları korunur.",
			"Kurum İdari Kurulları yılda 2 kez (Nisan ve Ekim aylarında) toplanır.",
			"Kamu Görevlileri Hakem Kurulunun kararları kesindir ve toplu sözleşme hükmündedir."
		]
	},
	"pdf-7315": {
		summary: "İlk defa veya yeniden kamu hizmeti ve görevlerine atanacaklar hakkında yapılacak arşiv araştırması ve güvenlik soruşturmasının esaslarını düzenler.",
		criticalPoints: [
			"İlk defa/yeniden memuriyete atanacak herkese Arşiv Araştırması; gizlilik dereceli/kritik kadrolara ayrıca Güvenlik Soruşturması yapılır.",
			"Mülki idare amirleri, hakim-savcılar, emniyet, TSK, MİT ve öğretmenler hakkında güvenlik soruşturması zorunludur.",
			"Değerlendirme Komisyonu atamaya yetkili amirin başkanlığında en az 5 kişiden oluşur."
		],
		detailedPoints: [
			"Arşiv araştırması adli sicil, kolluk aramaları ve tahdit bilgilerini kapsar; 30 iş günü içinde sonuçlandırılır.",
			"Güvenlik soruşturması ise kişinin kolluk ve istihbarat kayıtlarıyla yabancı devlet/terör örgütü iltisakını inceler; 60 iş günü içinde tamamlanır.",
			"Soruşturmayı MİT, Emniyet Genel Müdürlüğü ve mahalli mülki idare amirlikleri yürütür.",
			"Elde edilen kişisel veriler değerlendirme amacının dışında kullanılamaz ve 2 yıl sonra (veya işlem kesinleşince) silinir.",
			"Atama yapılmaması kararına karşı 60 gün içinde idari yargıda dava açılabilir."
		]
	},
	"pdf-2942": {
		summary: "Devlet ve kamu tüzel kişilerinin kamu yararı gerektirdiği hallerde özel mülkiyetteki taşınmazları bedelini peşin ödeyerek edinme usulünü düzenler.",
		criticalPoints: [
			"Öncelikle satın alma usulü denenir; anlaşma olmazsa Asliye Hukuk Mahkemesinde bedel tespiti ve tescil davası açılır.",
			"İdare, kamulaştırma kararından itibaren 5 yıl içinde amacına uygun işlem yapmazsa malikin geri alma hakkı doğar.",
			"Kamulaştırma bedeli kural olarak nakden ve peşin ödenir (büyük projelerde en fazla 5 yıl taksit)."
		],
		detailedPoints: [
			"Kamu yararı kararını: Köyde köy ihtiyar heyeti, belediyede belediye encümeni, il özel idaresinde il encümeni, bakanlıklarda ilgili bakanlık verir.",
			"Onay mercii: Köy/belediye/il özel idaresi kararlarında ilçede Kaymakam, il merkezinde Vali onaylar.",
			"Acele kamulaştırma (m.27): Yurt savunması veya Cumhurbaşkanınca aceleliğine karar verilen hallerde mahkemece 7 gün içinde kıymet takdiriyle el konulabilir.",
			"Bedel tespiti davasında idare tarafından taşınmazın malikine yapılan tebligattan itibaren 30 gün içinde idari yargıda iptal davası açılabilir.",
			"Trampa yoluyla kamulaştırma malikin kabulü halinde mümkündür."
		]
	},
	"pdf-2886": {
		summary: "Kamu idarelerinin satış, kiraya verme, trampa ve mülkiyetin gayri ayni hak tesisi (gelir getirici) ihalelerinin usulünü düzenler.",
		criticalPoints: [
			"4734 s.K. harcama (alım) ihalelerini; 2886 s.K. ise genellikle satış, kiralama gibi gelir getirici işlemleri düzenler.",
			"İhale usulleri: Kapalı teklif (esas usul), Belli istekliler arasında kapalı teklif, Açık teklif, Pazarlık, Yarışma.",
			"Geçici teminat miktarı tahmin edilen bedelin %3’üdür; kesin teminat ise ihale bedelinin %6’sıdır."
		],
		detailedPoints: [
			"Temel ilkeler: İhtiyaçların en iyi şekilde, uygun şartlarla, zamanında karşılanması ve ihalede açıklık ile rekabetin sağlanması.",
			"İta amiri ihale kararını karar tarihinden itibaren en geç 15 iş günü içinde onaylar veya gerekçesiyle iptal eder.",
			"İhalelere katılamayacak olanlar arasında ihale yetkilileri, komisyon üyeleri ve bunların belirli derecede yakınları bulunur.",
			"Sözleşme yapıldıktan sonra idareye veya yükleniciye göre fesih ve teminat iradı esasları düzenlenmiştir.",
			"İhale yasaklamaları 1 yıla kadar (ilgili bakanlıkça) Resmi Gazete’de ilan edilir."
		]
	},
	"pdf-4734": {
		summary: "Kamu kurumlarının mal, hizmet alımı ve yapım işi (harcama) ihalelerinin şeffaflık, rekabet ve denetim esaslarını düzenler.",
		criticalPoints: [
			"Temel ihale usulleri: Açık ihale usulü (esas), Belli istekliler arasında ihale usulü, Pazarlık usulü (doğrudan temin ihale usulü değil, alım yöntemidir!).",
			"İdari başvuru: Önce ihaleyi yapan idareye şikayet (10/5 gün), ardından Kamu İhale Kurumuna itirazen şikayet (10 gün) zorunludur.",
			"Geçici teminat en az %3 oranındadır (itiraz süreçleri tüketilmeden idari yargıya dava açılamaz)."
		],
		detailedPoints: [
			"Temel ilkeler: Saydamlık, rekabet, eşit muamele, güvenirlik, gizlilik, kamuoyu denetimi, ihtiyaçların uygun şartlarla ve zamanında karşılanması.",
			"Kamu İhale Kurumu (KİK) 9 üyeden oluşur; idari ve mali özerkliğe sahip düzenleyici kurumdur.",
			"Doğrudan temin (m.22): İlan yapılmaksızın ve teminat alınmaksızın parasal limit dahilinde veya tek kaynak durumlarında yapılır.",
			"İhale kararlarına karşı yasaklılık yaptırımı fiilin ağırlığına göre 1 yıldan 2 yıla kadar verilir.",
			"Aşırı düşük tekliflerin (m.38) ihale komisyonunca sorgulanıp değerlendirilmesi zorunludur."
		]
	},
	"pdf-4735": {
		summary: "4734 sayılı Kamu İhale Kanununa göre yapılan ihaleler sonucunda imzalanan kamu ihale sözleşmelerinin uygulanmasını ve feshini düzenler.",
		criticalPoints: [
			"Sözleşme türleri: Anahtar teslimi götürü bedel, Götürü bedel, Birim fiyat ve Karma sözleşmeler.",
			"Sözleşmelerde mücbir sebep halleri dışında süre uzatımı ve fiyat farkı esasları belirlenmiştir.",
			"İdare ile yüklenici arasında sözleşme imzalandıktan sonra çıkan uyuşmazlıklar kural olarak adli yargıda (Asliye Hukuk/Ticaret) çözülür."
		],
		detailedPoints: [
			"Yüklenicinin sözleşmeyi devri ancak zorunlu hallerde ve ihale yetkilisinin yazılı izniyle mümkündür.",
			"İş artışı: Götürü bedel işlerde %10’a, birim fiyat sözleşmelerde %20’ye kadar iş artışı yaptırılabilir.",
			"Mücbir sebepler: Doğal afetler, kanuni grev, genel salgın hastalık ve kısmi/genel seferberlik ilanı.",
			"Kesin teminat işin kabulü ve SGK borcu bulunmadığının belgelenmesiyle iade edilir.",
			"Sözleşmenin feshi halinde kesin teminat Hazineye gelir kaydedilir ve yasaklama işlemi başlatılır."
		]
	},
	"pdf-1774": {
		summary: "Konaklama tesisleri, çalışanlar ve belirli iş yerlerinde kimlik bildirme yükümlülüğünü ve mülki amir/kolluk denetimini düzenler.",
		criticalPoints: [
			"Otel, motel, pansiyon, kamp vb. yerler konaklayanların kimlik ve geliş-ayrılış kayıtlarını elektronik ortamda (KBS) anlık kolluğa bildirir.",
			"Çalışanlara ait kimlik bildirme belgesi işe başlamadan itibaren 3 gün içinde kolluğa verilir.",
			"Yükümlülüğe uymayan işletmelere mülki idare amirleri (vali/kaymakam) tarafından idari para cezası uygulanır."
		],
		detailedPoints: [
			"Geçici konaklama yerleri dışında bekar odaları, iş hanları, şantiyeler ve araç kiralama şirketleri de kapsamdadır.",
			"Araç kiralayan şirketler kiralayan kişinin kimliğini ve kiralanan aracı elektronik sistemle anlık bildirmek zorundadır.",
			"Muhtarların mahalle ve köylerde sürekli veya geçici oturanlarla ilgili bildirim görevleri düzenlenmiştir.",
			"Kayıtlar genel kolluk kuvvetlerinin denetimine her zaman açık tutulmalıdır.",
			"Tekerrür halinde işletme ruhsatının iptaline kadar giden yaptırımlar öngörülmüştür."
		]
	},
	"pdf-2860": {
		summary: "Gerçek ve tüzel kişilerin yardım toplama faaliyetlerinde izin alma makamlarını, yöntemlerini ve mülki idare denetimini düzenler.",
		criticalPoints: [
			"Bir ilin birden fazla ilçesini kapsayan yardım toplamada Vali; bir ilçeyle sınırlı olanlarda Kaymakam izin verir.",
			"Birden fazla ili kapsayan yardım toplama izinlerini faaliyetin yürütüleceği yer valiliği (merkez/ilgililik esası ve İçişleri Bakanlığı bilgisiyle) verir.",
			"İzinsiz yardım toplayanlara mülki amirce idari para cezası verilir ve toplanan değerlere el konulur."
		],
		detailedPoints: [
			"Yardım toplama yöntemleri: Makbuzla, belirli yerlere kutu koyarak, bankalarda hesap açtırarak, yardım pulu/bilet satarak ve kültürel/sportif gösteriler düzenleyerek.",
			"Başvurular izin makamına en az 3 kişiyle (gerçek kişi ise) veya yetkili organ kararıyla (dernek/vakıf ise) yapılır.",
			"İzin süresi 1 yılı geçemez; haklı sebeplerle en fazla 1 yıl daha uzatılabilir.",
			"Yardım toplama giderleri toplanan brüt gelirin belirli oranını (genellikle %10–20 sınırları) aşamaz.",
			"Kamu yararına çalışan dernek ve vakıfların bazıları Cumhurbaşkanı kararıyla izin almadan yardım toplayabilir."
		]
	},
	"pdf-5726": {
		summary: "Ceza muhakemesinde tanıklık yapan kişilerin ve yakınlarının can güvenliğinin korunmasına yönelik tedbirleri ve kurulu düzenler.",
		criticalPoints: [
			"Koruma tedbirleri: Kimlik ve adres bilgilerinin gizlenmesi, duruşmada ses/görüntü değiştirilmesi, fiziki koruma, kimlik değiştirme.",
			"Ağırlaştırılmış müebbet, müebbet, alt sınırı 10 yıl+ hapis veya örgütlü/terör suçlarında uygulanır.",
			"Tanık Koruma Kurulu İçişleri Bakanlığı bünyesinde 11 üyeden oluşur (geçici tedbirleri kolluk/savcılık alabilir)."
		],
		detailedPoints: [
			"Koruma kapsamına tanığın yanı sıra nişanlısı, eşi, altsoyu-üstsoyu ve yakın akrabaları da alınabilir.",
			"Kimlik ve adres değiştirme gibi ağır tedbirler yalnızca Tanık Koruma Kurulu kararıyla uygulanabilir.",
			"Soruşturma aşamasında Cumhuriyet savcısı, kovuşturma aşamasında mahkeme geçici koruma kararı verebilir.",
			"Tedbir uygulanan kişilere geçici maddi yardım ve iş/yerleşim yeri temini sağlanabilir.",
			"Gizlilik ihlali ağır ceza yaptırımına tabidir."
		]
	},
	"pdf-5393": {
		summary: "Belediyelerin kuruluşunu, organlarını (Meclis, Encümen, Başkan), görevlerini, bütçesini ve mülki idare vesayetini düzenler.",
		criticalPoints: [
			"Belediye kurulabilmesi için nüfusun 5.000 ve üzerinde olması gerekir (Cumhurbaşkanı kararı ile kurulur).",
			"Belediye meclisi kararları kesinleştikten itibaren en geç 7 gün içinde mülki idare amirine gönderilir (gönderilmeyen karar yürürlüğe girmez!).",
			"Meclis her ayın ilk haftası toplanır; yılda 1 ay tatil yapabilir."
		],
		detailedPoints: [
			"Belediye organları: Belediye Meclisi (karar organı), Belediye Encümeni (yürütme/danışma), Belediye Başkanı (temsil ve yürütme).",
			"Belediye başkanı meclis kararını hukuka aykırı bulursa 5 gün içinde gerekçesiyle geri gönderebilir; meclis üye tam sayısının salt çoğunluğuyla ısrar ederse kesinleşir.",
			"Kesinleşen meclis kararına karşı mülki idare amiri 10 gün içinde idari yargıya iptal davası açabilir.",
			"Belediyenin yılı kesinleşmiş bütçe gelirlerinin %10’unu aşan iç borçlanması Meclis salt çoğunluğu, %10’un üzeri Çevre, Şehircilik ve İklim Değişikliği Bakanlığı onayı gerektirir.",
			"Belediye hizmetlerinin aksaması halinde Sulh Hukuk Hakiminin tespiti üzerine İçişleri Bakanının bildirimiyle Vali hizmeti yerine getirebilir."
		]
	},
	"pdf-5216": {
		summary: "Büyükşehir belediyelerinin kuruluş şartlarını, büyükşehir ve ilçe belediyeleri arasındaki görev paylaşımını ve organlarını düzenler.",
		criticalPoints: [
			"Büyükşehir belediyesi kurulabilmesi için ilin toplam nüfusunun 750.000’den fazla olması şarttır ve kanunla kurulur.",
			"Büyükşehir belediye sınırları il mülki sınırlarıdır (30 büyükşehirde il özel idareleri kaldırılmıştır).",
			"Büyükşehir belediye meclisi ilçe belediye meclis kararlarını değiştirerek veya aynen kabul edebilir; büyükşehir başkanı 7 gün içinde meclise iade edebilir."
		],
		detailedPoints: [
			"Büyükşehir belediye meclisi, ilçe belediye başkanları ile ilçe meclis üyelerinin 1/5’inden oluşur.",
			"Büyükşehir encümeni: Belediye başkanının başkanlığında, meclisin kendi üyeleri arasından seçeceği 5 üye + genel sekreter dahil başkanın belirlediği 5 birim amirinden (toplam 11 kişi) oluşur.",
			"UKOME (Ulaşım Koordinasyon Merkezi) ve AYKOME (Altyapı Koordinasyon Merkezi) büyükşehir bünyesinde görev yapar.",
			"Büyükşehir belediyesinde ilçe belediyelerinin imar planı değişikliklerini onaylama ve denetleme yetkisi büyükşehir meclisine aittir.",
			"Kırsal mahalle veya kırsal yerleşik alan statüsü ilçe meclisi teklifi ve büyükşehir meclisi kararıyla belirlenir."
		]
	},
	"pdf-5302": {
		summary: "İl özel idarelerinin organlarını (Vali, İl Genel Meclisi, İl Encümeni), görev alanını ve çalışma usulünü düzenler.",
		criticalPoints: [
			"İl Genel Meclisi Başkanı, Vali değil, meclis üyelerinin kendi arasından seçtiği başkandır.",
			"İl Encümeni Başkanı Vali’dir (katılamadığında Genel Sekreter başkanlık eder).",
			"30 büyükşehir belediyesi bulunan ilde İl Özel İdareleri kaldırılmıştır (51 ilde mevcuttur)."
		],
		detailedPoints: [
			"İl genel meclisi kararları 5 gün içinde Valiye gönderilir; Vali 7 gün içinde geri gönderebilir; meclis salt çoğunlukla ısrar ederse kesinleşir.",
			"İl encümeni: Vali başkanlığında meclisin seçtiği 3 üye + Valinin birim amirleri arasından seçtiği 3 üye (toplam 7 kişi).",
			"İl özel idaresi il sınırları içinde tarım, sağlık, bayındırlık, kültür ve belediye sınırları dışındaki imar/altyapı hizmetlerini yürütür.",
			"Genel sekreter il özel idaresinin idari amiridir; Valinin teklifi üzerine İçişleri Bakanınca (atama usulü) görevlendirilir.",
			"Bütçe Kasım ayında görüşülerek Aralık ayı başında kesinleşir."
		]
	},
	"pdf-442": {
		summary: "Köy idaresinin kuruluşunu, organlarını (Köy Derneği, İhtiyar Meclisi, Muhtar), mecburi-ihtiyari işlerini ve imece-salmayı düzenler.",
		criticalPoints: [
			"Nüfusu 2.000’den aşağı olan yurtlara köy denir; İçişleri Bakanlığı kararıyla kurulur.",
			"Köy organları: Köy Derneği (köydeki tüm seçmenler), İhtiyar Meclisi ve Muhtar.",
			"Köy işleri mecburi ve isteğe bağlı (ihtiyari) işler olarak ikiye ayrılır; imece ve salma başlıca gelir/çalışma yöntemleridir."
		],
		detailedPoints: [
			"Köy muhtarının köy yararına olmayan kararlarını ilçede Kaymakam, merkez ilçede Vali bozabilir (ancak muhtar yerine doğrudan karar alamaz).",
			"Köy İhtiyar Meclisinin tabii üyeleri: Köy öğretmeni ve köy imamıdır.",
			"Büyükşehir belediyesi olan 30 ilde köylerin tüzel kişiliği 6360 sayılı Kanunla kaldırılarak mahalleye dönüştürülmüştür.",
			"Köy korucuları (güvenlik korucuları) ve köy bütçesi esasları 442 sayılı Kanunda düzenlenmiştir.",
			"Salma, köy bütçesinin giderlerini karşılamak için hane başına alınan yerel katkıdır."
		]
	},
	"pdf-5355": {
		summary: "Belediyeler, il özel idareleri ve köylerin ortak hizmet yürütmek üzere kurdukları mahalli idare birliklerinin kuruluşunu düzenler.",
		criticalPoints: [
			"Mahalli idare birliği, ilgili meclislerin kararı üzerine Cumhurbaşkanının izniyle kurulur ve tüzel kişilik kazanır.",
			"Birlik organları: Birlik Meclisi, Birlik Encümeni ve Birlik Başkanı.",
			"Köylere Hizmet Götürme Birliklerinin (KHGB) başkanı ilçede Kaymakam, merkez ilçede Vali (veya görevlendirdiği vali yardımcısı)dır."
		],
		detailedPoints: [
			"Birlikler su, kanalizasyon, katı atık, turizm, altyapı veya ortak satın alma amacıyla kurulabilir.",
			"Birlik meclisi yılda en az 2 defa (Mayıs ve Ekim veya tüzüğünde belirtilen aylarda) toplanır.",
			"Birlikler kendi adlarına bütçe yapar, personel istihdam edebilir ve taşınır/taşınmaz mal edinebilir.",
			"Köylere Hizmet Götürme Birliği encümeni; birlik başkanı + 2 il genel meclisi üyesi + 2 köy muhtarından (toplam 5 kişi) oluşur.",
			"Birlik tüzüğünün değiştirilmesi de kuruluş iznindeki usule tabidir."
		]
	},
	"pdf-2972": {
		summary: "İl genel meclisi, belediye başkanlığı, belediye meclisi ve köy/mahalle muhtarlık seçimlerinin takvimini ve seçim sistemini düzenler.",
		criticalPoints: [
			"Mahalli idare seçimleri 5 yılda bir Mart ayının son pazar günü yapılır.",
			"Belediye başkanlığı ve muhtarlık seçimlerinde tek turlu çoğunluk sistemi; meclis seçimlerinde %10 barajlı D’Hondt uygulanır.",
			"Muhtarlık ve ihtiyar heyeti seçimlerinde siyasi partiler aday gösteremez."
		],
		detailedPoints: [
			"Meclis üyeliklerinin dağıtımında ilçe seçim çevresindeki toplam geçerli oyların 1/10’u (%10 barajı) D’Hondt öncesi düşülür.",
			"Büyükşehir belediye başkanlığı seçiminde tüm ildeki seçmenler oy kullanır.",
			"Seçimlerin başlangıç tarihi seçim yılının 1 Ocak günüdür.",
			"Boşalan belediye başkanlığı halinde belediye meclisi yeni başkan seçer (terör soruşturması dışında meclis üyeleri arasından).",
			"Mahalli idarelerde adaylık için yaş şartı 18’dir; muhtarlık için en az 6 aydır o mahalle/köyde ikamet şartı aranır."
		]
	},
	"pdf-6360": {
		summary: "13 (toplam 14 ile çıkan) ilde büyükşehir belediyesi kurulmasını, 30 büyükşehirde il özel idareleri ve köylerin kaldırılmasını düzenler.",
		criticalPoints: [
			"30 büyükşehir ilinde İl Özel İdareleri, belde belediyeleri ve köylerin tüzel kişiliği kaldırılmıştır.",
			"Kaldırılan köyler mahalleye dönüşmüş; il mülki sınırları büyükşehir belediye sınırı sayılmıştır.",
			"Valilikler bünyesinde Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB) kurulmuştur."
		],
		detailedPoints: [
			"Büyükşehir ilçe belediyesi kurulabilmesi için nüfus şartı 20.000’e indirilmiştir.",
			"Kaldırılan köylerin ve beldelerin mal varlıkları ilgili ilçe belediyesine veya büyükşehir belediyesine devredilmiştir.",
			"YİKOB, illerde kamu kurumlarının yatırım ve hizmetlerini izleyen, koordine eden ve merkezi idare temsilcisi olarak görev yapan özel bütçeli olmayan bir kuruluştur.",
			"Vergi gelirlerinden büyükşehirlere ayrılan pay oranları yeniden düzenlenmiştir.",
			"Toplam büyükşehir belediyesi sayısı 30’a çıkarılmıştır (sonradan Ordu eklenmiştir)."
		]
	},
	"pdf-ekonomi-teori": {
		summary: "Kaymakamlık Alan Bilgisi sınavında 5018, 4046 ve 4054 sayılı kanunlar dışındaki mikroekonomi, makroekonomi, para-banka, uluslararası iktisat ve Türkiye ekonomisi teorik/sayısal sorularını kapsar.",
		criticalPoints: [
			"Mikroekonomi: Talep-arz esneklikleri, Hicks/Slutsky ikame-gelir etkisi, tam rekabet, monopol (Lerner Endeksi), oligopol (Cournot/Stackelberg/Bertrand) ve piyasa başarısızlıkları (Pigou/Coase/Samuelson).",
			"Makroekonomi & Para-Banka: GSYH/deflatör, Keynesyen açık ekonomi çarpanı, IS-LM dışlama etkisi ve likidite tuzağı, Phillips eğrisi (NAIRU), para çarpanı ve TCMB açık piyasa araçları.",
			"Uluslararası İktisat & Türkiye Ekonomisi: Mundell-Fleming (İmkânsız Üçlü), Marshall-Lerner ve J-eğrisi, ödemeler bilançosu dengesi, 2001 sonrası enflasyon hedeflemesi ve güncel makro göstergeler."
		],
		detailedPoints: [
			"Tüketici dengesinde fayda maksimizasyonu MUx/Px = MUy/Py koşuluyla sağlanır; Giffen malında negatif gelir etkisi pozitif ikame etkisinden büyüktür.",
			"Tam rekabette uzun dönem dengesi P = MC = min ATC iken monopolde MR = MC ve Lerner Endeksi L = (P - MC)/P = 1/|e_d| formülüyle ölçülür.",
			"Dışa açık gelir vergili harcama çarpanı k = 1 / [1 - c(1 - t) + m], genişletilmiş para çarpanı m = (1 + c) / (r_r + e + c) biçimindedir.",
			"IS-LM analizinde LM yataysa (likidite tuzağı) maliye politikası tam etkin, LM dikeyse (Klasik bölge) genişletici maliye politikası tam dışlamaya yol açar.",
			"Mundell-Fleming modelinde tam sermaye hareketliliği altında esnek kurda para politikası, sabit kurda maliye politikası tam etkindir."
		]
	},
	"pdf-5018": {
		summary: "Merkezi yönetim ve genel yönetim bütçe süreçlerini, mali kontrolü, harcama yetkilisi-gerçekleştirme görevlisi ayrımını ve iç denetimi düzenler.",
		criticalPoints: [
			"Genel yönetim kapsamı: Merkezi yönetim (I, II, III sayılı cetveller), Sosyal Güvenlik Kurumları (IV) ve Mahalli İdareler.",
			"I sayılı cetvel Genel Bütçeyi (TBMM, Cumhurbaşkanlığı, Bakanlıklar, Yargı), II sayılı cetvel Özel Bütçeli İdareleri (Üniversiteler vb.), III sayılı cetvel Düzenleyici ve Denetleyici Kurumları kapsar.",
			"Merkezi yönetim bütçe kanunu teklifi mali yılbaşından en az 75 gün önce, kesin hesap kanunu teklifi mali yıl sonundan itibaren en geç 6 ay içinde TBMM’ye sunulur."
		],
		detailedPoints: [
			"5018 m.11 uyarınca üst yönetici bakanlıklarda bakan, diğer kamu idarelerinde en üst yönetici, il özel idarelerinde vali ve belediyelerde belediye başkanıdır.",
			"Harcama yetkilisi ile muhasebe yetkilisi görevi aynı kişide birleşemez; mali hizmetler biriminde ön mali kontrol görevini yürütenler mali işlem sürecinde onay/gerçekleştirme görevlisi olamaz.",
			"İç kontrol: Ön mali kontrol (harcama birimleri ve strateji geliştirme birimi) ile İç Denetim (İç Denetçiler ve İç Denetim Koordinasyon Kurulu) olmak üzere iki aşamalıdır.",
			"Dış denetim TBMM adına Sayıştay tarafından düzenlilik ve performans denetimi kapsamında yürütülür; Genel Uygunluk Bildirimi kesin hesabın sunulduğu tarihten itibaren 75 gün içinde TBMM’ye verilir.",
			"Ödenek üstü harcama yapılamaz; idareler arasında ödenek aktarmaları kanunla, kurum içi aktarmalar ise mevzuatta belirlenen sınırlar dahilinde yapılır."
		]
	},
	"pdf-4046": {
		summary: "Kamu iktisadi teşebbüsleri ve devlete ait işletmelerin özelleştirme yöntemlerini, değerleme sürecini, istihdam/nakil haklarını ve Özelleştirme İdaresi Başkanlığını düzenler.",
		criticalPoints: [
			"Özelleştirme yöntemleri (m.18): Satış, Kiralama, İşletme hakkının devri (İHD), Mülkiyetin gayri ayni hak tesisi ve Gelir ortaklığı modeli ile diğer hukuki tasarruflar.",
			"Özelleştirme Yüksek Kurulunun (ÖYK) yetkileri 703 sayılı KHK (2018) ile Cumhurbaşkanına devredilmiş; Özelleştirme İdaresi Başkanlığı (ÖİB) Hazine ve Maliye Bakanlığı ile ilgilendirilmiştir.",
			"Özelleştirme kapsam ve programındaki kuruluşlarda 4/A (657 memur) ve 4/B/sözleşmeli personelin diğer kamu kurumlarına nakli (m.22) ile 4857 işçilere iş kaybı tazminatı (m.21) güvence altına alınmıştır."
		],
		detailedPoints: [
			"Değer tespit komisyonu en az üç kişiden oluşur; İndirgenmiş Nakit Akımları (İNA), Defter Değeri, Net Aktif Değeri ve Fiyat/Kazanç gibi uluslararası değerleme yöntemlerinden en az ikisi uygulanır.",
			"Stratejik kuruluşlarda devletin ekonomi ve güvenlik gerekleriyle karar alma süreçlerinde belirleyici olabilmesi için \"imtiyazlı hisse (altın hisse)\" tesis edilebilir (m.13).",
			"7491 sayılı Kanun ve 7579 sayılı Kanun (2026) dahil güncel düzenlemelerle özelleştirme kapsamındaki taşınmazların imar, ihale, devir ve süre uzatımı hükümleri güncellenmiştir.",
			"Özelleştirme işlemlerine karşı açılan iptal davaları 2577 sayılı İYUK m.20/A kapsamında ivedi yargılama usulüne tabidir (dava açma süresi 30 gün).",
			"Özelleştirme gelirleri Özelleştirme Fonunda toplanır; fonda biriken kaynaklar Hazineye ve yasal paydaşlara aktarılır."
		]
	},
	"pdf-4054": {
		summary: "Mal ve hizmet piyasalarındaki rekabeti kısıtlayıcı anlaşmaları, hakim durumun kötüye kullanılmasını ve yoğunlaşma doğuran birleşme-devralmaları denetleyen Rekabet Hukuku kanunudur.",
		criticalPoints: [
			"Rekabet Kurulu 7 üyeden oluşur; kararlarına karşı tebliğden itibaren 60 gün içinde yetkili idare mahkemelerinde (Ankara İdare Mahkemeleri) iptal davası açılır.",
			"Temel yasaklar: Rekabeti sınırlayıcı anlaşma, uyumlu eylem ve teşebbüs birliği kararları (m.4), Hakim durumun kötüye kullanılması (m.6) ve Etkin rekabetin önemli ölçüde azaltılmasına (SIEC) yol açan birleşme/devralmalar (m.7).",
			"7246 (2020), 7511 (2024) ve 7549 (2025) değişiklikleriyle taahhüt, uzlaşma, de minimis ve dijital/yerinde inceleme yetkileri güncellenmiş; idari para cezası yıllık gayri safi gelirin %10’una kadar öngörülmüştür."
		],
		detailedPoints: [
			"Rekabet Kurumu kamu tüzel kişiliğini haiz, idari ve mali özerkliğe sahip düzenleyici ve denetleyici bir kurumdur (5018 III sayılı cetvel).",
			"Menfi tespit (m.8) ve bireysel/grup muafiyeti (m.5) kararları 4 şartın birlikte gerçekleşmesi halinde Kurul tarafından verilir.",
			"7246 sayılı Kanunla \"de minimis\" (kayda değer ölçüde kısıtlamama), \"taahhüt\" (m.43/3) ve soruşturma aşamasında %10–%25 ceza indirimi sağlayan \"uzlaşma\" (m.43/5) müesseseleri eklenmiştir.",
			"7511 sayılı Kanun (2024) ile soruşturma bildirimi sonrası 15 günlük ilk savunma evresi kaldırılarak doğrudan yazılı savunma/soruşturma raporu süreci sadeleştirilmiştir.",
			"Yerinde incelemede (m.15) bilişim sistemlerindeki tüm veriler incelenebilir ve kopyalanabilir; engelleme halinde yıllık gayri safi gelirin binde beşine kadar idari para cezası (Tebliğ 2026/1 alt sınırları saklıdır) uygulanır."
		]
	},
	"pdf-6701": {
		summary: "Türkiye İnsan Hakları ve Eşitlik Kurumunun (TİHEK) kuruluşunu, ayrımcılık yasağı ihlallerini ve Ulusal Önleme Mekanizmasını düzenler.",
		criticalPoints: [
			"11 üyeli İnsan Hakları ve Eşitlik Kurulu Cumhurbaşkanı tarafından 4 yıl için seçilir.",
			"15 ayrımcılık temeli yasaklanmıştır (cinsiyet, ırk, renk, dil, din, inanç, mezhep, felsefi/siyasi görüş, etnik köken, servet, doğum, medeni hal, sağlık durumu, engellilik ve yaş).",
			"Kurul ayrımcılık ihlali tespitinde idari para cezası verebilir (ulusal önleme mekanizması olarak alıkonulma yerlerini ziyaret eder)."
		],
		detailedPoints: [
			"Kurum Adalet Bakanlığı ile ilişkili, kamu tüzel kişiliğine ve idari/mali özerkliğe sahip bir kurumdur.",
			"Başvurular ücretsizdir; ayrımcılık ihlali için Kurula başvurmadan önce ilgili kişiye/kuruma başvurulup 30 gün içinde cevap alınamaması veya reddedilmesi şartı aranır.",
			"İşkence ve Kötü Muamele ile Mücadelede Ulusal Önleme Mekanizması (OPCATT) görevini TİHEK yürütür.",
			"Yasama ve yargı organlarının yetki alanına giren işlemler Kurumun inceleme alanı dışındadır.",
			"Kurul incelemelerini başvuru tarihinden itibaren en geç 3 ay (+3 ay ek süre) içinde sonuçlandırır."
		]
	},
	"pdf-6328": {
		summary: "TBMM’ye bağlı Kamu Denetçiliği Kurumunun (Ombudsmanlık) idarenin işleyişini hakkaniyet ve hukuka uygunluk bakımından denetlemesini düzenler.",
		criticalPoints: [
			"Kamu Başdenetçisi TBMM Genel Kurulunca gizli oyla 4 yıl için seçilir (4 turlu seçim; 1-2. tur 2/3, 3. tur 301, 4. tur en çok oy).",
			"Başvuru ücretsizdir; olağan idari başvuru yolları tüketildikten sonra (idari işlemden veya cevaptan itibaren) 6 ay içinde yapılır.",
			"Kurumun kararları bağlayıcı değil, tavsiye niteliğindedir; ancak dava açma süresini durdurur!"
		],
		detailedPoints: [
			"Kurumda 1 Kamu Başdenetçisi ve 5 Kamu Denetçisi bulunur; idarenin her türlü eylem, işlem ve tutumunu inceler.",
			"Cumhurbaşkanının tek başına yaptığı işlemler, yasama ve yargı yetkisine ilişkin işlemler ile TSK’nın sırf askeri faaliyetleri görev alanı dışındadır.",
			"Kurum, başvuruları en geç 6 ay içinde sonuçlandırır.",
			"Kadın ve çocuk hakları başta olmak üzere özel ihtisas alanlarında inceleme yapabilir.",
			"İdarenin tavsiye kararına uymaması halinde 30 gün içinde gerekçesini Kuruma bildirmesi gerekir."
		]
	},
	"pdf-4982": {
		summary: "Herkesin kamu kurumlarından bilgi ve belge talep etme hakkını, yanıt sürelerini ve Bilgi Edinme Değerlendirme Kurulunu düzenler.",
		criticalPoints: [
			"İdare bilgi/belge taleplerine kural olarak 15 iş günü içinde cevap verir (başka kurumdan görüş/bilgi gerekirse 30 iş günü).",
			"Ret kararına karşı 15 gün içinde Bilgi Edinme Değerlendirme Kuruluna (BEDK) itiraz edilebilir (Kurul 30 iş günü içinde karar verir).",
			"BEDK 9 üyeden oluşur; Adalet Bakanlığına bağlı olarak görev yapar."
		],
		detailedPoints: [
			"Türk vatandaşları ve karşılıklılık ilkesi gereği Türkiye’de oturan yabancılar yararlanabilir.",
			"Devlet sırrı, ülkenin ekonomik çıkarları, istihbarat, idari/adli soruşturma gizliliği, özel hayat ve ticari sırlar istisna kapsamındadır.",
			"İstisna kapsamındaki bilgiler ayıklanarak kalan kısımlara erişim sağlanmalıdır (kısmi erişim).",
			"BEDK’ya itiraz edilmesi idari dava açma süresini durdurur.",
			"Yayımlanmış veya kamuya açıklanmış bilgiler için yeniden başvuru zorunlu değildir (erişim yeri bildirilir)."
		]
	},
	"pdf-3071": {
		summary: "Türk vatandaşlarının ve Türkiye’de ikamet eden yabancıların kendileri veya kamuyla ilgili dilek ve şikayetlerini yetkili makamlara iletme hakkını düzenler.",
		criticalPoints: [
			"Yetkili idari makamlar dilekçeye ilişkin işlem sonucunu en geç 30 gün içinde gerekçeli olarak dilekçe sahibine bildirir.",
			"TBMM Dilekçe Komisyonu kendisine gönderilen dilekçeleri en geç 60 gün içinde inceler ve karara bağlar.",
			"Belli bir konuyu ihtiva etmeyen, yargı mercilerinin görevine giren veya adı-soyadı-imza/adresi eksik dilekçeler incelenmez."
		],
		detailedPoints: [
			"Türkiye’de ikamet eden yabancılar karşılıklılık esası gözetilmek ve Türkçe yazılmak şartıyla yararlanır.",
			"Yanlış makama verilen dilekçeler yetkili idari makama gönderilir ve durum dilekçe sahibine bildirilir.",
			"3071 sayılı Kanun Anayasa’nın 74. maddesinin uygulama kanunudur.",
			"Elektronik ortamda (e-Devlet / CİMER üzerinden) yapılan başvurular da aynı hukuki korumadan yararlanır.",
			"İlgili kamu kurumu 30 günlük yanıt süresinde inceleme devam ediyorsa ara cevapla durumu bildirmelidir."
		]
	},
	"pdf-5253": {
		summary: "Derneklerin serbestçe kurulmasını, genel kurul ve yönetim organlarını, denetimlerini ve mülki idare amirlerinin yetkilerini düzenler.",
		criticalPoints: [
			"En az 7 gerçek veya tüzel kişi önceden izin almaksızın dernek kurabilir; kuruluş bildirisi mülki idare amirliğine (valilik/kaymakamlık) verilince tüzel kişilik kazanılır.",
			"Mülki amir belgeleri 60 gün içinde inceler; eksiklik varsa 30 gün süre verir, giderilmezse fesih davası için savcılığa bildirir.",
			"Dernek organları: Genel Kurul (3 yılda bir olağan), Yönetim Kurulu (en az 5 asıl) ve Denetim Kurulu (en az 3 asıl)."
		],
		detailedPoints: [
			"Kamu yararına çalışan dernek statüsü Cumhurbaşkanı kararı ile verilir.",
			"Dernekler yurt dışından nakdi veya ayni yardım almadan önce mülki idare amirliğine bildirimde bulunmak zorundadır.",
			"Derneklerin lokalleri mülki idare amirinin izniyle açılır ve denetlenir.",
			"Dernekler siyasi partilerden ve sendikalardan maddi yardım alamaz ve bunlara yardım yapamaz.",
			"Mülki idare amirleri derneklerin defter ve hesaplarını her zaman denetleyebilir (24 saat önceden bildirim kuralı)."
		]
	}
};
// src/data/lawSummariesPart2.ts
var LAW_SUMMARIES_PART2 = {
	"pdf-5442": {
		summary: "İl ve ilçelerin genel idaresini, yetki genişliği ilkesini, Vali ve Kaymakamın görev, yetki ve hiyerarşisini düzenleyen en temel taşra kanunudur.",
		criticalPoints: [
			"İllerin kurulması, kaldırılması, merkezlerinin belirtilmesi, adlarının değiştirilmesi ve ilçelerin kurulup kaldırılması kanunla olur.",
			"Vali Cumhurbaşkanının temsilcisi ve idari yürütme vasıtasıdır; yetki genişliğine sahiptir (genel emir çıkarabilir!).",
			"Kaymakam yalnızca Cumhurbaşkanının idari yürütme vasıtasıdır; yetki genişliği yoktur ve genel emir çıkaramaz."
		],
		detailedPoints: [
			"Vali ildeki adli ve askeri teşkilat dışındaki tüm merkezi idare kuruluşlarının hiyerarşik amiridir.",
			"Vali olağanüstü durumlarda ve kolluğun yetmediği hallerde en yakın askeri birlik komutanından yardım isteyebilir.",
			"Kaymakamlar ildeki tüm yazışmaları Vali aracılığıyla veya koordinasyonunda yürütür; ilçede adli ve askeri makamlar hariç tüm memurların amiridir.",
			"İlçe idare kurulu Kaymakam başkanlığında toplanır; İl idare kurulu Vali başkanlığında toplanır.",
			"Mahalle veya köyün bir ilçeden diğerine bağlanması İçişleri Bakanlığı kararıyla; sınır uyuşmazlıkları ilgili bakanlıkça çözülür."
		]
	},
	"pdf-2575": {
		summary: "Yüksek İdare Mahkemesi, danışma ve inceleme mercii olan Danıştayın kuruluşunu, organlarını, üye seçimini, daire ve kurullarının görevlerini, disiplin-ceza kovuşturmasını ve çalışma esaslarını düzenler.",
		criticalPoints: [
			"Danıştay 9 dava ve 1 idari daire olmak üzere 10 daireden oluşur (3, 4, 7 ve 9. daireler vergi; 2, 5, 6, 8 ve 10. daireler idari dava; 1. daire idari dairedir).",
			"Danıştay üyelerinin 3/4’ü HSK tarafından idari yargı hakim/savcılarından, 1/4’ü Cumhurbaşkanı tarafından yükseköğrenim + 15 yıl Devlet hizmeti olan diğer görevlilerden 12 yıl için seçilir (iki defa seçilemez).",
			"Danıştay Başkanı ve Başsavcısı seçilmek için 6 yıl, başkanvekili ve daire başkanı için 3 yıl Danıştay üyeliği şarttır; görev süreleri 4 yıldır."
		],
		detailedPoints: [
			"Danıştayın yürütmeyle ilgili işleri Cumhurbaşkanlığı aracılığıyla yürütülür; yönetimi ve temsili Danıştay Başkanına aittir.",
			"Karar organları: Daireler, Genel Kurul, İdari İşler Kurulu, İDDK, VDDK, İçtihatları Birleştirme Kurulu, Başkanlar Kurulu, Başkanlık Kurulu, Yüksek Disiplin Kurulu ve Disiplin Kurulu.",
			"İlk derece mahkemesi olarak Cumhurbaşkanı kararlarına, CBK dışındaki Cumhurbaşkanı düzenleyici işlemlerine, ülke çapında uygulanacak bakanlık/kuruluş düzenleyici işlemlerine ve belediye/il özel idaresi seçimle gelen organlarının organlık sıfatını kaybetme istemlerine bakar.",
			"Temyiz mercii olarak görevi bir hukuk kuralının uygulanmaması veya yanlış uygulanması denetimiyle sınırlıdır; kamu hizmetleri imtiyaz şartlaşma/sözleşmelerindeki düşüncesini 2 ay içinde bildirir.",
			"7532 sayılı Kanunla eklenen (I) Sayılı Kadro Cetvelinde toplam 679 kadro yer alır; çalışmaya ara verme her yıl 1 Eylül’de başlamak üzere 20 Temmuz–31 Ağustos arasındadır."
		]
	},
	"pdf-6085": {
		summary: "Sayıştayın teşkilatını, TBMM adına yaptığı düzenlilik ve performans denetimlerini ve yargısal hesap yargılamasını düzenler.",
		criticalPoints: [
			"Sayıştay Başkanı ve üyeleri TBMM tarafından seçilir; Başkanın görev süresi 5 yıldır (üyeler 65 yaşına kadar görev yapar).",
			"Sayıştay kararlarına karşı idari yargı yoluna başvurulamaz; yalnızca 15 gün içinde Temyiz Kurulunda karar düzeltme istenebilir.",
			"Sayıştay Genel Uygunluk Bildirimini kesin hesap teklifinin sunulmasından itibaren 75 gün içinde TBMM’ye verir."
		],
		detailedPoints: [
			"Denetim türleri: Düzenlilik denetimi (mali denetim ve uygunluk denetimi) ile Performans denetimi.",
			"Genel yönetim kapsamındaki tüm kamu idareleri, KİT’ler, mahalli idareler ve sosyal güvenlik kurumları denetime tabidir.",
			"Sayıştay Daireleri 1 başkan ve 6 üyeden oluşur; hesap yargılaması sonucunda tazmin veya beraat hükmü verir.",
			"Temyiz Kurulu Sayıştay Başkanı başkanlığında daire kararlarını temyizen inceler.",
			"Vergi ve mali yükümlülüklerde Danıştay ve Sayıştay kararları çatışırsa Danıştay kararları esas alınır."
		]
	},
	"pdf-233": {
		summary: "Kamu İktisadi Teşebbüslerinin (İDT ve KİT) kuruluşunu, yönetim kurullarını, sermaye yapısını ve denetimini düzenler.",
		criticalPoints: [
			"KİT’ler ikiye ayrılır: İktisadi Devlet Teşekkülleri (İDT - ticari esas) ve Kamu İktisadi Kuruluşları (KİK - tekel niteliğinde kamu hizmeti).",
			"KİT’ler Cumhurbaşkanı kararıyla kurulur; Yönetim Kurulu 1 başkan + 5 üyeden (toplam 6 kişi) oluşur.",
			"KİT’lerin dış denetimi TBMM KİT Komisyonu ve Sayıştay (veya eski YDK yapısının Sayıştaya devri) tarafından yapılır."
		],
		detailedPoints: [
			"Müesseseler: Sermayesinin tamamı bir İDT veya KİK’e ait olan, tüzel kişiliğe sahip işletme birimleridir.",
			"Bağlı ortaklıklar: Sermayesinin %50’sinden fazlası İDT veya KİK’e ait olan anonim şirketlerdir.",
			"İştirakler: Teşebbüs veya bağlı ortaklıkların %15 ile %50 arasında sermaye payına sahip olduğu şirketlerdir.",
			"KİT personeli 399 sayılı KHK çerçevesinde memur, sözleşmeli personel ve işçi statüsünde istihdam edilir.",
			"Genel müdür aynı zamanda Yönetim Kurulu Başkanıdır."
		]
	},
	"pdf-cbk-1": {
		summary: "Cumhurbaşkanlığı merkez teşkilatını, Ofisleri, Politika Kurullarını ve 17 Bakanlığın teşkilat, görev ve yetkilerini düzenleyen temel CBK’dır.",
		criticalPoints: [
			"Cumhurbaşkanlığı Politika Kurulları 9 (güncel düzenlemelerle 10) kuruldan oluşur ve danışma/politika geliştirme işlevi görür.",
			"Cumhurbaşkanlığı Ofisleri (Dijital Dönüşüm, Finans, İnsan Kaynakları, Yatırım) kamu tüzel kişiliğine ve özel bütçeye sahiptir.",
			"1 sayılı CBK tüm bakanlıkların merkez, taşra ve yurt dışı teşkilatlarını tek metinde toplar."
		],
		detailedPoints: [
			"Bakanlıkların kurulması, kaldırılması, görev ve yetkileri Anayasa m.106 gereği Cumhurbaşkanlığı Kararnamesiyle düzenlenir.",
			"Bakan yardımcıları bakana karşı sorumludur; bakanlıklardaki müsteşarlık makamı 2018’de kaldırılmıştır.",
			"İdari İşler Başkanlığı Cumhurbaşkanlığı merkez teşkilatının en üst idari birimidir (en yüksek devlet memuru statüsündedir).",
			"Her bakanlıkta Teftiş Kurulu, Strateji Geliştirme Başkanlığı, Hukuk Hizmetleri Genel Müdürlüğü gibi zorunlu ana hizmet/danışma birimleri yer alır.",
			"Bağlı, ilgili ve ilişkili kuruluşların bağlılık durumu Cumhurbaşkanı onayı ile belirlenebilir."
		]
	},
	"pdf-cbk-2": {
		summary: "Kamu kurum ve kuruluşlarında kadro ve pozisyonların ihdası, iptali, kullanımı ve tenkisine ilişkin esasları belirler.",
		criticalPoints: [
			"Memur kadroları ve sözleşmeli personel pozisyonları Cumhurbaşkanlığı Kararnamesiyle (2 sayılı CBK cetvelleri) ihdas ve iptal edilir.",
			"Açıktan ve naklen atama izinleri her yıl merkezi yönetim bütçe kanunu ve Strateji ve Bütçe Başkanlığı koordinasyonuyla verilir.",
			"Boş kadrolarda sınıf, unvan ve derece değişikliği Cumhurbaşkanlığı onayıyla yapılır."
		],
		detailedPoints: [
			"Kapsama genel bütçeli idareler, özel bütçeli idareler, döner sermayeler ve kefalet sandıkları dahildir (TBMM, AYM, Sayıştay vb. istisnalar hariç).",
			"Dolu kadrolarda yalnızca derece değişikliği belirli sınırlarda yapılabilir.",
			"Yıllık atama izin sayıları ve dağılımı kamu idarelerinin bütçe disiplinini korumak için merkezi olarak planlanır.",
			"Kadro cetvellerinde I sayılı cetvel memurları, II sayılı cetvel öğretim elemanlarını, III sayılı cetvel hakim-savcıları gösterir.",
			"Sözleşmeli personel pozisyonları da aynı sıkı merkezi denetime tabidir."
		]
	},
	"pdf-cbk-3": {
		summary: "Üst kademe kamu yöneticilerinin atanma şekillerini, görev sürelerini ve niteliklerini I ve II sayılı cetveller halinde düzenler.",
		criticalPoints: [
			"I sayılı cetveldekiler (Valiler, Büyükelçiler, Bakan Yardımcıları, Genel Müdürler, Başkanlar) doğrudan Cumhurbaşkanı kararıyla atanır.",
			"II sayılı cetveldekiler (İl Müdürleri, Daire Başkanları vb.) Cumhurbaşkanı onayı ile atanır.",
			"Üst kademe kamu yöneticilerinin görev süresi Cumhurbaşkanının görev süresiyle sınırlıdır (süre bitince görevleri sona erer!)."
		],
		detailedPoints: [
			"I sayılı cetveldeki görevlere atanabilmek için yükseköğrenim ve en az 5 yıl kamuda veya özel sektörde çalışma şartı aranır (vali ve büyükelçilik için özel istisnalar saklıdır).",
			"Görev süresi dolan veya görevden alınan üst kademe yöneticileri kadrolarıyla ilişkisi kesilerek önceki memuriyet veya müşavirlik/uzmanlık haklarından yararlanır.",
			"Kamu dışı (özel sektörden) atananların görevi sona erince kamuda kalıcı kadro hakları kural olarak yoktur (belirli güvenceler dışında).",
			"Mülki idare amirliği hizmetleri sınıfından vali atamalarında mesleki kıdem esasları korunur.",
			"Atama kararları Resmi Gazete’de yayımlanır."
		]
	},
	"pdf-cbk-4": {
		summary: "Bakanlıklara bağlı, ilgili ve ilişkili 50’ye yakın kurum ve kuruluşun (AFAD, Göç İdaresi, TÜİK, SGK, İŞKUR, TİKA vb.) teşkilatını düzenler.",
		criticalPoints: [
			"İçişleri Bakanlığına bağlı/ilgili kurumlar arasında AFAD, Göç İdaresi Başkanlığı, Jandarma, Sahil Güvenlik yer alır.",
			"4 sayılı CBK, mülki idare amirlerinin taşra koordinasyonunu yaptığı kurumların merkez teşkilatını tek çatı altında toplar.",
			"Kurumların tüzel kişilik ve bütçe türleri her bölümde ayrı ayrı belirtilmiştir."
		],
		detailedPoints: [
			"AFAD (Afet ve Acil Durum Yönetimi Başkanlığı): İllerde valiye bağlı İl AFAD Müdürlükleri aracılığıyla görev yapar.",
			"Göç İdaresi Başkanlığı: Yabancılar ve Uluslararası Koruma kapsamında il göç idaresi müdürlükleriyle çalışır.",
			"TÜİK, Gelir İdaresi Başkanlığı, SGK, İŞKUR, Orman Genel Müdürlüğü, Karayolları Genel Müdürlüğü gibi kilit kurumlar 4 sayılı CBK içindedir.",
			"Her kuruluş için yönetim organları, hizmet birimleri ve personel rejimleri ayrı bölümlerde düzenlenmiştir.",
			"Bakanlıkların bağlı kuruluşları üzerinde hiyerarşi; ilgili/ilişkili kuruluşlar üzerinde ise idari vesayet yetkisi vardır."
		]
	},
	"pdf-cbk-5": {
		summary: "Devlet Denetleme Kurulunun (DDK) teşkilatını, 9 üyesinin statüsünü ve idari soruşturma yetkisini düzenler.",
		criticalPoints: [
			"DDK Başkanı ve 8 üye (toplam 9 kişi) Cumhurbaşkanı tarafından atanır.",
			"2017 sonrası TSK da DDK kapsamına alınmıştır; yalnızca yargı organları inceleme ve denetleme dışındadır.",
			"DDK, denetim sırasında görevden uzaklaştırma tedbiri önerebilir ve idari soruşturma yapabilir."
		],
		detailedPoints: [
			"Kurul Cumhurbaşkanının isteği üzerine inceleme, araştırma, denetleme ve idari soruşturma yapar.",
			"Denetlenen kurumlar DDK’nın istediği her türlü bilgi ve belgeyi gizli dahi olsa vermek zorundadır.",
			"DDK raporları Cumhurbaşkanına sunulur ve Cumhurbaşkanının onayıyla ilgili mercilere gönderilir.",
			"Kurul üyeleri yükseköğrenim görmüş ve kamuda en az 12 yıl hizmet yapmış kişiler arasından seçilir.",
			"Kamu kurumu niteliğindeki meslek kuruluşları ile kamuya yararlı dernek ve vakıflar da denetim kapsamındadır."
		]
	},
	"pdf-cbk-6": {
		summary: "Milli Güvenlik Kurulu Genel Sekreterliğinin teşkilat, görev ve çalışma esaslarını belirler.",
		criticalPoints: [
			"MGK Genel Sekreterliği Cumhurbaşkanına bağlıdır ve Başkentte görev yapar.",
			"MGK Genel Sekreteri toplantılara katılır ancak Kurul oylamalarına katılamaz (oy hakkı yoktur).",
			"Genel Sekreter Cumhurbaşkanı tarafından atanır (asker veya sivil olabilir)."
		],
		detailedPoints: [
			"MGK’nın gündemini Cumhurbaşkanı, Cumhurbaşkanı yardımcıları ve Genelkurmay Başkanının önerilerini dikkate alarak hazırlar.",
			"Kurulun aldığı tavsiye kararlarının Cumhurbaşkanınca değerlendirilmesini ve ilgili bakanlıklara iletilmesini takip eder.",
			"Toplantı tutanakları ve devletin milli güvenlik siyasetine ilişkin belgeler gizli tutulur.",
			"MGK kural olarak 2 ayda bir Cumhurbaşkanı başkanlığında toplanır.",
			"Sekreterya hizmetleri sivil uzman ve idari personel eliyle yürütülür."
		]
	},
	"pdf-cbk-7": {
		summary: "Savunma Sanayii Başkanlığının (SSB) teşkilatını, Savunma Sanayii İcra Komitesini ve yerli savunma projelerini düzenler.",
		criticalPoints: [
			"Cumhurbaşkanlığına bağlı, kamu tüzel kişiliğine ve özel bütçeye sahip bir kuruluştur.",
			"Savunma Sanayii İcra Komitesi Cumhurbaşkanı başkanlığında toplanır.",
			"Savunma Sanayii Destekleme Fonu Başkanlık bünyesinde yönetilir."
		],
		detailedPoints: [
			"TSK ve güvenlik birimlerinin modernizasyonu için savunma sanayii yatırımlarını planlar ve tedarik süreçlerini yürütür.",
			"Başkan ve başkan yardımcıları 3 sayılı CBK hükümleri uyarınca Cumhurbaşkanınca atanır.",
			"Yerli ve milli teknoloji geliştirme projelerinde Ar-Ge teşvikleri sağlar.",
			"2018 öncesi Milli Savunma Bakanlığına bağlı Müsteşarlık iken doğrudan Cumhurbaşkanlığına bağlanmıştır.",
			"Komite kararları doğrultusunda uluslararası savunma işbirliği anlaşmalarını uygular."
		]
	},
	"pdf-cbk-8": {
		summary: "Yüksek Askeri Şura’nın (YAŞ) kuruluşunu, sivil-asker üyelerini ve terfi/emeklilik karar usullerini düzenler.",
		criticalPoints: [
			"YAŞ, Cumhurbaşkanı yardımcıları, Adalet, Dışişleri, İçişleri, Hazine ve Maliye, Milli Eğitim, Milli Savunma Bakanları ile Genelkurmay Başkanı ve Kuvvet Komutanlarından oluşur.",
			"Şura toplantılarına Cumhurbaşkanı başkanlık eder (katılamadığında görevlendirdiği Cumhurbaşkanı yardımcısı).",
			"YAŞ’ın sekreterya hizmetlerini Milli Savunma Bakanlığı yürütür."
		],
		detailedPoints: [
			"2018 düzenlemesiyle Şura’daki sivil bakan sayısı artırılarak demokratik sivil denetim güçlendirilmiştir.",
			"Şura yılda en az 1 kez toplanır; general ve amirallerin terfi, görev süresi uzatma ve emeklilik işlemlerini karara bağlar.",
			"Şura kararları Cumhurbaşkanının onayıyla kesinleşir.",
			"Terfi ve kadrosuzluk nedeniyle emekliye ayırma dışındaki ilişik kesme kararlarına karşı yargı yolu açıktır (Anayasa m.125).",
			"Olağanüstü durumlarda Cumhurbaşkanı Şura’yı olağanüstü toplantıya çağırabilir."
		]
	},
	"pdf-cbk-9": {
		summary: "Milletlerarası antlaşmaların onaylanması, yürürlüğe konulması, yayımlanması ve sona erdirilmesi usulünü düzenler.",
		criticalPoints: [
			"Antlaşmalar Cumhurbaşkanı kararıyla onaylanır ve Resmi Gazete’de yayımlanır.",
			"Türk kanunlarına değişiklik getiren antlaşmalar için öncelikle TBMM’nin \"uygun bulma kanunu\" çıkarması şarttır.",
			"Ekonomik, ticari veya teknik nitelikli 1 yılı aşmayan ve Devlet maliyesine yük getirmeyen antlaşmalar TBMM onayı olmadan yayımlanarak yürürlüğe girebilir (2 ay içinde TBMM bilgisine sunulur)."
		],
		detailedPoints: [
			"Görüşme ve imza yetkisi Cumhurbaşkanı kararıyla Dışişleri Bakanlığı veya ilgili heyetlere verilir.",
			"Onay belgelerinin teati veya tevdi işlemleri Dışişleri Bakanlığınca yürütülür.",
			"Antlaşmaların uygulanmasının durdurulması veya sona erdirilmesi yetkisi de Cumhurbaşkanı kararına bağlıdır.",
			"Usulüne göre yürürlüğe giren antlaşmalar hakkında AYM’ye iptal davası açılamaz (Anayasa m.90).",
			"Temel hak ve özgürlüklere ilişkin antlaşmalar kanunlarla çatışırsa antlaşma esas alınır."
		]
	},
	"pdf-cbk-10": {
		summary: "Resmi Gazete’nin yayımlanma usulünü, elektronik yayım esaslarını ve kanun/CBK’ların yürürlüğe giriş tarihlerini düzenler.",
		criticalPoints: [
			"Resmi Gazete Cumhurbaşkanlığı (Hukuk ve Mevzuat Genel Müdürlüğü) tarafından elektronik ortamda yayımlanır.",
			"Kanunlar ve Cumhurbaşkanlığı Kararnameleri metinde ayrı bir tarih yoksa yayımlandıkları gün yürürlüğe girer.",
			"İdari yargıda dava açma süreleri ilanı gereken düzenleyici işlemler için Resmi Gazete yayımını izleyen günden başlar."
		],
		detailedPoints: [
			"Mevzuat Bilgi Sistemi üzerinden güncel kanun, CBK, yönetmelik ve tebliğler ücretsiz erişime sunulur.",
			"Aynı gün içinde birden fazla mükerrer Resmi Gazete sayısı yayımlanabilir.",
			"Yargı ilanları, ihale ve personel duyuruları ile yüksek mahkeme kararları Resmi Gazete’de yer alır.",
			"Eski 1928 tarihli kanundaki \"yayımından 45 gün sonra yürürlüğe girme\" kuralı 2018’de \"yayımlandığı gün\" olarak değiştirilmiştir.",
			"Özel kişilerin ve kurumların basılı arşiv talepleri sınırlı sayıda karşılanır."
		]
	},
	"pdf-cbk-11": {
		summary: "Devlet Arşivleri Başkanlığının teşkilatını, kamu belgelerinin saklanması, tasfiyesi ve araştırmaya açılmasını düzenler.",
		criticalPoints: [
			"Cumhurbaşkanlığına bağlı, genel bütçeli bir kuruluş olup Osmanlı ve Cumhuriyet arşivlerini yönetir.",
			"Kamu kurumları işlem gördükten sonra tarihi/hukuki değeri olan belgeleri belirli sürelerde Devlet Arşivlerine devreder.",
			"Başkanlık elektronik belge yönetim sistemleri (EBYS) standartlarını koordine eder."
		],
		detailedPoints: [
			"Milli ve milletlerarası tarihi, hukuki, idari ve bilimsel değere sahip arşiv malzemelerinin tespiti ve korunması temel görevidir.",
			"Gizlilik dereceli belgelerin araştırmacılara açılma süreleri ve esasları belirlenmiştir.",
			"Arşiv malzemelerinin yurt dışına çıkarılması yasaktır (özel sergi/kopya izinleri hariç).",
			"Taşrada valilik ve belediyelerin kurum arşivleri Başkanlık rehberliğinde çalışır.",
			"Yurt dışındaki Osmanlı/Türk tarihiyle ilgili arşiv belgelerinin kopyalarının temini de görev alanındadır."
		]
	},
	"pdf-cbk-12": {
		summary: "Milli Saraylar İdaresi Başkanlığının teşkilatını ve TBMM’den devralınan saray, köşk, kasır ve müzelerin yönetimini düzenler.",
		criticalPoints: [
			"2018 düzenlemesiyle TBMM’ye bağlı olan Milli Saraylar, Cumhurbaşkanlığına bağlı bir Başkanlık haline getirilmiştir.",
			"Dolmabahçe, Beylerbeyi, Topkapı Sarayı gibi tarihi saray, köşk ve kasırların korunması ve müzecilik işlerini yürütür.",
			"Genel bütçe kapsamındadır ve döner sermaye işletmesine sahiptir."
		],
		detailedPoints: [
			"Topkapı Sarayı da 2019’da Kültür ve Turizm Bakanlığından Milli Saraylar İdaresi Başkanlığına devredilmiştir.",
			"Tarihi yapıların restorasyonu, konservasyonu ve bilimsel envanterinin çıkarılması görevleri arasındadır.",
			"Başkanlık ayrıca Milli Saraylar Bilim ve Değerlendirme Kurulu aracılığıyla akademik danışmanlık alır.",
			"Devlet protokolüne açık tören ve ağırlamalara mekan tahsisi sağlayabilir.",
			"Gelirleri genel bütçe ve döner sermaye mevzuatına göre yönetilir."
		]
	},
	"pdf-cbk-13": {
		summary: "Strateji ve Bütçe Başkanlığının (SBB) teşkilatını, merkezi yönetim bütçesi ve kalkınma planlarının hazırlanmasındaki rolünü düzenler.",
		criticalPoints: [
			"Eski Kalkınma Bakanlığı ve Maliye Bakanlığı Bütçe ve Mali Kontrol Genel Müdürlüğünün görevlerini Cumhurbaşkanlığı çatısında birleştirir.",
			"Orta Vadeli Program (OVP), Kalkınma Planları ve Yıllık Programları hazırlar.",
			"Merkezi yönetim bütçe kanun teklifini ve kamu yatırım programını hazırlar."
		],
		detailedPoints: [
			"Cumhurbaşkanlığına bağlı ve özel/genel bütçeli temel planlama-bütçeleme organıdır.",
			"Kamu personel kadro ve istihdam planlamasında yetkili birimlerle koordinasyon kurar.",
			"Bölgesel kalkınma ajansları ve kalkınma idareleriyle (GAP, DAP, KOP, DOKAP) ilgili makro politikaları izler.",
			"Kamu idarelerinin performans programlarını ve bütçe ödenek tavanlarını koordine eder.",
			"Stratejik planlama rehberlerini yayımlar."
		]
	},
	"pdf-cbk-14": {
		summary: "İletişim Başkanlığının teşkilatını, devlet enformasyonu, basın kartları ve CİMER sisteminin yönetimini düzenler.",
		criticalPoints: [
			"Cumhurbaşkanlığına bağlı olup eski Basın-Yayın ve Enformasyon Genel Müdürlüğünün yerini almıştır.",
			"Cumhurbaşkanlığı İletişim Merkezi (CİMER) bu Başkanlık tarafından işletilir.",
			"Basın kartı düzenleme ve basın akreditasyon yetkileri İletişim Başkanlığına aittir."
		],
		detailedPoints: [
			"Türkiye markasını güçlendirmeye yönelik kamu diplomasisi ve stratejik iletişim faaliyetlerini yürütür.",
			"Dezenformasyonla mücadele ve kriz iletişimi koordinasyonunu sağlar.",
			"Yurt içi ve yurt dışı basın mensuplarının akreditasyon ve çalışma kolaylıklarını düzenler.",
			"Taşrada bölge müdürlükleri aracılığıyla görev yapar.",
			"CİMER başvuruları 4982 ve 3071 sayılı Kanunlardaki süreler çerçevesinde ilgili valilik/kaymakamlık ve bakanlıklara yönlendirilir."
		]
	},
	"pdf-cbk-23": {
		summary: "Türkiye Uzay Ajansının (TUA) kuruluşunu, Milli Uzay Programının hazırlanmasını ve uzay teknolojileri koordinasyonunu düzenler.",
		criticalPoints: [
			"Sanayi ve Teknoloji Bakanlığı ile ilişkili, kamu tüzel kişiliğine ve özel bütçeye sahip bir kuruluştur.",
			"Milli Uzay Programını hazırlamak ve yürütmek temel görevidir.",
			"Başkan ve Yönetim Kurulu Cumhurbaşkanınca atanır."
		],
		detailedPoints: [
			"Uzay ve havacılık teknolojilerinde yerli sanayinin ve akademik araştırmaların desteklenmesini koordine eder.",
			"Uluslararası uzay ajansları ve organizasyonlarıyla işbirliği anlaşmaları yürütür.",
			"Uzaya fırlatılan araç ve nesnelerin ulusal sicilini tutar.",
			"Uydu haberleşmesi ve gözlem sistemlerinde stratejik hedefler belirler.",
			"Ülke genelinde uzay farkındalığı ve insan kaynağı yetiştirilmesine yönelik projeler yürütür."
		]
	},
	"pdf-cbk-38": {
		summary: "Kapadokya Alanının doğal, tarihi ve kültürel değerlerinin korunması için kurulan Kapadokya Alan Başkanlığının görevlerini düzenler.",
		criticalPoints: [
			"7174 sayılı Kanun ve 38 sayılı CBK ile Kültür ve Turizm Bakanlığına bağlı, kamu tüzel kişiliğine ve özel bütçeye sahip alan yönetimi modelidir.",
			"Kapadokya Alan Komisyonu bölgedeki imar, koruma ve yapılaşma izinlerini tek elde toplar.",
			"İzinsiz yapılaşma ve doğal dokuya zarar veren uygulamalara idari yaptırım ve yıkım kararı alabilir."
		],
		detailedPoints: [
			"Alan sınırları Nevşehir ili ve çevresindeki Kapadokya bölgesini kapsar.",
			"Belediyeler ve il özel idarelerinin alan sınırları içindeki bazı imar/ruhsat yetkileri Alan Başkanlığı koordinasyonuna geçmiştir.",
			"Alan Planları ve koruma amaçlı imar planlarını hazırlar.",
			"Sıcak hava balonculuğu ve turizm faaliyetlerinin alan bütünlüğüne uygun şekilde düzenlenmesine katkı sağlar.",
			"7174 sayılı Kanun ile birlikte okunması gereken özel bir idari teşkilat örneğidir."
		]
	},
	"pdf-cbk-47": {
		summary: "Sigortacılık ve Özel Emeklilik Düzenleme ve Denetleme Kurumunun (SEDDK) kuruluşunu, görevlerini ve denetim yetkilerini düzenler.",
		criticalPoints: [
			"Hazine ve Maliye Bakanlığı ile ilişkili, idari ve mali özerkliğe sahip bir Düzenleyici ve Denetleyici Kurumdur (5018 III sayılı cetvel).",
			"Kurum 5 üyeli Sigortacılık ve Özel Emeklilik Düzenleme ve Denetleme Kurulu tarafından yönetilir.",
			"Sigorta şirketlerinin ruhsat, tarife, rezerv ve bireysel emeklilik (BES) faaliyetlerini denetler."
		],
		detailedPoints: [
			"Kurul Başkanı ve üyeleri Cumhurbaşkanı tarafından atanır.",
			"2019 yılında Hazine Müsteşarlığı/Bakanlık bünyesindeki sigortacılık düzenleme-denetleme yetkilerinin özerk bir kuruma aktarılmasıyla kurulmuştur.",
			"Sigorta şirketlerinin mali bünyelerinin bozulması halinde idari tedbirler ve idari para cezaları uygular.",
			"Doğal Afet Sigortaları Kurumu (DASK) ve TARSİM ile ilgili düzenleyici çerçeveyi koordine eder.",
			"Yönetmelik ve genelge çıkarma yetkisine sahiptir."
		]
	},
	"pdf-cbk-49": {
		summary: "Ulusal Coğrafi Bilgi Sisteminin kurulması, yönetilmesi ve kamu kurumları arasında coğrafi veri paylaşım esaslarını düzenler.",
		criticalPoints: [
			"Çevre, Şehircilik ve İklim Değişikliği Bakanlığı (Coğrafi Bilgi Sistemleri Genel Müdürlüğü) koordinasyonunda yürütülür.",
			"Ulusal Coğrafi Bilgi Platformu üzerinden kamu kurumları ve belediyeler standart coğrafi veri paylaşır.",
			"Coğrafi Bilgi Sistemleri Kurulu strateji ve veri standartlarını belirler."
		],
		detailedPoints: [
			"Afet yönetimi, imar planlaması, tarım, ulaştırma ve mülki idare sınır verilerinin tek standartta tutulmasını amaçlar.",
			"Veri paylaşımında mükerrer yatırımları önleyerek kamu kaynaklarından tasarruf sağlar.",
			"Özel sektörün belirli coğrafi verileri toplama ve üretmesi lisans/izin esaslarına bağlanmıştır.",
			"Taşrada belediyeler ve il özel idareleri/YİKOB’lar adres ve parsel verilerini sisteme entegre eder.",
			"Mekansal adres kayıt sistemi (MAKS) ile doğrudan bağlantılıdır."
		]
	},
	"pdf-cbk-62": {
		summary: "Türkiye Cumhuriyet Merkez Bankası (TCMB) Banka Meclisi üyeliği ve para politikası kurumsal yapısına ilişkin uyum düzenlemelerini içerir.",
		criticalPoints: [
			"TCMB Banka Meclisi Başkan (Guvernör) ve 6 üyeden (toplam 7 kişi) oluşur.",
			"1211 sayılı TCMB Kanununda yer alan Banka Meclisi üyelik seçimi/atama ve görev sürelerine ilişkin CBK düzeyindeki düzenlemeyi kapsar.",
			"TCMB Başkan ve Başkan Yardımcıları ile Banka Meclisi üyelerinin atama prosedürü 3 sayılı CBK ile de bağlantılıdır."
		],
		detailedPoints: [
			"Banka Meclisi TCMB’nin en üst karar ve yönetim organlarından biridir (Para Politikası Kurulu ise faiz/para politikası kararlarını alır).",
			"Fiyat istikrarı temel amacı doğrultusunda banknot ihracı ve rezerv yönetimi esaslarını gözetir.",
			"Üyelerin ekonomi, finans, bankacılık veya hukuk alanlarında yükseköğrenim ve deneyim sahibi olması şarttır.",
			"TCMB anonim şirket statüsünde olup özerk para politikası yürütür.",
			"62 sayılı CBK ile 1211 sayılı Kanun arasındaki geçiş ve üyelik düzenlemeleri netleştirilmiştir."
		]
	},
	"pdf-cbk-68": {
		summary: "Sanayileşme İcra Komitesinin kuruluşunu, üyelerini ve yerli sanayi/teknoloji hamlelerini koordine etme görevlerini düzenler.",
		criticalPoints: [
			"Cumhurbaşkanı başkanlığında toplanan, stratejik sanayi yatırımlarını ve yerli üretimi hızlandırmak amacıyla kurulmuş üst düzey icra komitesidir.",
			"Komite üyeleri ilgili bakanlardan (Sanayi ve Teknoloji, Hazine ve Maliye, Milli Savunma, Ticaret, Enerji vb.) oluşur.",
			"Teknoloji Odaklı Sanayi Hamlesi ve kamu alımları yoluyla yerlileştirme politikalarını yönlendirir."
		],
		detailedPoints: [
			"Sekreterya hizmetlerini Sanayi ve Teknoloji Bakanlığı yürütür.",
			"Kritik sektörlerde ithal bağımlılığını azaltacak büyük ölçekli yatırım desteklerini ve teşvik önceliklerini belirler.",
			"Kamu kurumlarının alımlarında yerli üreticilerin desteklenmesine yönelik kararlar alır.",
			"İlgili kamu kurumları ve sektör temsilcileri komite toplantılarına davet edilebilir.",
			"Alınan kararların uygulanması ilgili bakanlıklarca takip edilir."
		]
	},
	"pdf-2803": {
		summary: "Jandarma Genel Komutanlığının İçişleri Bakanlığına bağlı görev, teşkilat, yetki ve personel rejimini; mülki, adli ve askeri görev sınırlarıyla düzenleyen temel kolluk kanunudur.",
		criticalPoints: [
			"Jandarma Genel Komutanlığı İçişleri Bakanlığına bağlıdır; kuruluş/konuş İçişleri Bakanlığınca düzenlenir (seferberlik ve savaşta Kuvvet Komutanlığı emrine girecek birliklerde Genelkurmay görüşü alınır).",
			"Sınır komisyonları ilde vali veya vali yardımcısı, ilçede kaymakam başkanlığında toplanır; karar değişiklikten en geç 3 ay içinde alınır ve İçişleri Bakanı onayıyla kesinleşir.",
			"7578 sayılı Kanun (2026) ve 7533/7599 güncellemeleri: Analık izni doğum sonrası 16 hafta olmak üzere toplam 24 hafta (8+16); istihbari dinleme talepleri Ankara ağır ceza mahkemesi üyesince karara bağlanır."
		],
		detailedPoints: [
			"Jandarmanın görevleri mülki, adli ve askeri görevler olarak üçe ayrılır; mülki görevlerde valinin emri ve kaymakamın gözetimi altındadır.",
			"7517 sayılı Kanunla eklenen m.15/A: Hizmet binaları ve eklentilerinde erbaş/erlerin üst ve eşyasında önleme araması sulh ceza hâkimi kararı veya gecikmesinde sakınca varsa 24 saat içinde onaya sunulmak üzere birlik komutanı/kurum amiri yazılı emriyle yapılır.",
			"JSGA Fakülte/MYO girişinde 7533 ve 7599 sayılı Kanunlarla yaş, puan (%50 başvuru + %25 fiziki + %25 mülakat) ve MYO’dan fakülteye dikey geçiş kuralları güncellenmiştir.",
			"Ek m.5 istihbari dinleme kararları azami 3 ay için verilir (3’er aydan en fazla 3 uzatma, terörde müteaddit); kayıtlar en geç 10 gün içinde imha edilir ve denetim raporları TBMM Güvenlik ve İstihbarat Komisyonuna sunulur.",
			"Ek m.9 (7533/2024) nakdi ödül katsayıları ile Üstün Cesaret ve Feragat, Şeref ve Üstün Hizmet madalyalarını düzenler; 15 yıl mecburi hizmet yükümlülüğü uygulanır."
		]
	},
	"pdf-2559": {
		summary: "Polis Vazife ve Salâhiyet Kanunu (PVSK), genel güvenliğin sağlanması kapsamında önleyici ve adli kolluk yetkilerini, durdurma-kimlik sorma, önleme araması, zor-silah kullanma ve mülki amir denetimlerini düzenler.",
		criticalPoints: [
			"Durdurma ve kimlik sormada (m.4/A) makul sebep şarttır; araçların görünmeyen bölümlerinin aranmasında (el ile dıştan kontrol hariç) kolluk amiri kararı 24 saat içinde görevli hâkimin onayına sunulur.",
			"Umuma açık istirahat ve eğlence yerleri ruhsatı kolluk görüşü (7 gün) üzerine 1 ay içinde belediye/il özel idaresince verilir; m.8 uyarınca mülki amir en fazla 30 gün geçici men kararı verebilir.",
			"7590 sayılı Kanun (24/7/2026) ile Ek m.7’de telekomünikasyon iletişimi/internet veri trafiği denetimlerinin yürütüldüğü tek merkez Bilgi Teknolojileri ve İletişim Kurumu yerine Siber Güvenlik Başkanlığı bünyesine alınmıştır."
		],
		detailedPoints: [
			"Polisin hukuka aykırı emirde yazılı ısrar usulü geçerlidir; ancak konusu suç teşkil eden emir hiçbir suretle yerine getirilemez ve m.2’deki 13 istisnai halde yetkili amirin sözlü emri derhal yerine getirilir.",
			"m.5 parmak izi ve fotoğraf kayıtları (gönüllüden fotoğraf alınmaz) kişinin ölümünden itibaren 10 yıl ve her halde kayıttan itibaren 80 yıl geçtikten sonra sistemden silinir.",
			"m.6 idari para cezaları belediye/il daimi encümenince verilir; tebliğden itibaren 7 gün içinde idare mahkemesine itiraz edilebilir ve verilen karar kesindir.",
			"m.13/A kayıp çocuk araştırmasında banka hesap hareketleri, iletişim ve sinyal bilgileri sulh ceza hâkimi veya gecikmesinde sakınca varsa mülki idare amiri kararıyla (24 saat içinde mahkeme onayı) en çok 1+1 ay süreyle incelenebilir.",
			"m.16 zor kullanma bedenî kuvvet, maddî güç (basınçlı/boyalı su dahil) ve kanuni şartlarda silah kullanma kademelerinden oluşur; Ek m.6 adli görevleri ve teşhis kurallarını ayrıntılı biçimde düzenler."
		]
	},
	"pdf-642": {
		summary: "642 sayılı KHK, Sanayi ve Teknoloji Bakanlığına bağlı ve tüzel kişiliği haiz DAP (Erzurum), DOKAP (Giresun) ve KOP (Konya) Bölge Kalkınma İdaresi Başkanlıklarının teşkilat, personel ve planlama esaslarını düzenler.",
		criticalPoints: [
			"Üç Başkanlık vardır: DAP (Erzurum merkezli, 14 il), DOKAP (Giresun merkezli, 8 il) ve KOP (Konya merkezli, 4 il); tamamı Sanayi ve Teknoloji Bakanlığına bağlı ve tüzel kişiliği haizdir.",
			"İdarelerin 5 yıllık kuruluş sürelerini, 3 defayla sınırlı olmak üzere 5’er yıl süreyle uzatmaya ve merkez/kapsam illerini değiştirmeye Cumhurbaşkanı yetkilidir (7319/2021).",
			"Her İdarede 1 Başkan, 2 Başkan Yardımcısı, en fazla 6 koordinatörlük ve toplam en fazla 100 personel bulunabilir."
		],
		detailedPoints: [
			"Başkanlıklar Düzey-2 bölge planlarını esas alarak eylem planlarını hazırlar ve Bölgesel Gelişme Yüksek Kurulu onayına sunulmak üzere Sanayi ve Teknoloji Bakanlığına gönderir.",
			"Başkan ve başkan yardımcıları 657 sayılı Kanunun 59. maddesindeki istisnai memuriyet esaslarına göre atanır.",
			"İdareler yerli ve yabancı uzmanları 5510 sayılı Kanun m.4/a kapsamında sözleşmeli olarak çalıştırabilir; net ücret tavanı 1. dereceli bakanlık/ilgili uzman net ödemesini aşamaz.",
			"Millî savunma ve güvenlik hariç tüm kamu kurum ve kuruluşlarından, belediyelerden, üniversitelerden ve özel kesimden doğrudan bilgi isteme yetkisine sahiptir; ticari sır niteliğindeki bilgiler gizli tutulur.",
			"Koordinatörlüklerden ikisi İzleme ve Değerlendirme Koordinatörlüğü ile Yönetim Hizmetleri Koordinatörlüğüdür."
		]
	},
	"pdf-5326": {
		summary: "5326 sayılı Kabahatler Kanunu; kabahatlerde kanunilik, kusur ve zamanaşımı rejimini, idari para cezası ile mülkiyetin kamuya geçirilmesi yaptırımlarını, başvuru-itiraz yollarını ve özel kabahatleri düzenleyen genel kanundur.",
		criticalPoints: [
			"İdari yaptırım kararına karşı tebliğ veya tefhimden itibaren 15 gün içinde sulh ceza hâkimliğine başvurulabilir; 15.000 TL (dahil) altındaki para cezalarına ilişkin mahkeme kararları kesindir, üstüne karşı itiraz süresi 7499/2024 değişikliğiyle 2 haftadır.",
			"İdari para cezasını kanun yoluna başvurmadan önce ödeyen kişiden 1/4 (%25) peşin ödeme indirimi yapılır; 7417/2022 sonrası peşin ödeme kanun yoluna başvurma hakkını etkilemez.",
			"7547 (2025) ve 7593 (2026) güncellemeleri: 112 Acil Çağrı Merkezini meşgul etme (1.500 TL) ve asılsız ihbar (15.000 TL) il valisince; amaç dışı bıçak/kesici alet taşıma/satış (5.000–10.000 TL) m.42/A ve m.43/C ile düzenlenmiştir."
		],
		detailedPoints: [
			"Fiili işlediği sırada 15 yaşını doldurmamış çocuk hakkında idari para cezası uygulanamaz (m.11); m.15 içtima kuralına göre bir fiil birden fazla kabahat oluşturursa en ağır idari para cezası ve diğer kanunlardaki tüm idari tedbirler uygulanır.",
			"Soruşturma zamanaşımı 100.000 TL+ için 5 yıl, 50.000–99.999 TL için 4 yıl, 50.000 TL altı için 3 yıl, nispi cezada 8 yıldır; yerine getirme zamanaşımı tutara göre 7/5/4/3 yıl ve mülkiyetin kamuya geçirilmesinde 10 yıldır.",
			"Ekonomik durum nedeniyle 1 ay içinde ödeme güçlüğü varsa talep üzerine idari para cezasının ilk taksiti peşin olmak üzere 1 yıl içinde 4 eşit taksitte ödenmesine karar verilebilir.",
			"m.43/A tüzel kişilerin sorumluluğu (7445/2023 değişikliğiyle tüm tüzel kişiler) 10.000 TL’den 50.000.000 TL’ye kadar idari para cezası öngörür (elde edilen menfaatin iki katından az olamaz).",
			"İdari yaptırım kararıyla aynı fiil bakımından idari yargının görev alanına giren bir başka işlemle birlikte karar verilmesi gerekiyorsa, kabahat başvurusu idare mahkemesinde incelenir (m.27/8)."
		]
	},
	"pdf-6306": {
		summary: "6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun; riskli yapı ve alanların tespiti, Kentsel Dönüşüm Başkanlığının yetkileri, paydaş çoğunluğu, tahliye, acele kamulaştırma ve dönüşüm gelirlerini düzenler.",
		criticalPoints: [
			"7471 sayılı Kanunla uygulayıcı merkezî otorite Kentsel Dönüşüm Başkanlığı olarak yapılandırılmıştır; riskli yapı tespitine itiraz süresi 15 gün, teknik heyet ise 4 üniversite + 3 Bakanlık/Başkanlık temsilcisi olmak üzere 7 üyeden oluşur.",
			"Uygulamalarda karar alma nisabı hisseleri oranında paydaşların salt çoğunluğudur (2/3 kuralı 7471 ile kaldırılmıştır); 30 gün içinde anlaşma sağlanamazsa acele kamulaştırma yapılabilir.",
			"7566 sayılı Kanunla (2025) dönüşüm projeleri özel hesabının süresi 31/12/2027 tarihine uzatılmış; riskli alan ilanı Cumhurbaşkanı kararı, rezerv yapı alanı belirleme ise Bakanlık yetkisinde düzenlenmiştir."
		],
		detailedPoints: [
			"Riskli yapı tespiti malikler veya kanuni temsilcilerince lisanslı kuruluşlara yaptırılır; engelleme halinde mülki idare amirinin yazılı izniyle kolluk kuvvetince kapalı kapılar açtırılarak tespit yapılır.",
			"Tahliye ve yıkım için maliklere en fazla 90 gün süre verilir; muhtarlık ilanı 15 gün sürer ve e-Devlet/internet üzerinden duyurulur.",
			"Riskli yapıda müteahhitle yapılan sözleşmeler paydaşların salt çoğunluğunun talebi üzerine Başkanlığın 30 günlük ihtarıyla feshedilebilir; müteahhit pay satış izni inşaatın tamamlanma oranının %10 altına bağlanmıştır.",
			"m.6/A kapsamında kamu düzeni veya mal/can emniyeti tehlikesi bulunan yapılarda resen dönüşüm sürecinde 2 gün ilan/itiraz ve 3 gün teknik heyet incelemesi gibi hızlandırılmış süreler uygulanır.",
			"Gelirler arasında İller Bankası kârının %50’si, TKGM döner sermayesinin %10’u, 2B gelirlerinin %90’a kadarı ve belediye bütçe/harç payları yer alır; işlemlerde vergi ve harç muafiyeti uygulanır."
		]
	},
	"pdf-5779": {
		summary: "5779 sayılı Kanun; genel bütçe vergi gelirleri (GBVG) tahsilatı toplamı üzerinden büyükşehir dışındaki belediyelere, büyükşehir ilçe belediyelerine, büyükşehir belediyelerine ve il özel idarelerine verilecek pay oranlarını ve dağıtım ölçütlerini düzenler.",
		criticalPoints: [
			"Temel GBVG pay oranları: Büyükşehir dışındaki belediyeler %1,50; büyükşehir ilçe belediyeleri %4,50; il özel idareleri %0,5; büyükşehir belediyeleri ise ÖTV I sayılı liste hariç il içi vergi tahsilatının %6’sı ile ilçe paylarının %30’udur.",
			"İl özel idaresi dağıtım ölçütleri: %50 nüfus, %10 yüzölçümü, %10 köy sayısı, %15 kırsal alan nüfusu, %15 gelişmişlik endeksi (5 eşit il grubuna %23-%21-%20-%19-%17).",
			"Belediye dağıtım ölçütleri %80 nüfus + %20 gelişmişlik endeksi; büyükşehir ilçe dağıtımı %90 nüfus + %10 yüzölçümü (ardından %30 BŞB payı); BŞB %6 payının %60’ı doğrudan, %40’ı (%70 nüfus + %30 yüzölçümü) havuzdan dağıtılır."
		],
		detailedPoints: [
			"Hazine ve Maliye Bakanlığı payları tahsilatı takip eden ayın sonuna kadar İller Bankasına; İller Bankası ise müteakip ayın en geç 10. günü mesai bitimine kadar ilgili idarelere aktarır (süre ihlalinde 5 maaş tutarı aylıktan kesme cezası uygulanır).",
			"m.6 denkleştirme ödeneği kesinleşmiş son GBVG tahsilatının binde biridir; nüfusu 10.000’e kadar olan belediyelere Mart ve Temmuz aylarında 2 eşit taksitte %65 eşit + %35 nüfus esasına göre ödenir.",
			"Strateji ve Bütçe Başkanlığı bütçesindeki belediye yardım ödeneğini kullandırma yetkisi Cumhurbaşkanına aittir.",
			"Paylar vergi hükmündedir ve haczedilemez; 1/3/2010 öncesi borç kesinti sınırı aylık %40’tır.",
			"Geçici m.3 (7521/2024): 6 Şubat 2023 depremlerinden etkilenen 11 ilde pay hesabında Ocak 2023 nüfus koruması 30/6/2027 tarihine kadar devam eder."
		]
	},
	"pdf-6698": {
		summary: "6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK); kişisel veri işlemenin 5 temel ilkesini, açık rıza ve istisnalarını, 7499/2024 değişikliğiyle yenilenen özel nitelikli veri ve yurt dışı aktarım rejimini ile Kişisel Verileri Koruma Kurumu/Kurulunun yaptırım yetkilerini düzenler.",
		criticalPoints: [
			"7499 sayılı Kanunla (2024) değiştirilen m.6 uyarınca özel nitelikli kişisel veriler yasak kuralına tabi olmakla birlikte 8 bentte sayılan şartlardan biri varsa açık rıza aranmaksızın işlenebilir.",
			"7499 ile yenilenen m.9 yurt dışı aktarım basamakları: (1) Kurulun en geç 4 yılda bir gözden geçireceği yeterlilik kararı, (2) Standart sözleşme (imzadan itibaren 5 iş günü içinde Kuruma bildirim şartı) dahil uygun güvenceler, (3) Arızi istisnai haller.",
			"m.18 idari para cezaları 7499 sonrasında Sulh Ceza yerine İdare Mahkemesinde dava edilir; standart sözleşme bildirim yükümlülüğüne aykırılık 50.000–1.000.000 TL (veri sorumlusu veya veri işleyen) yaptırımına bağlanmıştır."
		],
		detailedPoints: [
			"İlgili kişi önce veri sorumlusuna başvurur (en geç 30 gün içinde ücretsiz sonuçlandırılır); cevaptan 30 ve her halde başvurudan 60 gün içinde Kurula şikâyet edebilir (Kurul 60 günde cevap vermezse talep reddedilmiş sayılır).",
			"Kurum Ankara’da kurulmuş idari ve mali özerkliğe sahip kamu tüzel kişisidir; Kurul 5’i TBMM, 4’ü Cumhurbaşkanı tarafından 4 yıl için seçilen 9 üyeden oluşur ve toplantı yeter sayısı en az 6, karar yeter sayısı salt çoğunluktur (çekimser oy kullanılamaz).",
			"Kurul üyeleri Yargıtay Birinci Başkanlık Kurulu huzurunda ant içer; üyeler hakkında 4483 sayılı Kanun kapsamında soruşturma izni verme yetkisi Cumhurbaşkanına aittir.",
			"Veri ihlali halinde veri sorumlusu durumu en kısa sürede ilgili kişiye ve Kurula bildirir; Kurul gerekirse ihlali internet sitesinde ilan edebilir.",
			"m.28 tam istisnalar (gerçek kişinin kendi/ailevi faaliyetleri, anonim araştırma, milli savunma/güvenlik/kamu düzeni, yargı mercileri vb.) ile kısmi istisnaları (suç önleme/soruşturma, alenileştirilmiş veri, denetleme/düzenleme, ekonomik/mali çıkarlar) ayırır."
		]
	},
	"pdf-3194": {
		summary: "3194 sayılı İmar Kanunu; yerleşme yerleri ve yapılaşmaların plan, fen, sağlık ve çevre şartlarına uygun teşekkülünü sağlamak üzere mekânsal planlama kademelerini, imar programlarını, parselasyon ve DOP esaslarını, yapı ruhsatı/iskan süreçlerini, imar müeyyidelerini ve 7534/7557/7579 değişiklikleriyle getirilen güncel araçları düzenler.",
		criticalPoints: [
			"Nüfusu 10.000’i aşan yerleşmelerde imar planı zorunludur; planlar 1 ay askı/internet ilanı (ve değişiklik alanında 30 gün en az 2 tabela) sonrası itirazlar 15 günde karara bağlanarak kesinleşir, kesinleşen planlara karşı dava açma süresi her halde 5 yıldır.",
			"7534 sayılı Kanunla (2024) düzenlenen İmar Hakkı Aktarımı’nda alıcı parsel emsal inşaat alanı en fazla %30 artırılabilir; Ek m.8 Değer Artış Payı ise oluşan değer farkının %90’ı olarak alınır (peşin %10 indirim veya 4 taksit) ve büyükşehir/ilçe/Dönüşüm Özel Hesabı/genel bütçe arasında %25’er paylaştırılır.",
			"m.18 Düzenleme Ortaklık Payı (DOP) oranı en fazla %45’tir; 2 yıllık yapıya başlama ve 5 yıllık bitirme ruhsat süresi ile m.32 (1 ay ruhsata uygunluk, 2 ay yıkım kararı/6 ay yıkım yoksa Bakanlıkça %100 fazlasıyla tahsil) ve m.42 (7579/2026 ile hazır beton 500.000 TL cezası dahil) sınavların çekirdek konusudur."
		],
		detailedPoints: [
			"Yapı ruhsatı başvurusu eksiksizse 30 gün içinde verilir; eksik varsa 15 gün içinde yazılı bildirilir ve tamamlamadan sonra 15 gün içinde verilir; yapı kullanma izni (iskan) müracaatı 30 gün içinde neticelendirilmezse izin verilmiş sayılır.",
			"m.16 ifraz/tevhit onayı encümen/il idare kurulunca 30 günde sonuçlanır, 15 günde tapuya bildirilir ve tapu 1 ayda tescil eder; şüyuun izalesi için 6 ayda başvuru yapılmazsa idare hissedar gibi dava açabilir.",
			"m.27 kapsamında köy yerleşik alanı, civarı ve mezralarda konut ve entegre olmayan tarım/hayvancılık yapıları valilik onayı ve muhtarlığa bildirim şartıyla yapı ruhsatı aranmaksızın yapılabilir; 5403 sayılı Kanun köy yerleşik alanı içinde uygulanmaz.",
			"7557 sayılı Kanunla (2025) eklenen Ek m.12 uyarınca 2.500 m²’den büyük parklarda acil sağlık, sağlıklı hayat veya aile sağlığı merkezi için yer tahsisi yapılabilir (5.000 m² üstü parklarda max 250 m² taban, 2 kat, 7,50 m yükseklik).",
			"7579 sayılı Kanunla (2026) m.28, 40, 42 ve 44 güncellenerek yangın güvenliğine yönelik periyodik kontroller (eksiklik giderme süresi max 6 ay), yangın güvenlik uzmanları, şantiye şefinin günlük iş/usta kaydı ve izinsiz yapıda kullanılacak hazır beton arzına 500.000 TL idari para cezası getirilmiştir."
		]
	}
};
// src/data/lawSummaries.ts
var ALL_LAW_SUMMARIES = {
	...LAW_SUMMARIES_PART1,
	...LAW_SUMMARIES_PART2
};
function getLawSummary(pdf) {
	const existing = ALL_LAW_SUMMARIES[pdf.id];
	if (existing) return existing;
	return {
		summary: `${pdf.code} sayılı ${pdf.title} kapsamındaki temel hükümleri, görev ve yetkileri düzenler.`,
		criticalPoints: [
			`${pdf.code} sayılı mevzuatın kapsam ve amaç maddeleri sınavlarda öncelikli olarak sorulur.`,
			"İlgili kurumların kuruluş, görev, yetki ve süre hükümlerini PDF metninden kontrol edin.",
			"İdari yaptırım ve itiraz sürelerine özellikle dikkat edin."
		],
		detailedPoints: [`${pdf.code} — ${pdf.title} metnine PDF Oku butonundan tam metin olarak erişebilirsiniz.`]
	};
}
// src/utils/subjectFlashcards.ts
function questionToFlashcard(q, lawCode, lawTitle) {
	const subject = SUBJECT_MAP[q.subjectId];
	const points = q.explanation.split(/(?:;\s+|\.\s+)/).map((s) => s.trim().replace(/\.$/, "")).filter((s) => s.length > 0);
	return {
		id: `qcard-${q.id}`,
		lawCode: lawCode ?? subject.shortName,
		lawTitle: lawTitle ?? subject.name,
		articleRef: q.legalBasis ?? `${subject.shortName} · Soru ${q.numberInSubject}`,
		question: q.stem,
		answer: q.options[q.correctIndex],
		explanationPoints: points.length > 0 ? points : [q.explanation]
	};
}
function getFlashcardsForSubject(subjectId) {
	const dedicatedForSubject = getPdfsBySubject(subjectId).flatMap((pdf) => getDedicatedFlashcardsByLawCode(pdf.code));
	const subjectQuestions = ALL_QUESTIONS.filter((q) => q.subjectId === subjectId).map((q) => questionToFlashcard(q));
	const combined = [...dedicatedForSubject, ...subjectQuestions];
	const seen = /* @__PURE__ */ new Set();
	return combined.filter((card) => {
		if (seen.has(card.id)) return false;
		seen.add(card.id);
		return true;
	});
}
function getFlashcardsForLaw(pdf) {
	const dedicated = getDedicatedFlashcardsByLawCode(pdf.code);
	if (dedicated.length > 0) return dedicated;
	const normalizedCode = pdf.code.replace(/\s*CBK$/i, "").replace(/\s*KHK$/i, "").trim();
	const qCards = ALL_QUESTIONS.filter((q) => q.subjectId === pdf.subjectId).filter((q) => {
		const haystack = `${q.legalBasis ?? ""} ${q.stem} ${q.explanation}`.toLocaleLowerCase("tr-TR");
		return haystack.includes(pdf.code.toLocaleLowerCase("tr-TR")) || haystack.includes(normalizedCode.toLocaleLowerCase("tr-TR")) || pdf.title.toLocaleLowerCase("tr-TR").split(/\s+/).filter((w) => w.length >= 5).some((w) => haystack.includes(w));
	}).map((q) => questionToFlashcard(q, pdf.code, pdf.title));
	const detail = getLawSummary(pdf);
	const summaryCards = detail.criticalPoints.map((pt, idx) => ({
		id: `lawcard-${pdf.id}-${idx + 1}`,
		lawCode: pdf.code,
		lawTitle: pdf.title,
		articleRef: pdf.code === "TEORİ" ? `İktisat Alanı · Kritik Başlık ${idx + 1}` : `${pdf.code} · Kritik Madde ${idx + 1}`,
		question: pdf.code === "TEORİ" ? `${pdf.title} kapsamında sınavda öne çıkan ${idx + 1}. temel kural nedir?` : `${pdf.code} sayılı ${pdf.title} kapsamında sınavda öne çıkan ${idx + 1}. temel kural nedir?`,
		answer: pt,
		explanationPoints: detail.detailedPoints.slice(0, 3)
	}));
	return [...qCards, ...summaryCards];
}
// src/components/FlashcardsSection.tsx
var STORAGE_KEY = "mulkiye_anayasa_mastered_cards_v1";
function loadMasteredIds() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
var FlashcardsSection = ({ lockedLawCode, cards, heading, subheading }) => {
	const [lawFilter, setLawFilter] = (0, import_react.useState)(lockedLawCode ?? "ALL");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [onlyUnmastered, setOnlyUnmastered] = (0, import_react.useState)(false);
	const [shuffleSeed, setShuffleSeed] = (0, import_react.useState)(0);
	const [masteredIds, setMasteredIds] = (0, import_react.useState)(() => loadMasteredIds());
	const [currentIdx, setCurrentIdx] = (0, import_react.useState)(0);
	const [isFlipped, setIsFlipped] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setLawFilter(lockedLawCode ?? "ALL");
	}, [lockedLawCode, cards]);
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(masteredIds));
		} catch {}
	}, [masteredIds]);
	const deckSource = cards ?? ANAYASA_FLASHCARDS;
	const lawCounts = (0, import_react.useMemo)(() => {
		const counts = {};
		for (const card of deckSource) counts[card.lawCode] = (counts[card.lawCode] ?? 0) + 1;
		return counts;
	}, [deckSource]);
	const scopedBaseCards = (0, import_react.useMemo)(() => {
		if (lockedLawCode) return deckSource.filter((c) => c.lawCode === lockedLawCode);
		return deckSource;
	}, [deckSource, lockedLawCode]);
	const filteredCards = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
		const base = scopedBaseCards.filter((card) => {
			if (!lockedLawCode && lawFilter !== "ALL" && card.lawCode !== lawFilter) return false;
			if (onlyUnmastered && masteredIds.includes(card.id)) return false;
			if (!q) return true;
			return card.lawCode.toLocaleLowerCase("tr-TR").includes(q) || card.lawTitle.toLocaleLowerCase("tr-TR").includes(q) || card.articleRef.toLocaleLowerCase("tr-TR").includes(q) || card.question.toLocaleLowerCase("tr-TR").includes(q) || card.answer.toLocaleLowerCase("tr-TR").includes(q);
		});
		if (shuffleSeed === 0) return base;
		const copy = [...base];
		let seed = shuffleSeed;
		for (let i = copy.length - 1; i > 0; i--) {
			seed = (seed * 9301 + 49297) % 233280;
			const j = seed % (i + 1);
			const tmp = copy[i];
			copy[i] = copy[j];
			copy[j] = tmp;
		}
		return copy;
	}, [
		scopedBaseCards,
		lockedLawCode,
		lawFilter,
		searchQuery,
		onlyUnmastered,
		masteredIds,
		shuffleSeed
	]);
	(0, import_react.useEffect)(() => {
		setCurrentIdx(0);
		setIsFlipped(false);
	}, [
		lawFilter,
		searchQuery,
		onlyUnmastered,
		shuffleSeed,
		lockedLawCode
	]);
	const safeIdx = filteredCards.length > 0 ? Math.min(currentIdx, filteredCards.length - 1) : 0;
	const currentCard = filteredCards[safeIdx];
	const goPrev = (0, import_react.useCallback)(() => {
		if (filteredCards.length === 0) return;
		setIsFlipped(false);
		setCurrentIdx((prev) => prev > 0 ? prev - 1 : filteredCards.length - 1);
	}, [filteredCards.length]);
	const goNext = (0, import_react.useCallback)(() => {
		if (filteredCards.length === 0) return;
		setIsFlipped(false);
		setCurrentIdx((prev) => prev < filteredCards.length - 1 ? prev + 1 : 0);
	}, [filteredCards.length]);
	(0, import_react.useEffect)(() => {
		const onKeyDown = (e) => {
			const tag = e.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA") return;
			if (e.code === "Space") {
				e.preventDefault();
				setIsFlipped((f) => !f);
			} else if (e.key === "ArrowRight") {
				e.preventDefault();
				goNext();
			} else if (e.key === "ArrowLeft") {
				e.preventDefault();
				goPrev();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [goNext, goPrev]);
	const toggleMastered = (cardId, markAsMastered) => {
		setMasteredIds((prev) => {
			const exists = prev.includes(cardId);
			if (markAsMastered && !exists) return [...prev, cardId];
			if (!markAsMastered && exists) return prev.filter((id) => id !== cardId);
			return prev;
		});
	};
	const scopedMasteredCount = scopedBaseCards.filter((c) => masteredIds.includes(c.id)).length;
	const totalCount = scopedBaseCards.length;
	const lockedLawMeta = lockedLawCode ? ANAYASA_LAWS_META.find((l) => l.code === lockedLawCode) : void 0;
	const showAnayasaLawFilter = !lockedLawCode && !cards;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 space-y-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-bold text-[#0F2942] dark:text-sky-200",
							children: heading ? heading : lockedLawMeta ? `${lockedLawMeta.fullTitle} · ${totalCount} Soru-Cevap Kartı` : lockedLawCode ? `${lockedLawCode} · ${totalCount} Soru-Cevap Kartı` : `Anayasa Hukuku · 11 Kanun / ${totalCount} Soru-Cevap Kartı`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
							children: [
								subheading ?? "Ön yüzde soru · Arka yüzde doğrudan cevap ve maddesel açıklama",
								" ",
								"· Öğrenilen:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono-tabular font-semibold text-emerald-700 dark:text-emerald-400",
									children: [
										scopedMasteredCount,
										" / ",
										totalCount
									]
								})
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShuffleSeed((s) => s + 1),
								className: "inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer",
								title: "Kartları karıştır",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, {
									className: "w-3.5 h-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Karıştır" })]
							}), shuffleSeed > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShuffleSeed(0),
								className: "px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer",
								children: "Sıraya Al"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full sm:w-72",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
								className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "search",
								value: searchQuery,
								onChange: (e) => setSearchQuery(e.target.value),
								placeholder: "Madde, kanun veya kavram ara...",
								"aria-label": "Çalışma kartlarında ara",
								className: "w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setOnlyUnmastered((v) => !v),
								className: `px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${onlyUnmastered ? "bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300" : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"}`,
								children: onlyUnmastered ? `Öğrenilmemişler (${totalCount - scopedMasteredCount})` : "Sadece Öğrenilmemişler"
							}), masteredIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setMasteredIds([]),
								className: "inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-rose-700 dark:hover:text-rose-400 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
									className: "w-3 h-3",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "İlerlemeyi Sıfırla" })]
							})]
						})]
					}),
					showAnayasaLawFilter && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-1.5 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setLawFilter("ALL"),
							className: `px-2.5 py-1 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${lawFilter === "ALL" ? "bg-[#0F2942] dark:bg-sky-700 border-[#0F2942] dark:border-sky-700 text-white" : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"}`,
							children: [
								"Tümü (",
								totalCount,
								")"
							]
						}), ANAYASA_LAWS_META.map((law) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setLawFilter(law.code),
							title: law.fullTitle,
							className: `px-2.5 py-1 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${lawFilter === law.code ? "bg-[#0F2942] dark:bg-sky-700 border-[#0F2942] dark:border-sky-700 text-white" : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono-tabular mr-1",
									children: law.code
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: law.shortTitle }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono-tabular ml-1 opacity-75",
									children: [
										"(",
										lawCounts[law.code] ?? 0,
										")"
									]
								})
							]
						}, law.code))]
					})
				]
			}),
			filteredCards.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-slate-700 dark:text-slate-200",
					children: "Seçili filtreye uygun çalışma kartı bulunamadı."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						if (!lockedLawCode) setLawFilter("ALL");
						setSearchQuery("");
						setOnlyUnmastered(false);
					},
					className: "text-xs font-semibold text-[#0F2942] dark:text-sky-300 underline underline-offset-4 cursor-pointer",
					children: [
						"Tüm ",
						totalCount,
						" Kartı Göster"
					]
				})]
			}),
			currentCard && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "button",
					tabIndex: 0,
					onClick: () => setIsFlipped((f) => !f),
					onKeyDown: (e) => {
						if (e.key === "Enter") {
							e.preventDefault();
							setIsFlipped((f) => !f);
						}
					},
					"aria-label": isFlipped ? "Kartın arka yüzü gösteriliyor. Soruya dönmek için tıklayın." : "Kartın ön yüzü gösteriliyor. Cevabı görmek için tıklayın.",
					className: "flip-card-scene cursor-pointer select-none focus:outline-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `flip-card-inner ${isFlipped ? "is-flipped" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"aria-hidden": isFlipped,
							className: `flip-card-face rounded-xl p-4 sm:p-5 min-h-[220px] flex flex-col justify-between gap-3 bg-[#F0F7FF] dark:bg-slate-900 neon-card-sky neon-card-sky-interactive ${isFlipped ? "pointer-events-none" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80 dark:border-slate-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-tabular font-bold text-[#0F2942] dark:text-sky-300 shrink-0",
												children: [currentCard.lawCode, " s.K."]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-400 dark:text-slate-600",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium text-slate-700 dark:text-slate-200 min-w-0 break-words",
												children: currentCard.lawTitle
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-400 dark:text-slate-600",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-tabular text-slate-600 dark:text-slate-400 min-w-0 break-words",
												children: currentCard.articleRef
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [masteredIds.includes(currentCard.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
												className: "w-3.5 h-3.5",
												"aria-hidden": "true"
											}), "Öğrenildi"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular text-xs font-semibold text-[#0F2942] dark:text-sky-300",
											children: [
												"Kart ",
												safeIdx + 1,
												" / ",
												filteredCards.length
											]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-3 space-y-1.5 my-auto min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold uppercase tracking-wider text-sky-800 dark:text-sky-400",
										children: "ÖN YÜZ · SORU"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-lg sm:text-xl font-bold text-[#0F2942] dark:text-sky-100 leading-snug break-words",
										children: currentCard.question
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "min-w-0 break-words",
										children: "Cevabı görmek için kartın üzerine dokunun"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular hidden sm:inline shrink-0",
										children: "← Önceki · Sonraki →"
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"aria-hidden": !isFlipped,
							className: `flip-card-face flip-card-back rounded-xl p-4 sm:p-5 min-h-[220px] flex flex-col justify-between gap-3 bg-white dark:bg-slate-900 neon-card-emerald neon-card-emerald-interactive ${!isFlipped ? "pointer-events-none" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80 dark:border-slate-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-tabular font-bold text-[#0F2942] dark:text-sky-300 shrink-0",
												children: [currentCard.lawCode, " s.K."]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-400 dark:text-slate-600",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium text-slate-700 dark:text-slate-200 min-w-0 break-words",
												children: currentCard.lawTitle
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-400 dark:text-slate-600",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono-tabular text-slate-600 dark:text-slate-400 min-w-0 break-words",
												children: currentCard.articleRef
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [masteredIds.includes(currentCard.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
												className: "w-3.5 h-3.5",
												"aria-hidden": "true"
											}), "Öğrenildi"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular text-xs font-semibold text-[#0F2942] dark:text-sky-300",
											children: [
												"Kart ",
												safeIdx + 1,
												" / ",
												filteredCards.length
											]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-1 space-y-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-lg p-3 space-y-0.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300",
											children: "ARKA YÜZ · DOĞRU CEVAP"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm sm:text-base font-bold text-emerald-950 dark:text-emerald-100 leading-snug break-words",
											children: currentCard.answer
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg p-3 space-y-1.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-[#0F2942] dark:text-sky-300",
											children: "Maddesel Açıklama"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-1",
											children: currentCard.explanationPoints.map((pt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-snug min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono-tabular text-xs font-semibold text-[#0F2942] dark:text-sky-300 shrink-0",
													children: [String(idx + 1).padStart(2, "0"), "."]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "min-w-0 flex-1 break-words",
													children: pt
												})]
											}, idx))
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "min-w-0 break-words",
										children: "Soruya dönmek için kartın üzerine dokunun"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular hidden sm:inline shrink-0",
										children: "← Önceki · Sonraki →"
									})]
								})
							]
						})]
					}, currentCard.id)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: goPrev,
								className: "inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
									className: "w-4 h-4",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Önceki" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setIsFlipped((f) => !f),
								className: "px-4 py-1.5 text-xs font-semibold bg-[#0F2942] dark:bg-sky-700 text-white rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 cursor-pointer",
								children: isFlipped ? "Soruyu Göster" : "Cevabı Gör"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: goNext,
								className: "inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sonraki" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
									className: "w-4 h-4",
									"aria-hidden": "true"
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								toggleMastered(currentCard.id, false);
								goNext();
							},
							className: "px-3 py-1.5 text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-900/50 cursor-pointer",
							children: "Tekrar Et"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								toggleMastered(currentCard.id, true);
								goNext();
							},
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
								className: "w-3.5 h-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Öğrendim" })]
						})]
					})]
				})]
			})
		]
	});
};
// src/components/LawCard.tsx
function formatLawHeading(pdf) {
	if (pdf.code === "TEORİ" || pdf.kind === "İktisat Alanı") return pdf.title;
	if (pdf.kind === "Cumhurbaşkanlığı Kararnamesi") return `${pdf.code.replace(/\s*CBK$/i, "")} Sayılı ${pdf.title}`;
	if (pdf.kind === "KHK") return `${pdf.code.replace(/\s*KHK$/i, "")} Sayılı ${pdf.title}`;
	if (pdf.code === "584") return `${pdf.code} Karar Sayılı ${pdf.title}`;
	return `${pdf.code} Sayılı ${pdf.title}`;
}
var LawCard = ({ pdf, isSelected, activeMode, onSelectMode, onStartExam }) => {
	const subject = SUBJECT_MAP[pdf.subjectId];
	const lawDetail = getLawSummary(pdf);
	const cardsCount = getFlashcardsForLaw(pdf).length;
	const lawPacks = IDARI_YAPI_LAW_TEST_PACKS_BY_CODE[pdf.code] ?? IDARE_LAW_TEST_PACKS_BY_CODE[pdf.code] ?? MAHALLI_LAW_TEST_PACKS_BY_CODE[pdf.code] ?? ANAYASA_LAW_TEST_PACKS_BY_CODE[pdf.code] ?? DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE[pdf.code] ?? EKONOMI_LAW_TEST_PACKS_BY_CODE[pdf.code];
	const anayasa2709QuestionCount = ANAYASA_2709_TEST_PACKS.reduce((sum, pack) => sum + pack.questions.length, 0);
	const anayasaKarmaQuestionCount = ANAYASA_KARMA_TEST_PACKS.reduce((sum, pack) => sum + pack.questions.length, 0);
	const ilIdaresi5442QuestionCount = IL_IDARESI_5442_TEST_PACKS.reduce((sum, pack) => sum + pack.questions.length, 0);
	const lawQuestionCount = lawPacks ? lawPacks.reduce((sum, pack) => sum + pack.questions.length, 0) : 0;
	const anayasa2709Split = pdf.code === "2709" ? splitPacksByDifficulty(ANAYASA_2709_TEST_PACKS, "2709") : null;
	const lawPacksSplit = lawPacks ? splitPacksByDifficulty(lawPacks, pdf.code) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: `rounded-xl p-3.5 border transition-colors space-y-2.5 min-w-0 overflow-hidden ${isSelected ? "bg-[#F0F7FF] dark:bg-slate-900 border-[#0F2942] dark:border-sky-400 ring-1 ring-[#0F2942] dark:ring-sky-400" : "bg-[#F0F7FF]/75 dark:bg-slate-900/85 border-sky-200 dark:border-sky-900/70 hover:border-sky-300 dark:hover:border-sky-700"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 min-w-0 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono-tabular font-bold text-[#0F2942] dark:text-sky-300 shrink-0",
							children: pdf.code
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-slate-400 dark:text-slate-600",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-slate-600 dark:text-slate-300 truncate",
							children: subject.name
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 shrink-0 text-slate-500 dark:text-slate-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono-tabular text-[11px]",
						children: pdf.sizeLabel
					}), pdf.hasPdf === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
						className: "w-4 h-4 text-[#0F2942] dark:text-sky-300",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
						className: "w-4 h-4 text-[#0F2942] dark:text-sky-300",
						"aria-hidden": "true"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1 min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-base font-bold text-[#0F2942] dark:text-sky-100 leading-snug break-words",
					children: formatLawHeading(pdf)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-600 dark:text-slate-300 leading-snug break-words",
					children: lawDetail.summary
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white/95 dark:bg-slate-800/90 border border-sky-200 dark:border-slate-700 rounded-lg p-2.5 sm:p-3 space-y-1 min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-bold uppercase tracking-wider text-[#0F2942] dark:text-sky-300",
					children: "KRİTİK SINAV MADDELERİ:"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-1",
					children: lawDetail.criticalPoints.map((point, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start gap-1.5 text-xs text-slate-700 dark:text-slate-200 leading-snug min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sky-600 dark:text-sky-400 font-bold shrink-0",
							"aria-hidden": "true",
							children: "•"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-0 flex-1 break-words",
							children: point
						})]
					}, idx))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [
					pdf.code === "2709" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onSelectMode(pdf, "testpacks", "karma"),
							className: "w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[#0F2942] hover:bg-[#173B5E] dark:bg-sky-700 dark:hover:bg-sky-600 text-white transition-colors cursor-pointer shadow-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
								className: "w-3.5 h-3.5 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Anayasa Hukuku Karma · ",
								ANAYASA_KARMA_TEST_PACKS.length,
								" Kaymakamlık Testi (",
								anayasaKarmaQuestionCount,
								" Soru)"
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onSelectMode(pdf, "testpacks", "2709"),
							className: "w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer shadow-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
								className: "w-3.5 h-3.5 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"2709 Anayasa · ",
								ANAYASA_2709_TEST_PACKS.length,
								" Test (",
								anayasa2709Split?.advancedPacks.length,
								" İleri · ",
								anayasa2709Split?.easyPacks.length,
								" Kolay Seviye) · ",
								anayasa2709QuestionCount,
								" Soru"
							] })]
						})]
					}),
					pdf.code === "5442" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onSelectMode(pdf, "testpacks"),
						className: "w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
							className: "w-3.5 h-3.5 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"5442 İl İdaresi · ",
							IL_IDARESI_5442_TEST_PACKS.length,
							" Akademik Test Paketi (",
							ilIdaresi5442QuestionCount,
							" Soru)"
						] })]
					}),
					lawPacks && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onSelectMode(pdf, "testpacks"),
						className: "w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
							className: "w-3.5 h-3.5 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							pdf.code === "TEORİ" ? "İktisat Teorisi (Mikro, Makro, Para, Türkiye)" : pdf.kind === "KHK" ? `${pdf.code.replace(/\s*KHK$/i, "")} Sayılı KHK` : pdf.kind === "Cumhurbaşkanlığı Kararnamesi" ? `${pdf.code.replace(/\s*CBK$/i, "")} Sayılı CBK` : `${pdf.code} Sayılı Kanun`,
							" ",
							"·",
							" ",
							lawPacksSplit && lawPacksSplit.easyPacks.length > 0 ? lawPacksSplit.advancedPacks.length > 0 ? `${lawPacks.length} Test (${lawPacksSplit.advancedPacks.length} İleri · ${lawPacksSplit.easyPacks.length} Kolay Seviye) · ${lawQuestionCount} Soru` : `${lawPacks.length} Test (Kolay Seviye) · ${lawQuestionCount} Soru` : `${lawPacks.length} Akademik Test Paketi (${lawQuestionCount} Soru)`
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onSelectMode(pdf, "summary"),
						className: `w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${isSelected && activeMode === "summary" ? "bg-sky-100 dark:bg-sky-900/60 border-[#0F2942] dark:border-sky-400 text-[#0F2942] dark:text-sky-100" : "bg-white dark:bg-slate-800 border-sky-300 dark:border-slate-700 text-[#0F2942] dark:text-sky-200 hover:bg-sky-50 dark:hover:bg-slate-700"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
							className: "w-3.5 h-3.5 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Detaylı Özeti Oku (",
							lawDetail.detailedPoints.length,
							" Bölüm)"
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onSelectMode(pdf, cardsCount > 0 ? "cards" : "summary"),
							className: `inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${isSelected && activeMode === "cards" ? "bg-sky-100 dark:bg-sky-900/60 border-[#0F2942] dark:border-sky-400 text-[#0F2942] dark:text-sky-100" : "bg-white dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-[#0F2942] dark:text-sky-200 hover:bg-sky-50 dark:hover:bg-slate-700"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {
								className: "w-3.5 h-3.5 shrink-0 text-sky-700 dark:text-sky-400",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cardsCount > 0 ? `Kartlar (${cardsCount})` : `Özet (${lawDetail.detailedPoints.length})` })]
						}), onStartExam ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onStartExam({
								mode: "subject",
								subjectId: subject.id,
								title: `${subject.name} (${subject.questionCount} Soru)`,
								durationMinutes: subject.recommendedMinutes,
								showImmediateFeedback: true
							}),
							className: "inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-sky-300 dark:border-sky-800 bg-sky-100/80 dark:bg-sky-950/60 text-[#0F2942] dark:text-sky-200 hover:bg-sky-200/70 dark:hover:bg-sky-900/60 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
								className: "w-3.5 h-3.5 shrink-0 text-sky-800 dark:text-sky-300",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Deneme (",
								subject.questionCount,
								" Soru)"
							] })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onSelectMode(pdf, pdf.hasPdf === false ? "summary" : "pdf"),
							className: "inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-sky-300 dark:border-sky-800 bg-sky-100/80 dark:bg-sky-950/60 text-[#0F2942] dark:text-sky-200 hover:bg-sky-200/70 dark:hover:bg-sky-900/60 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
								className: "w-3.5 h-3.5 shrink-0 text-sky-800 dark:text-sky-300",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pdf.kind })]
						})]
					}),
					pdf.hasPdf !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onSelectMode(pdf, "pdf"),
							className: "flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 rounded-lg transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
								className: "w-4 h-4 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PDF Oku" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: pdf.path,
							download: `${pdf.code}-${pdf.title}.pdf`,
							"aria-label": `${pdf.code} PDF İndir`,
							title: "PDF İndir",
							className: "inline-flex items-center justify-center p-2 bg-white dark:bg-slate-800 border border-sky-200 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-slate-700 text-[#0F2942] dark:text-sky-200 rounded-lg transition-colors shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "w-4 h-4",
								"aria-hidden": "true"
							})
						})]
					})
				]
			})
		]
	});
};
// src/components/LawSummaryPanel.tsx
var LawSummaryPanel = ({ pdf, onSwitchMode }) => {
	const subject = SUBJECT_MAP[pdf.subjectId];
	const detail = getLawSummary(pdf);
	const cardsCount = getFlashcardsForLaw(pdf).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 py-3 border-b border-sky-200 dark:border-sky-900/70 bg-[#F0F7FF] dark:bg-slate-800/80 flex flex-wrap items-center justify-between gap-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 space-y-0.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-medium text-slate-600 dark:text-slate-300",
					children: [
						subject.name,
						" · ",
						pdf.kind,
						" · Sınav Özeti"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-base sm:text-lg font-bold text-[#0F2942] dark:text-sky-200 truncate",
					children: pdf.code === "TEORİ" ? pdf.title : `${pdf.code} — ${pdf.title}`
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5 shrink-0",
				children: [cardsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onSwitchMode("cards"),
					className: "inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[#0F2942] dark:text-sky-200 bg-white dark:bg-slate-800 border border-sky-300 dark:border-slate-700 rounded-lg hover:bg-sky-50 dark:hover:bg-slate-700 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {
						className: "w-3.5 h-3.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Kartlar (",
						cardsCount,
						")"
					] })]
				}), pdf.hasPdf !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onSwitchMode("pdf"),
					className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
						className: "w-3.5 h-3.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PDF Oku" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: pdf.path,
					download: `${pdf.code}-${pdf.title}.pdf`,
					"aria-label": `${pdf.code} PDF İndir`,
					className: "inline-flex items-center justify-center p-1.5 bg-white dark:bg-slate-800 border border-sky-200 dark:border-slate-700 text-[#0F2942] dark:text-sky-200 rounded-lg hover:bg-sky-50 dark:hover:bg-slate-700",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
						className: "w-4 h-4",
						"aria-hidden": "true"
					})
				})] })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-4 space-y-3.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed",
					children: detail.summary
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#F0F7FF] dark:bg-slate-800/80 border border-sky-200 dark:border-sky-900/70 rounded-lg p-3 space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold uppercase tracking-wider text-[#0F2942] dark:text-sky-300",
						children: "KRİTİK SINAV MADDELERİ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1",
						children: detail.criticalPoints.map((pt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-1.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-snug",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sky-700 dark:text-sky-400 font-bold shrink-0",
								children: "•"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pt })]
						}, idx))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F2942] dark:text-sky-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
							className: "w-4 h-4 text-sky-700 dark:text-sky-400",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Detaylı Sınav Özeti (",
							detail.detailedPoints.length,
							" Bölüm)"
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1.5",
						children: detail.detailedPoints.map((pt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-snug",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono-tabular font-bold text-[#0F2942] dark:text-sky-300 shrink-0",
								children: [String(idx + 1).padStart(2, "0"), "."]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pt })]
						}, idx))
					})]
				})
			]
		})]
	});
};
// src/components/PdfViewer.tsx
GlobalWorkerOptions.workerSrc = pdf_worker_min_default;
var PdfPageCanvas = ({ pdfDoc, pageNumber, baseWidth, defaultAspectRatio, scrollRoot, registerPageRef, isSearchMatch }) => {
	const containerRef = (0, import_react.useRef)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const renderTaskRef = (0, import_react.useRef)(null);
	const [shouldRender, setShouldRender] = (0, import_react.useState)(pageNumber <= 3);
	const [pageSize, setPageSize] = (0, import_react.useState)(() => ({
		width: Math.round(baseWidth),
		height: Math.round(baseWidth * defaultAspectRatio)
	}));
	const setRefs = (0, import_react.useCallback)((el) => {
		containerRef.current = el;
		registerPageRef(pageNumber, el);
	}, [pageNumber, registerPageRef]);
	(0, import_react.useEffect)(() => {
		const el = containerRef.current;
		if (!el || !scrollRoot) return;
		const renderObserver = new IntersectionObserver((entries) => {
			for (const entry of entries) if (entry.isIntersecting) setShouldRender(true);
		}, {
			root: scrollRoot,
			rootMargin: "600px 0px"
		});
		renderObserver.observe(el);
		return () => renderObserver.disconnect();
	}, [scrollRoot]);
	(0, import_react.useEffect)(() => {
		if (!shouldRender) return;
		let cancelled = false;
		const renderPage = async () => {
			try {
				const page = await pdfDoc.getPage(pageNumber);
				if (cancelled) return;
				const fitScale = baseWidth / page.getViewport({ scale: 1 }).width;
				const viewport = page.getViewport({ scale: fitScale });
				setPageSize({
					width: Math.round(viewport.width),
					height: Math.round(viewport.height)
				});
				const canvas = canvasRef.current;
				if (!canvas) return;
				const dpr = Math.min(window.devicePixelRatio || 1, 2);
				canvas.width = Math.floor(viewport.width * dpr);
				canvas.height = Math.floor(viewport.height * dpr);
				canvas.style.width = `${Math.round(viewport.width)}px`;
				canvas.style.height = `${Math.round(viewport.height)}px`;
				const ctx = canvas.getContext("2d");
				if (!ctx) return;
				ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
				if (renderTaskRef.current) try {
					renderTaskRef.current.cancel();
				} catch {}
				const task = page.render({
					canvasContext: ctx,
					viewport,
					canvas
				});
				renderTaskRef.current = task;
				await task.promise;
			} catch (err) {
				if (err && typeof err === "object" && "name" in err && err.name === "RenderingCancelledException") return;
			}
		};
		renderPage();
		return () => {
			cancelled = true;
			if (renderTaskRef.current) try {
				renderTaskRef.current.cancel();
			} catch {}
		};
	}, [
		pdfDoc,
		pageNumber,
		baseWidth,
		shouldRender
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: setRefs,
		style: {
			width: pageSize.width,
			minHeight: pageSize.height
		},
		className: `mx-auto bg-white shadow-sm rounded-md overflow-hidden border transition-colors ${isSearchMatch ? "border-amber-500 ring-2 ring-amber-300 dark:ring-amber-500/50" : "border-slate-200 dark:border-slate-700"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref: canvasRef,
			className: "block bg-white pointer-events-none"
		})
	});
};
var PdfViewer = ({ pdf, heightClassName = "h-[520px] sm:h-[660px]", onClose }) => {
	const scrollContainerRef = (0, import_react.useRef)(null);
	const pageRefs = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const mouseDragRef = (0, import_react.useRef)(null);
	const [pdfDoc, setPdfDoc] = (0, import_react.useState)(null);
	const [numPages, setNumPages] = (0, import_react.useState)(0);
	const [containerWidth, setContainerWidth] = (0, import_react.useState)(640);
	const [defaultAspectRatio, setDefaultAspectRatio] = (0, import_react.useState)(1.414);
	const [isLoading, setIsLoading] = (0, import_react.useState)(true);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [blobUrl, setBlobUrl] = (0, import_react.useState)(null);
	const [isExpanded, setIsExpanded] = (0, import_react.useState)(false);
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	const [isSearching, setIsSearching] = (0, import_react.useState)(false);
	const [hasSearched, setHasSearched] = (0, import_react.useState)(false);
	const [matchedPages, setMatchedPages] = (0, import_react.useState)([]);
	const [activeMatchIdx, setActiveMatchIdx] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const el = scrollContainerRef.current;
		if (!el) return;
		const updateWidth = () => {
			const usable = Math.max(260, el.clientWidth - 24);
			setContainerWidth(Math.min(820, usable));
		};
		updateWidth();
		const ro = new ResizeObserver(updateWidth);
		ro.observe(el);
		return () => ro.disconnect();
	}, [isExpanded]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		let activeTask = null;
		let createdBlobUrl = null;
		setIsLoading(true);
		setErrorMsg(null);
		setPdfDoc(null);
		setNumPages(0);
		setMatchedPages([]);
		setActiveMatchIdx(0);
		setHasSearched(false);
		setSearchTerm("");
		pageRefs.current.clear();
		const loadPdf = async () => {
			try {
				const res = await fetch(pdf.path);
				if (!res.ok) throw new Error(`HTTP ${res.status}`);
				const buffer = await res.arrayBuffer();
				if (cancelled) return;
				const blob = new Blob([buffer], { type: "application/pdf" });
				createdBlobUrl = URL.createObjectURL(blob);
				setBlobUrl(createdBlobUrl);
				const loadingTask = getDocument({ data: new Uint8Array(buffer) });
				activeTask = loadingTask;
				const doc = await loadingTask.promise;
				if (cancelled) {
					await loadingTask.destroy();
					return;
				}
				const vp = (await doc.getPage(1)).getViewport({ scale: 1 });
				if (!cancelled) {
					setDefaultAspectRatio(vp.height / vp.width);
					setPdfDoc(doc);
					setNumPages(doc.numPages);
					setIsLoading(false);
					if (scrollContainerRef.current) scrollContainerRef.current.scrollTop = 0;
				}
			} catch {
				if (!cancelled) {
					setErrorMsg("PDF belgesi yüklenirken bir hata oluştu.");
					setIsLoading(false);
				}
			}
		};
		loadPdf();
		return () => {
			cancelled = true;
			if (activeTask) activeTask.destroy().catch(() => void 0);
			if (createdBlobUrl) URL.revokeObjectURL(createdBlobUrl);
			setBlobUrl(null);
		};
	}, [pdf.path]);
	const registerPageRef = (0, import_react.useCallback)((pageNumber, el) => {
		if (el) pageRefs.current.set(pageNumber, el);
		else pageRefs.current.delete(pageNumber);
	}, []);
	const jumpToPage = (0, import_react.useCallback)((targetPage) => {
		const el = pageRefs.current.get(targetPage);
		if (el) el.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	}, []);
	const handleSearchInPdf = async (e) => {
		e.preventDefault();
		const query = searchTerm.trim().toLocaleLowerCase("tr-TR");
		if (!query || !pdfDoc) {
			setMatchedPages([]);
			setHasSearched(false);
			return;
		}
		setIsSearching(true);
		setHasSearched(true);
		try {
			const matches = [];
			for (let p = 1; p <= pdfDoc.numPages; p++) if ((await (await pdfDoc.getPage(p)).getTextContent()).items.map((item) => "str" in item ? item.str : "").join(" ").toLocaleLowerCase("tr-TR").includes(query)) matches.push(p);
			setMatchedPages(matches);
			setActiveMatchIdx(0);
			if (matches.length > 0) jumpToPage(matches[0]);
		} finally {
			setIsSearching(false);
		}
	};
	const cycleMatch = (dir) => {
		if (matchedPages.length === 0) return;
		const nextIdx = (activeMatchIdx + dir + matchedPages.length) % matchedPages.length;
		setActiveMatchIdx(nextIdx);
		jumpToPage(matchedPages[nextIdx]);
	};
	const handlePointerDown = (e) => {
		if (e.pointerType !== "mouse" || e.button > 0 || !scrollContainerRef.current) return;
		mouseDragRef.current = {
			pointerId: e.pointerId,
			startY: e.clientY,
			startScrollTop: scrollContainerRef.current.scrollTop
		};
		try {
			e.currentTarget.setPointerCapture(e.pointerId);
		} catch {}
	};
	const handlePointerMove = (e) => {
		const st = mouseDragRef.current;
		if (!st || st.pointerId !== e.pointerId || !scrollContainerRef.current) return;
		const dy = e.clientY - st.startY;
		scrollContainerRef.current.scrollTop = st.startScrollTop - dy;
	};
	const handlePointerUp = (e) => {
		if (mouseDragRef.current?.pointerId === e.pointerId) mouseDragRef.current = null;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: isExpanded ? "fixed inset-3 z-50 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl shadow-2xl flex flex-col overflow-hidden" : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-3.5 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-[#F0F7FF] dark:bg-slate-800/80 flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-sm sm:text-base font-bold text-[#0F2942] dark:text-sky-200 truncate min-w-0",
					children: [
						pdf.code,
						" — ",
						pdf.title
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setIsExpanded((v) => !v),
							className: "inline-flex items-center gap-1 px-2 py-1.5 text-xs font-semibold text-[#0F2942] dark:text-sky-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer",
							title: isExpanded ? "Küçült" : "Tam Ekran",
							children: [isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, {
								className: "w-3.5 h-3.5",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, {
								className: "w-3.5 h-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: isExpanded ? "Küçült" : "Genişlet"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: blobUrl ?? pdf.path,
							download: `${pdf.code}-${pdf.title}.pdf`,
							"aria-label": "PDF İndir",
							title: "PDF İndir",
							className: "inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 transition-colors whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "w-3.5 h-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "İndir"
							})]
						}),
						onClose && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							"aria-label": "PDF okuyucuyu kapat",
							title: "Kapat",
							className: "inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-rose-50 dark:hover:bg-rose-950/60 hover:text-rose-700 dark:hover:text-rose-300 hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "w-4 h-4",
								"aria-hidden": "true"
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-3 py-1.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-center gap-2 text-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSearchInPdf,
					className: "flex items-center gap-1.5 w-full",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
								className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "search",
								value: searchTerm,
								onChange: (e) => {
									setSearchTerm(e.target.value);
									setHasSearched(false);
									if (!e.target.value.trim()) setMatchedPages([]);
								},
								placeholder: "PDF içinde madde veya kelime ara...",
								"aria-label": "PDF içinde ara",
								className: "w-full pl-8 pr-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-md focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: !pdfDoc || isSearching,
							className: "px-2.5 py-1 font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0F2942] dark:text-sky-200 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer disabled:opacity-50 shrink-0",
							children: isSearching ? "..." : "Bul"
						}),
						matchedPages.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 font-mono-tabular text-[11px] text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 rounded px-1.5 py-0.5 shrink-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									activeMatchIdx + 1,
									"/",
									matchedPages.length
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => cycleMatch(-1),
									"aria-label": "Önceki eşleşme",
									className: "hover:text-amber-950 dark:hover:text-white cursor-pointer",
									children: "↑"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => cycleMatch(1),
									"aria-label": "Sonraki eşleşme",
									className: "hover:text-amber-950 dark:hover:text-white cursor-pointer",
									children: "↓"
								})
							]
						}),
						hasSearched && !isSearching && matchedPages.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-slate-500 dark:text-slate-400 shrink-0",
							children: "Yok"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: scrollContainerRef,
				onPointerDown: handlePointerDown,
				onPointerMove: handlePointerMove,
				onPointerUp: handlePointerUp,
				onPointerCancel: handlePointerUp,
				style: { touchAction: "pan-y" },
				className: `no-scrollbar bg-slate-200/75 dark:bg-slate-800/90 overflow-y-auto overflow-x-hidden p-3 space-y-2.5 select-none sm:cursor-grab sm:active:cursor-grabbing ${isExpanded ? "flex-1" : heightClassName}`,
				children: [
					isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "h-full flex flex-col items-center justify-center gap-2 text-slate-600 dark:text-slate-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-6 h-6 animate-spin text-[#0F2942] dark:text-sky-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium",
							children: "PDF yükleniyor..."
						})]
					}),
					errorMsg && !isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "h-full flex flex-col items-center justify-center gap-3 text-center p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-rose-700 dark:text-rose-400",
							children: errorMsg
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: pdf.path,
							download: `${pdf.code}-${pdf.title}.pdf`,
							className: "inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "w-3.5 h-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PDF Dosyasını İndir" })]
						})]
					}),
					!isLoading && !errorMsg && pdfDoc && Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PdfPageCanvas, {
						pdfDoc,
						pageNumber: pageNum,
						baseWidth: containerWidth,
						defaultAspectRatio,
						scrollRoot: scrollContainerRef.current,
						registerPageRef,
						isSearchMatch: matchedPages.includes(pageNum)
					}, `${pdf.id}-${pageNum}`))
				]
			})
		]
	});
};
// src/components/TestPackSectionContent.tsx
var PackCard = ({ pack, stats, subjectId, examTitlePrefix, isLocked, isFreePreview, onOpenProModal, onStartExam }) => {
	const isEasy = stats.isEasyTier;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-xl p-4 flex flex-col justify-between gap-3 min-w-0 overflow-hidden ${isEasy ? "bg-amber-50/75 dark:bg-amber-950/20 neon-card-amber neon-card-amber-interactive" : "bg-[#F0F7FF] dark:bg-slate-900 neon-card-sky neon-card-sky-interactive"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2 min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-white font-mono-tabular text-xs font-bold shrink-0 ${isEasy ? "bg-amber-700 dark:bg-amber-600" : "bg-[#0F2942] dark:bg-sky-700"}`,
							children: ["Test ", String(pack.testNumber).padStart(2, "0")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold shrink-0 border ${isEasy ? "bg-amber-100 dark:bg-amber-900/70 text-amber-950 dark:text-amber-100 border-amber-300 dark:border-amber-700" : "bg-white dark:bg-slate-800 text-[#0F2942] dark:text-sky-200 border-sky-200 dark:border-slate-700"}`,
							children: stats.tierLabel
						}),
						isFreePreview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold shrink-0 bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800",
							children: "Ücretsiz"
						}),
						isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold shrink-0 bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
								className: "w-3 h-3",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pro" })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5 text-xs font-mono-tabular text-slate-600 dark:text-slate-300 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `px-2 py-0.5 rounded font-semibold break-words max-w-full ${isEasy ? "bg-amber-100/80 dark:bg-amber-950/60 text-amber-950 dark:text-amber-200" : "bg-sky-100 dark:bg-sky-950/80 text-sky-900 dark:text-sky-200"}`,
						children: pack.articleRange
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "shrink-0",
						children: [pack.questions.length, " Soru"]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-sm sm:text-base font-bold text-[#0F2942] dark:text-sky-100 leading-snug break-words",
					children: pack.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed break-words",
					children: pack.focusSummary
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `pt-2 border-t flex flex-wrap items-center justify-between gap-2 ${isEasy ? "border-amber-200/80 dark:border-amber-900/60" : "border-sky-200/70 dark:border-slate-800"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
							className: `w-3.5 h-3.5 ${isEasy ? "text-amber-700 dark:text-amber-400" : "text-sky-700 dark:text-sky-400"}`,
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [pack.durationMinutes, " Dk"] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-slate-300 dark:text-slate-700",
						"aria-hidden": "true",
						children: "·"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono-tabular text-[11px] text-slate-600 dark:text-slate-300",
						children: [
							"Temel ",
							stats.temel,
							" · Orta ",
							stats.orta,
							" · İleri ",
							stats.ileri
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					if (isLocked && onOpenProModal) {
						onOpenProModal(`${pack.title} (Test ${String(pack.testNumber).padStart(2, "0")}) Makama Doğru Pro (899 TL / 6 Ay) üyeliği ile açılır.`);
						return;
					}
					onStartExam({
						mode: "subject",
						subjectId,
						testPackId: pack.id,
						examTitlePrefix,
						title: `${examTitlePrefix ? `${examTitlePrefix} · ` : ""}${pack.title} (${pack.questions.length} Soru)`,
						durationMinutes: pack.durationMinutes,
						showImmediateFeedback: true
					});
				},
				className: `inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white rounded-lg transition-colors cursor-pointer ${isLocked ? "bg-slate-700 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600" : isEasy ? "bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500" : "bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600"}`,
				children: isLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
					className: "w-3.5 h-3.5",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pro ile Aç" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
					className: "w-3.5 h-3.5",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Testi Çöz" })] })
			})]
		})]
	});
};
var TestPackSectionContent = ({ heading, subheading, packs, lawCode, subjectId, examTitlePrefix, easySectionNote, isProLocked = false, onOpenProModal, onStartExam }) => {
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [levelFilter, setLevelFilter] = (0, import_react.useState)("all");
	const firstPackId = packs[0]?.id;
	const { advancedPacks, easyPacks, statsById } = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const p of packs) map.set(p.id, getPackDifficultyStats(p, lawCode));
		return {
			...splitPacksByDifficulty(packs, lawCode),
			statsById: map
		};
	}, [packs, lawCode]);
	const matchesSearch = (pack) => {
		const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
		if (!q) return true;
		return pack.title.toLocaleLowerCase("tr-TR").includes(q) || pack.articleRange.toLocaleLowerCase("tr-TR").includes(q) || pack.focusSummary.toLocaleLowerCase("tr-TR").includes(q) || String(pack.testNumber).includes(q);
	};
	const filteredAdvanced = advancedPacks.filter(matchesSearch);
	const filteredEasy = easyPacks.filter(matchesSearch);
	const showAdvanced = advancedPacks.length > 0 && (levelFilter === "all" || levelFilter === "kaymakamlik");
	const showEasy = easyPacks.length > 0 && (levelFilter === "all" || levelFilter === "kolay");
	const visibleCount = (showAdvanced ? filteredAdvanced.length : 0) + (showEasy ? filteredEasy.length : 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg sm:text-xl font-bold text-[#0F2942] dark:text-sky-200",
						children: heading
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
						children: subheading
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative w-full sm:w-72",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "search",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							placeholder: "Test no, konu veya madde ara...",
							"aria-label": "Test ara",
							className: "w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800",
					children: easyPacks.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex flex-wrap items-center gap-1 p-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setLevelFilter("all"),
								className: `px-2.5 py-1 font-semibold rounded-md cursor-pointer transition-colors ${levelFilter === "all" ? "bg-[#0F2942] dark:bg-sky-700 text-white" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
								children: [
									"Tümü (",
									packs.length,
									")"
								]
							}),
							advancedPacks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setLevelFilter("kaymakamlik"),
								className: `px-2.5 py-1 font-semibold rounded-md cursor-pointer transition-colors ${levelFilter === "kaymakamlik" ? "bg-[#0F2942] dark:bg-sky-700 text-white" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
								children: [
									"Kaymakamlık / İleri (",
									advancedPacks.length,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setLevelFilter("kolay"),
								className: `px-2.5 py-1 font-semibold rounded-md cursor-pointer transition-colors ${levelFilter === "kolay" ? "bg-amber-700 dark:bg-amber-600 text-white" : "text-amber-800 dark:text-amber-300 hover:text-amber-950 dark:hover:text-amber-100"}`,
								children: [
									"Kolay Seviye (",
									easyPacks.length,
									")"
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] text-slate-500 dark:text-slate-400",
						children: "Kolay seviye testler ayrı bölümde işaretlenmiştir."
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] font-medium text-slate-600 dark:text-slate-300",
						children: [
							"Bu kanundaki ",
							packs.length,
							" testin tamamı Kaymakamlık / Orta–İleri düzeydedir (ayrı kolay seviye test yoktur)."
						]
					})
				})]
			}),
			visibleCount === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400",
				children: "Aramanızla eşleşen test bulunamadı."
			}),
			showAdvanced && filteredAdvanced.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				"aria-label": "Kaymakamlık ve İleri Seviye Testler",
				children: [easyPacks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-sky-50/80 dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl px-4 py-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-2 py-0.5 rounded-md bg-[#0F2942] dark:bg-sky-700 text-white text-[11px] font-bold",
							children: "Kaymakamlık / İleri"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-sm font-bold text-[#0F2942] dark:text-sky-100",
							children: [
								"Kaymakamlık Düzeyi Testler (",
								filteredAdvanced.length,
								" Test)"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-slate-600 dark:text-slate-300",
						children: "Orta ve ileri düzey akademik sorular ağırlıklıdır"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-3.5",
					children: filteredAdvanced.map((pack) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackCard, {
						pack,
						stats: statsById.get(pack.id),
						subjectId,
						examTitlePrefix,
						isLocked: isProLocked && pack.id !== firstPackId,
						isFreePreview: isProLocked && pack.id === firstPackId,
						onOpenProModal,
						onStartExam
					}, pack.id))
				})]
			}),
			showEasy && filteredEasy.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				"aria-label": "Kolay Seviye Testler",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800/80 rounded-xl px-4 py-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-2 py-0.5 rounded-md bg-amber-700 dark:bg-amber-600 text-white text-[11px] font-bold",
							children: "Kolay Seviye"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-sm font-bold text-amber-950 dark:text-amber-100",
							children: [
								"Kolay Seviye Testler (",
								filteredEasy.length,
								" Test)"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-amber-900/80 dark:text-amber-200/80",
						children: easySectionNote ?? "Temel düzey soru oranı yüksek, pekiştirme amaçlı testler"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-3.5",
					children: filteredEasy.map((pack) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackCard, {
						pack,
						stats: statsById.get(pack.id),
						subjectId,
						examTitlePrefix,
						isLocked: isProLocked && pack.id !== firstPackId,
						isFreePreview: isProLocked && pack.id === firstPackId,
						onOpenProModal,
						onStartExam
					}, pack.id))
				})]
			})
		]
	});
};
// src/components/AnayasaTestPacksSection.tsx
var AnayasaTestPacksSection = ({ initialScope = "karma", isProLocked = false, onOpenProModal, onStartExam }) => {
	const [scope, setScope] = (0, import_react.useState)(initialScope);
	(0, import_react.useEffect)(() => {
		setScope(initialScope);
	}, [initialScope]);
	const total2709Questions = ANAYASA_2709_TEST_PACKS.reduce((sum, pack) => sum + pack.questions.length, 0);
	const totalKarmaQuestions = ANAYASA_KARMA_TEST_PACKS.reduce((sum, pack) => sum + pack.questions.length, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2 flex flex-col sm:flex-row sm:flex-wrap gap-2 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setScope("karma"),
				className: `w-full sm:w-auto sm:flex-1 sm:min-w-[220px] min-w-0 break-words px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-left sm:text-center ${scope === "karma" ? "bg-[#0F2942] dark:bg-sky-700 text-white shadow-xs" : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"}`,
				children: [
					"Anayasa Hukuku Karma · ",
					ANAYASA_KARMA_TEST_PACKS.length,
					" Kaymakamlık Testi (",
					totalKarmaQuestions,
					" Soru)"
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setScope("2709"),
				className: `w-full sm:w-auto sm:flex-1 sm:min-w-[220px] min-w-0 break-words px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-left sm:text-center ${scope === "2709" ? "bg-[#0F2942] dark:bg-sky-700 text-white shadow-xs" : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"}`,
				children: [
					"2709 Sayılı Anayasa · ",
					ANAYASA_2709_TEST_PACKS.length,
					" Test (",
					total2709Questions,
					" Soru)"
				]
			})]
		}), scope === "karma" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestPackSectionContent, {
			heading: `Anayasa Hukuku Karma · ${ANAYASA_KARMA_TEST_PACKS.length} Kaymakamlık Testi (${totalKarmaQuestions} Soru)`,
			subheading: "2709 sayılı Anayasa merkezli; 584, 6216, 2820, 2839, 6271, 3 ve 5 sayılı CBK, 5442, 5393, 4483 ve yargı kanunları arasında çıkarımlı akademik testler",
			packs: ANAYASA_KARMA_TEST_PACKS,
			lawCode: "anayasa-karma",
			subjectId: "anayasa",
			examTitlePrefix: "Anayasa Karma",
			isProLocked,
			onOpenProModal,
			onStartExam
		}, "anayasa-karma") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestPackSectionContent, {
			heading: `2709 Sayılı Anayasa · ${ANAYASA_2709_TEST_PACKS.length} Test Paketi (${total2709Questions} Soru)`,
			subheading: "Test 01–20 ve Test 30 Kaymakamlık / İleri düzeyde; Temel düzey soru içeren Test 21–29 Kolay Seviye başlığında ayrılmıştır",
			packs: ANAYASA_2709_TEST_PACKS,
			lawCode: "2709",
			subjectId: "anayasa",
			easySectionNote: "Temel düzey soru içeren başlangıç/pekiştirme testleri (Test 21–29)",
			isProLocked,
			onOpenProModal,
			onStartExam
		}, "anayasa-2709")]
	});
};
// src/components/IlIdaresiTestPacksSection.tsx
var IlIdaresiTestPacksSection = ({ isProLocked = false, onOpenProModal, onStartExam }) => {
	const totalQuestions = IL_IDARESI_5442_TEST_PACKS.reduce((sum, pack) => sum + pack.questions.length, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestPackSectionContent, {
		heading: `5442 Sayılı İl İdaresi Kanunu · ${IL_IDARESI_5442_TEST_PACKS.length} Akademik Test Paketi (${totalQuestions} Soru)`,
		subheading: `Kaymakamlık ve mülki idare amirliği sınavları için özel hazırlanan ${IL_IDARESI_5442_TEST_PACKS.length} test (her biri 20 soru, ayrıntılı gerekçe ve madde dayanaklı)`,
		packs: IL_IDARESI_5442_TEST_PACKS,
		lawCode: "5442",
		subjectId: "idari_yapi",
		isProLocked,
		onOpenProModal,
		onStartExam
	});
};
// src/components/LawTestPacksSection.tsx
var LawTestPacksSection = ({ lawCode, lawTitle, subjectId, packs, isProLocked = false, onOpenProModal, onStartExam }) => {
	const totalQuestions = packs.reduce((sum, p) => sum + p.questions.length, 0);
	const headingPrefix = lawCode === "TEORİ" ? lawTitle : `${lawCode} Sayılı ${lawTitle}`;
	const subheading = lawCode === "TEORİ" ? `Kaymakamlık sınavı paralelinde iktisat teorisi testleri (${packs.length} test, ayrıntılı gerekçe ve teori dayanaklı)` : `Kaymakamlık sınavı hazırlık testleri (${packs.length} test, ayrıntılı gerekçe ve madde dayanaklı)`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestPackSectionContent, {
		heading: `${headingPrefix} · ${packs.length} Test Paketi (${totalQuestions} Soru)`,
		subheading,
		packs,
		lawCode,
		subjectId,
		examTitlePrefix: lawCode,
		isProLocked,
		onOpenProModal,
		onStartExam
	});
};
// src/components/LegislationLibraryPage.tsx
var LegislationLibraryPage = ({ initialSubjectFilter = "ALL", filterNonce = 0, isProLocked = false, onOpenProModal, onStartExam }) => {
	const stageRef = (0, import_react.useRef)(null);
	const [subjectFilter, setSubjectFilter] = (0, import_react.useState)(initialSubjectFilter);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [selectedPdf, setSelectedPdf] = (0, import_react.useState)(null);
	const [rightMode, setRightMode] = (0, import_react.useState)("both");
	const [cardScope, setCardScope] = (0, import_react.useState)("law");
	const [anayasaScope, setAnayasaScope] = (0, import_react.useState)("karma");
	const [noPdfTab, setNoPdfTab] = (0, import_react.useState)("testpacks");
	const [showDemokratiklesmeKarma, setShowDemokratiklesmeKarma] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setSubjectFilter(initialSubjectFilter);
		setSearchQuery("");
		setSelectedPdf(null);
		setRightMode("both");
		setCardScope("law");
		setAnayasaScope("karma");
		setNoPdfTab("testpacks");
		setShowDemokratiklesmeKarma(false);
	}, [initialSubjectFilter, filterNonce]);
	const subjectPdfCounts = (0, import_react.useMemo)(() => {
		const counts = {};
		for (const p of LEGISLATION_PDFS) counts[p.subjectId] = (counts[p.subjectId] ?? 0) + 1;
		return counts;
	}, []);
	const filteredPdfs = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
		return LEGISLATION_PDFS.filter((item) => {
			if (!(subjectFilter === "ALL" || item.subjectId === subjectFilter)) return false;
			if (!q) return true;
			return item.code.toLocaleLowerCase("tr-TR").includes(q) || item.title.toLocaleLowerCase("tr-TR").includes(q) || SUBJECT_MAP[item.subjectId].name.toLocaleLowerCase("tr-TR").includes(q);
		});
	}, [subjectFilter, searchQuery]);
	const selectedLawCards = (0, import_react.useMemo)(() => selectedPdf ? getFlashcardsForLaw(selectedPdf) : [], [selectedPdf]);
	const activeSubjectId = subjectFilter !== "ALL" ? subjectFilter : selectedPdf ? selectedPdf.subjectId : "anayasa";
	const subjectCards = (0, import_react.useMemo)(() => getFlashcardsForSubject(activeSubjectId), [activeSubjectId]);
	const activeDeckCards = cardScope === "subject" ? subjectCards : selectedLawCards;
	const activeSubjectSpec = SUBJECT_MAP[activeSubjectId];
	const isNoPdfSubject = subjectFilter !== "ALL" && (subjectPdfCounts[subjectFilter] ?? 0) === 0;
	const anayasa2709Pdf = (0, import_react.useMemo)(() => LEGISLATION_PDFS.find((p) => p.code === "2709") ?? null, []);
	const noPdfPackMeta = (0, import_react.useMemo)(() => {
		if (subjectFilter === "sosyo_ekonomik") return {
			packs: SOSYO_EKONOMIK_TEST_PACKS,
			lawCode: "sosyo_ekonomik",
			heading: "Türkiye’nin Sosyo-Ekonomik Yapısı · 30 Akademik Test (600 Soru)",
			subheading: "2021–2025 Kaymakamlık çıkmış sorularına paralel; TÜİK işgücü/enflasyon/büyüme, kalkınma planları, bütçe, tarım-sanayi, enerji, İBBS-2 bölgeleri ve sosyal güvenlik testleri",
			examTitlePrefix: "Sosyo-Ekonomi"
		};
		if (subjectFilter === "inkilap") return {
			packs: INKILAP_TEST_PACKS,
			lawCode: "inkilap",
			heading: "Atatürk İlkeleri ve İnkılap Tarihi · 30 Akademik Test (600 Soru)",
			subheading: "2021–2025 Kaymakamlık çıkmış sorularına paralel; Osmanlı modernleşmesinden Millî Mücadele, kongreler, cepheler, Lozan, devrimler ve Atatürk dönemi dış politikasına uzanan testler",
			examTitlePrefix: "İnkılap Tarihi"
		};
		if (subjectFilter === "turkce") return {
			packs: TURKCE_TEST_PACKS,
			lawCode: "turkce",
			heading: "Türkçe · 30 Akademik Test (600 Soru)",
			subheading: "2021–2025 Kaymakamlık çıkmış sorularına paralel; sözcük/cümle anlamı, kapsamlı akademik paragraflar, ses bilgisi, yazım, noktalama, cümlenin ögeleri ve anlatım bozuklukları",
			examTitlePrefix: "Türkçe"
		};
		return null;
	}, [subjectFilter]);
	const handleSelectMode = (pdf, mode, scope) => {
		setShowDemokratiklesmeKarma(false);
		setSelectedPdf(pdf);
		setRightMode(mode);
		setCardScope("law");
		if (scope) setAnayasaScope(scope);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const handleCloseStage = () => {
		setSelectedPdf(null);
		setShowDemokratiklesmeKarma(false);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 pb-10 space-y-4",
		children: [(!selectedPdf || isNoPdfSubject) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-bold text-[#0F2942] dark:text-sky-200",
				children: subjectFilter !== "ALL" ? isNoPdfSubject ? `${activeSubjectSpec.name} · 30 Akademik Test ve Soru Kartları` : `${activeSubjectSpec.name} · PDF ve Soru Kartları` : "Mevzuat PDF ve Soru Kartları"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
				children: isNoPdfSubject ? `${activeSubjectSpec.questionCount} çekirdek sınav sorusu · 30 özgün akademik test · Toplam ${(SUBJECT_QUESTION_COUNTS[activeSubjectSpec.id] ?? 0).toLocaleString("tr-TR")} soru ve soru-cevap kartları` : subjectFilter !== "ALL" ? `${filteredPdfs.length} Kanun, KHK ve CBK · Toplam ${(SUBJECT_QUESTION_COUNTS[activeSubjectSpec.id] ?? 0).toLocaleString("tr-TR")} soru ve ${subjectCards.length} soru-cevap kartı` : `${filteredPdfs.length} Kanun, KHK ve CBK · ${ALL_QUESTIONS.length.toLocaleString("tr-TR")} soru ve soru-cevap kartları`
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap sm:flex-nowrap items-center gap-2 min-w-0",
				children: [subjectFilter !== "ALL" && onStartExam && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onStartExam({
						mode: "subject",
						subjectId: activeSubjectSpec.id,
						title: `${activeSubjectSpec.name} (${activeSubjectSpec.questionCount} Soru)`,
						durationMinutes: activeSubjectSpec.recommendedMinutes,
						showImmediateFeedback: true
					}),
					className: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 rounded-lg transition-colors cursor-pointer shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
						className: "w-3.5 h-3.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Testi Çöz (",
						activeSubjectSpec.questionCount,
						")"
					] })]
				}), !isNoPdfSubject && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full sm:w-64",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
						className: "w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "search",
						value: searchQuery,
						onChange: (e) => setSearchQuery(e.target.value),
						placeholder: "Kanun no veya adı ara...",
						"aria-label": "Mevzuat ara",
						className: "w-full pl-9 pr-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
					})]
				})]
			})]
		}), isNoPdfSubject ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [noPdfPackMeta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setNoPdfTab("testpacks"),
					className: `px-3 py-1.5 font-semibold rounded-lg cursor-pointer transition-colors ${noPdfTab === "testpacks" ? "bg-[#0F2942] dark:bg-sky-700 text-white" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
					children: "30 Akademik Test (600 Soru)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setNoPdfTab("cards"),
					className: `px-3 py-1.5 font-semibold rounded-lg cursor-pointer transition-colors ${noPdfTab === "cards" ? "bg-[#0F2942] dark:bg-sky-700 text-white" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
					children: [
						"Soru Kartları (",
						subjectCards.length,
						")"
					]
				})]
			}), noPdfPackMeta && noPdfTab === "testpacks" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestPackSectionContent, {
				heading: noPdfPackMeta.heading,
				subheading: noPdfPackMeta.subheading,
				packs: noPdfPackMeta.packs,
				lawCode: noPdfPackMeta.lawCode,
				subjectId: activeSubjectSpec.id,
				examTitlePrefix: noPdfPackMeta.examTitlePrefix,
				isProLocked,
				onOpenProModal,
				onStartExam
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlashcardsSection, {
				cards: subjectCards,
				heading: `${activeSubjectSpec.name} · ${subjectCards.length} Soru Kartı`,
				subheading: "Bu derste ayrı kanun PDF’i yer almaz; dersin tüm soru-cevap kartları aşağıdadır"
			})]
		}) : selectedPdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: stageRef,
			className: "max-w-4xl mx-auto space-y-3",
			children: [
				(rightMode === "cards" || rightMode === "summary") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleCloseStage,
						className: "inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] dark:text-sky-200 hover:underline underline-offset-4 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
							className: "w-3.5 h-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedPdf.hasPdf === false ? "Ekonomi Listesine Dön" : "Kanunlara Dön" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [rightMode === "cards" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 p-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setCardScope("law"),
								className: `px-2 py-1 font-semibold rounded-md cursor-pointer transition-colors ${cardScope === "law" ? "bg-[#0F2942] dark:bg-sky-700 text-white" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
								children: [
									selectedPdf.code,
									" (",
									selectedLawCards.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setCardScope("subject"),
								className: `px-2 py-1 font-semibold rounded-md cursor-pointer transition-colors ${cardScope === "subject" ? "bg-[#0F2942] dark:bg-sky-700 text-white" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
								children: [
									"Tümü (",
									subjectCards.length,
									")"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleCloseStage,
							"aria-label": "Açık paneli kapat",
							title: "Kapat",
							className: "inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/60 text-slate-700 dark:text-slate-200 hover:text-rose-700 dark:hover:text-rose-300 border border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "w-4 h-4",
								"aria-hidden": "true"
							})
						})]
					})]
				}),
				rightMode === "both" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [selectedPdf.hasPdf !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PdfViewer, {
						pdf: selectedPdf,
						heightClassName: "h-[440px] sm:h-[520px]",
						onClose: handleCloseStage
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlashcardsSection, {
						lockedLawCode: cardScope === "law" ? selectedPdf.code : void 0,
						cards: activeDeckCards,
						heading: cardScope === "subject" ? `${activeSubjectSpec.name} · ${subjectCards.length} Soru Kartı` : `${selectedPdf.code} · ${selectedLawCards.length} Soru Kartı`
					})]
				}),
				rightMode === "cards" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlashcardsSection, {
					lockedLawCode: cardScope === "law" ? selectedPdf.code : void 0,
					cards: activeDeckCards,
					heading: cardScope === "subject" ? `${activeSubjectSpec.name} · ${subjectCards.length} Soru Kartı` : `${selectedPdf.code} · ${selectedLawCards.length} Soru Kartı`
				}),
				rightMode === "summary" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LawSummaryPanel, {
					pdf: selectedPdf,
					onSwitchMode: setRightMode
				}),
				rightMode === "pdf" && (selectedPdf.hasPdf === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LawSummaryPanel, {
					pdf: selectedPdf,
					onSwitchMode: setRightMode
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PdfViewer, {
					pdf: selectedPdf,
					heightClassName: "h-[540px] sm:h-[680px]",
					onClose: handleCloseStage
				})),
				rightMode === "testpacks" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleCloseStage,
							className: "inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] dark:text-sky-200 hover:underline underline-offset-4 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
								className: "w-3.5 h-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Kanunlara Dön" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleCloseStage,
							"aria-label": "Kapat",
							className: "inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/60 text-slate-700 dark:text-slate-200 hover:text-rose-700 dark:hover:text-rose-300 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "w-4 h-4",
								"aria-hidden": "true"
							})
						})]
					}), (() => {
						if (selectedPdf?.code === "2709") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnayasaTestPacksSection, {
							initialScope: anayasaScope,
							isProLocked,
							onOpenProModal,
							onStartExam
						});
						if (selectedPdf?.code === "5442") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IlIdaresiTestPacksSection, {
							isProLocked,
							onOpenProModal,
							onStartExam
						});
						const activePacks = selectedPdf ? IDARI_YAPI_LAW_TEST_PACKS_BY_CODE[selectedPdf.code] ?? IDARE_LAW_TEST_PACKS_BY_CODE[selectedPdf.code] ?? MAHALLI_LAW_TEST_PACKS_BY_CODE[selectedPdf.code] ?? ANAYASA_LAW_TEST_PACKS_BY_CODE[selectedPdf.code] ?? DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE[selectedPdf.code] ?? EKONOMI_LAW_TEST_PACKS_BY_CODE[selectedPdf.code] : void 0;
						if (selectedPdf && activePacks) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LawTestPacksSection, {
							lawCode: selectedPdf.code,
							lawTitle: selectedPdf.title,
							subjectId: selectedPdf.subjectId,
							packs: activePacks,
							isProLocked,
							onOpenProModal,
							onStartExam
						});
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-center text-xs sm:text-sm text-slate-600 dark:text-slate-300",
							children: "Bu mevzuat için tanımlı test paketi bulunamadı."
						});
					})()]
				})
			]
		}) : showDemokratiklesmeKarma && subjectFilter === "demokratiklesme" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-4xl mx-auto space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: handleCloseStage,
					className: "inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] dark:text-sky-200 hover:underline underline-offset-4 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
						className: "w-3.5 h-3.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "İnsan Hakları Kanunlarına Dön" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: handleCloseStage,
					"aria-label": "Kapat",
					className: "inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/60 text-slate-700 dark:text-slate-200 hover:text-rose-700 dark:hover:text-rose-300 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
						className: "w-4 h-4",
						"aria-hidden": "true"
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestPackSectionContent, {
				heading: `İnsan Hakları Karma · ${DEMOKRATIKLESME_KARMA_TEST_PACKS.length} Özgün Test (600 Soru)`,
				subheading: "ÖSYM Kaymakamlık çıkmış sorularına paralel; 1982 Anayasası, AİHS/AİHM, BM sözleşmeleri, 6701 TİHEK, 6328 Kamu Denetçiliği, 4982, 3071, 5253 ve 6698 KVKK bütünleşik testler",
				packs: DEMOKRATIKLESME_KARMA_TEST_PACKS,
				lawCode: "demokratiklesme-karma",
				subjectId: "demokratiklesme",
				examTitlePrefix: "İnsan Hakları Karma",
				isProLocked,
				onOpenProModal,
				onStartExam
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [
				subjectFilter === "anayasa" && anayasa2709Pdf && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#F0F7FF] dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-wider text-[#0F2942] dark:text-sky-300",
								children: "Kaymakamlık Sınavı Paralelinde · Çapraz Kanun Çıkarımlı"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-base sm:text-lg font-bold text-[#0F2942] dark:text-sky-100",
								children: [
									"Anayasa Hukuku Karma · ",
									ANAYASA_KARMA_TEST_PACKS.length,
									" Özgün Test (400 Soru)"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-600 dark:text-slate-300",
								children: "2709 sayılı Anayasa merkezli; 584, 6216, 2820, 2839, 6271, CBK’lar, 5442, 5393, 4483 ve yargı kanunlarıyla bütünleşik testler"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handleSelectMode(anayasa2709Pdf, "testpacks", "karma"),
						className: "inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 rounded-lg transition-colors cursor-pointer shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
							className: "w-4 h-4 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Karma Testleri Aç (20 Test)" })]
					})]
				}),
				subjectFilter === "demokratiklesme" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#F0F7FF] dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-wider text-[#0F2942] dark:text-sky-300",
								children: "Kaymakamlık Sınavı Paralelinde · Ulusal ve Uluslararası İnsan Hakları"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-base sm:text-lg font-bold text-[#0F2942] dark:text-sky-100",
								children: [
									"İnsan Hakları Karma · ",
									DEMOKRATIKLESME_KARMA_TEST_PACKS.length,
									" Özgün Test (600 Soru)"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-600 dark:text-slate-300",
								children: "1982 Anayasası, AİHS/AİHM içtihatları, BM sistemleri ile 6701, 6328, 4982, 3071, 5253 ve 6698 sayılı kanunlarda her kanuna özel 20 akademik test ve bütünleşik Karma testler"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setShowDemokratiklesmeKarma(true);
							window.scrollTo({
								top: 0,
								behavior: "smooth"
							});
						},
						className: "inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 rounded-lg transition-colors cursor-pointer shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
							className: "w-4 h-4 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Karma Testleri Aç (",
							DEMOKRATIKLESME_KARMA_TEST_PACKS.length,
							" Test)"
						] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 items-start",
					children: filteredPdfs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-center col-span-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-slate-600 dark:text-slate-300",
							children: "Aramanızla eşleşen mevzuat PDF dosyası bulunamadı."
						})
					}) : filteredPdfs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LawCard, {
						pdf: item,
						isSelected: false,
						onSelectMode: handleSelectMode,
						onStartExam
					}, item.id))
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
							"aria-label": isProActive ? "Pro Aktif" : "Pro 899 TL",
							className: `inline-flex items-center justify-center gap-1 h-8 px-2 sm:px-2.5 rounded-lg border text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942] dark:focus-visible:outline-sky-400 ${isProActive ? "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800" : "bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-800/70"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, {
								className: "w-3.5 h-3.5 shrink-0",
								"aria-hidden": "true"
							}), isProActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Pro", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: " Aktif"
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "sm:hidden",
								children: ["Pro", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden min-[380px]:inline",
									children: " · 899₺"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Pro · 899 TL"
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
	const wrongQuestionIds = (0, import_react.useMemo)(() => {
		const map = {};
		Object.values(QUESTION_MAP).forEach((q) => {
			map[q.id] = q.correctIndex;
		});
		return collectWrongQuestionIds(savedResults, map);
	}, [savedResults]);
	const gygkSubjects = (0, import_react.useMemo)(() => SUBJECTS.filter((s) => s.category === "GYGK"), []);
	const alanSubjects = (0, import_react.useMemo)(() => SUBJECTS.filter((s) => s.category === "ALAN"), []);
	const renderSubjectBox = (subject) => {
		const Icon = SUBJECT_ICONS[subject.id];
		const theme = SUBJECT_THEMES[subject.id];
		const pdfCount = getPdfsBySubject(subject.id).length;
		const cardCount = getFlashcardsForSubject(subject.id).length;
		const totalQuestions = SUBJECT_QUESTION_COUNTS[subject.id] ?? 0;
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
						children: BASE_GENEL_DENEME_PACKS.map((pack, idx) => {
							const latestAttempt = savedResults.find((r) => r.mode === "full" && r.title.includes(pack.title));
							const packLocked = isProLocked && idx > 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									if (packLocked && onOpenProModal) {
										onOpenProModal(`${pack.title} ve tüm 20 tam deneme Makama Doğru Pro (899 TL / 6 Ay) kapsamındadır.`);
										return;
									}
									onStartExam({
										mode: "full",
										testPackId: pack.id,
										examTitlePrefix: "Genel Kaymakamlık Denemesi",
										title: `Genel Kaymakamlık Denemesi · ${pack.title} (${pack.questions.length} Soru)`,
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
		paragraphs: ["Makama Doğru, kullanıcılarından zorunlu üyelik oluşturmasını veya kimlik numarası paylaşmasını talep etmez. Platform üzerindeki ders özetleri, soru havuzu ve analiz araçları doğrudan tarayıcı üzerinden çalışır.", "Bize Ulaşın veya Hatalı Soru Bildir formları üzerinden gönderilen mesajlar yalnızca talebinizi iletmek amacıyla e-posta bildirimi olarak işlenir ve kendi cihazınızdaki kayıt defterinde saklanır; üçüncü taraf reklam ağlarıyla paylaşılmaz."]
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
		paragraphs: ["Platformdaki konu özetleri, karşılaştırmalı tablolar ve test soruları Kaymakamlık Sınavı hazırlık sürecine akademik destek sunmak amacıyla derlenmiştir. İçerikler resmî kurum görüşü, idari yorum veya hukuki danışmanlık niteliği taşımaz.", "Kanunlar, Cumhurbaşkanlığı Kararnameleri ve TBMM İçtüzüğü hükümlerinde zaman içinde Resmî Gazete ile yürürlüğe giren değişiklikler olabileceği için bağlayıcı mevzuat metinlerinde her zaman T.C. Cumhurbaşkanlığı Mevzuat Bilgi Sistemi ve Resmî Gazete esas alınmalıdır."]
	},
	{
		number: "04",
		icon: BookOpen,
		title: "Fikri Mülkiyet ve Kaynakça İlkeleri",
		paragraphs: ["Anayasa, kanun, kanun hükmünde kararname ve Cumhurbaşkanlığı Kararnamelerinin resmî metinleri kamuya açık mevzuat kaynağıdır. Platformda yer alan özgün soru kurguları, maddesel açıklamalar, ders özetleri ve arayüz tasarımı ise eğitim amaçlı derlenmiştir; ticari amaçla izinsiz çoğaltılamaz.", "Herhangi bir soruda mevzuat güncellemesi, yazım hatası veya cevap anahtarı uyumsuzluğu tespit etmeniz durumunda Hatalı Soru Bildir sayfası üzerinden kayıt oluşturabilirsiniz."]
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
// node_modules/@capgo/native-purchases/dist/esm/index.js
var NativePurchases = registerPlugin("NativePurchases", { web: () => __vitePreload(() => import("./web-CNifnWuv.js").then((m) => new m.NativePurchasesWeb()), []) });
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
			priceText: data.priceText || "899,00 TL",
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
				priceText: chosen.priceString || "899,00 TL",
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
	"Güncel 2027 mevzuat özetleri, PDF kanun kitaplığı ve soru-cevap kartları",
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
	const renewalPrice = storeProduct?.priceText || "899,00 TL";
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
// src/components/ReportQuestionPage.tsx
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
		const mod = await __vitePreload(() => import("./dist-B7u8o1YK.js").then((m) => /* @__PURE__ */ __toESM(m.default, 1)), __vite__mapDeps([0,1]));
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
			handleOpenProModal("Bu test / deneme Makama Doğru Pro (899 TL / 6 Ay) üyeliği ile açılır.");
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
					activeSection === "legislation" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LegislationLibraryPage, {
						initialSubjectFilter: legislationFilter,
						filterNonce: legislationNonce,
						isProLocked,
						onOpenProModal: handleOpenProModal,
						onStartExam: handleStartExam
					}),
					keepExamMounted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: activeSection === "exam" ? "block" : "hidden",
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
					}),
					activeSection === "analytics" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnalyticsPage, {
						savedResults,
						onClearHistory: handleClearHistory,
						onStartExam: handleStartExam
					}),
					activeSection === "contact" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactPage, { onNavigate: handleNavigate }),
					activeSection === "report" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportQuestionPage, {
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
					}),
					activeSection === "privacy" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrivacyLegalPage, { onNavigate: handleNavigate })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400",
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
export { WebPlugin as t };
