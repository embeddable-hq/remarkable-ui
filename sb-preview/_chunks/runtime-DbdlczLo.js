import { n as __esmMin, r as __exportAll } from "./runtime-XrdeG17s.js";
import { C as REVIEW_EVENTS, D as NON_AGGREGATED_STATUS_TYPE_IDS, E as CHANGE_DETECTION_STATUS_TYPE_ID, O as REVIEW_STATUS_TYPE_ID, T as init_events, k as init_status_store, w as REVIEW_NAMESPACE } from "./runtime-DUcbLRUA.js";
import { a as definePreviewAddon, i as init_csf$1 } from "./runtime-BDKcDDXX.js";
//#region src/types/modules/csf.ts
var init_csf = __esmMin((() => {}));
//#endregion
//#region src/types/modules/addons.ts
var Addon_TypesEnum;
var init_addons = __esmMin((() => {
	Addon_TypesEnum = /* @__PURE__ */ function(Addon_TypesEnum) {
		/** This adds panels to the addons side panel. */
		Addon_TypesEnum["PANEL"] = "panel";
		/** This adds items in the toolbar above the canvas - on the left side. */
		Addon_TypesEnum["TOOL"] = "tool";
		/** This adds items in the toolbar above the canvas - on the right side. */
		Addon_TypesEnum["TOOLEXTRA"] = "toolextra";
		/**
		* This adds wrapper components around the canvas/iframe component storybook renders.
		*
		* @unstable this API is not stable yet, and is likely to change in 8.0.
		*/
		Addon_TypesEnum["PREVIEW"] = "preview";
		/**
		* This adds pages that render instead of the canvas.
		*
		* @unstable
		*/
		Addon_TypesEnum["experimental_PAGE"] = "page";
		/** This adds items to the Testing Module in the sidebar. */
		Addon_TypesEnum["experimental_TEST_PROVIDER"] = "test-provider";
		return Addon_TypesEnum;
	}({});
}));
//#endregion
//#region src/types/modules/story.ts
var init_story = __esmMin((() => {}));
//#endregion
//#region src/types/modules/core-common.ts
var init_core_common = __esmMin((() => {}));
//#endregion
//#region src/types/modules/builder.ts
var init_builder = __esmMin((() => {}));
//#endregion
//#region src/types/modules/api.ts
var init_api = __esmMin((() => {}));
//#endregion
//#region src/types/modules/docs.ts
var init_docs = __esmMin((() => {}));
//#endregion
//#region src/types/modules/api-stories.ts
var init_api_stories = __esmMin((() => {}));
//#endregion
//#region src/types/modules/indexer.ts
var init_indexer = __esmMin((() => {}));
//#endregion
//#region src/types/modules/composedStory.ts
var init_composedStory = __esmMin((() => {}));
//#endregion
//#region src/types/modules/channelApi.ts
var init_channelApi = __esmMin((() => {}));
//#endregion
//#region src/types/modules/frameworks.ts
var SupportedFramework;
var init_frameworks = __esmMin((() => {
	SupportedFramework = /* @__PURE__ */ function(SupportedFramework) {
		SupportedFramework["ANGULAR"] = "angular";
		SupportedFramework["ANGULAR_VITE"] = "angular-vite";
		SupportedFramework["EMBER"] = "ember";
		SupportedFramework["HTML_VITE"] = "html-vite";
		SupportedFramework["NEXTJS"] = "nextjs";
		SupportedFramework["NEXTJS_VITE"] = "nextjs-vite";
		SupportedFramework["PREACT_VITE"] = "preact-vite";
		SupportedFramework["REACT_NATIVE_WEB_VITE"] = "react-native-web-vite";
		SupportedFramework["REACT_VITE"] = "react-vite";
		SupportedFramework["REACT_WEBPACK5"] = "react-webpack5";
		SupportedFramework["SERVER_WEBPACK5"] = "server-webpack5";
		SupportedFramework["SVELTE_VITE"] = "svelte-vite";
		SupportedFramework["SVELTEKIT"] = "sveltekit";
		SupportedFramework["TANSTACK_REACT"] = "tanstack-react";
		SupportedFramework["VUE3_VITE"] = "vue3-vite";
		SupportedFramework["WEB_COMPONENTS_VITE"] = "web-components-vite";
		SupportedFramework["ANALOG"] = "analog";
		SupportedFramework["ASTRO"] = "astro";
		SupportedFramework["HTML_RSBUILD"] = "html-rsbuild";
		SupportedFramework["NUXT"] = "nuxt";
		SupportedFramework["QWIK"] = "qwik";
		SupportedFramework["REACT_RSBUILD"] = "react-rsbuild";
		SupportedFramework["SOLID"] = "solid";
		SupportedFramework["VUE3_RSBUILD"] = "vue3-rsbuild";
		SupportedFramework["WEB_COMPONENTS_RSBUILD"] = "web-components-rsbuild";
		return SupportedFramework;
	}({});
}));
//#endregion
//#region src/types/modules/renderers.ts
var SupportedRenderer;
var init_renderers = __esmMin((() => {
	SupportedRenderer = /* @__PURE__ */ function(SupportedRenderer) {
		SupportedRenderer["REACT"] = "react";
		SupportedRenderer["REACT_NATIVE"] = "react-native";
		SupportedRenderer["VUE3"] = "vue3";
		SupportedRenderer["ANGULAR"] = "angular";
		SupportedRenderer["EMBER"] = "ember";
		SupportedRenderer["PREACT"] = "preact";
		SupportedRenderer["SVELTE"] = "svelte";
		SupportedRenderer["QWIK"] = "qwik";
		SupportedRenderer["HTML"] = "html";
		SupportedRenderer["WEB_COMPONENTS"] = "web-components";
		SupportedRenderer["SERVER"] = "server";
		SupportedRenderer["SOLID"] = "solid";
		SupportedRenderer["NUXT"] = "nuxt";
		SupportedRenderer["ASTRO"] = "astro";
		return SupportedRenderer;
	}({});
}));
//#endregion
//#region src/types/modules/status.ts
var init_status = __esmMin((() => {
	init_status_store();
}));
//#endregion
//#region src/types/modules/review.ts
var init_review = __esmMin((() => {
	init_events();
}));
//#endregion
//#region src/types/modules/test-provider.ts
var init_test_provider = __esmMin((() => {}));
//#endregion
//#region src/types/modules/universal-store.ts
var init_universal_store = __esmMin((() => {}));
//#endregion
//#region src/types/modules/webpack.ts
var CoreWebpackCompiler;
var init_webpack = __esmMin((() => {
	CoreWebpackCompiler = /* @__PURE__ */ function(CoreWebpackCompiler) {
		CoreWebpackCompiler["Babel"] = "babel";
		CoreWebpackCompiler["SWC"] = "swc";
		return CoreWebpackCompiler;
	}({});
}));
//#endregion
//#region src/types/modules/builders.ts
var SupportedBuilder;
var init_builders = __esmMin((() => {
	SupportedBuilder = /* @__PURE__ */ function(SupportedBuilder) {
		SupportedBuilder["WEBPACK5"] = "webpack5";
		SupportedBuilder["VITE"] = "vite";
		SupportedBuilder["RSBUILD"] = "rsbuild";
		return SupportedBuilder;
	}({});
}));
//#endregion
//#region src/types/modules/features.ts
var Feature;
var init_features = __esmMin((() => {
	Feature = /* @__PURE__ */ function(Feature) {
		Feature["DOCS"] = "docs";
		Feature["TEST"] = "test";
		Feature["ONBOARDING"] = "onboarding";
		Feature["A11Y"] = "a11y";
		Feature["AI"] = "ai";
		return Feature;
	}({});
}));
//#endregion
//#region src/types/modules/languages.ts
var SupportedLanguage;
var init_languages = __esmMin((() => {
	SupportedLanguage = /* @__PURE__ */ function(SupportedLanguage) {
		SupportedLanguage["JAVASCRIPT"] = "javascript";
		SupportedLanguage["TYPESCRIPT"] = "typescript";
		return SupportedLanguage;
	}({});
}));
//#endregion
//#region src/types/index.ts
var types_exports = /* @__PURE__ */ __exportAll({
	Addon_TypesEnum: () => Addon_TypesEnum,
	CHANGE_DETECTION_STATUS_TYPE_ID: () => CHANGE_DETECTION_STATUS_TYPE_ID,
	CoreWebpackCompiler: () => CoreWebpackCompiler,
	Feature: () => Feature,
	NON_AGGREGATED_STATUS_TYPE_IDS: () => NON_AGGREGATED_STATUS_TYPE_IDS,
	REVIEW_EVENTS: () => REVIEW_EVENTS,
	REVIEW_NAMESPACE: () => REVIEW_NAMESPACE,
	REVIEW_STATUS_TYPE_ID: () => REVIEW_STATUS_TYPE_ID,
	SupportedBuilder: () => SupportedBuilder,
	SupportedFramework: () => SupportedFramework,
	SupportedLanguage: () => SupportedLanguage,
	SupportedRenderer: () => SupportedRenderer
});
var init_types = __esmMin((() => {
	init_csf();
	init_addons();
	init_story();
	init_core_common();
	init_builder();
	init_api();
	init_docs();
	init_api_stories();
	init_indexer();
	init_composedStory();
	init_channelApi();
	init_frameworks();
	init_renderers();
	init_status();
	init_review();
	init_test_provider();
	init_universal_store();
	init_webpack();
	init_builders();
	init_features();
	init_languages();
})), ADDON_ID, PARAM_KEY, RESPONSIVE_VIEWPORT_VALUE;
var init_constants = __esmMin((() => {
	ADDON_ID = "storybook/viewport";
	PARAM_KEY = "viewport";
	`${ADDON_ID}`;
	`${ADDON_ID}`;
	RESPONSIVE_VIEWPORT_VALUE = "100pct-100pct";
}));
//#endregion
//#region src/viewport/preview.ts
var initialGlobals, preview_default;
var init_preview = __esmMin((() => {
	init_csf$1();
	init_constants();
	initialGlobals = { [PARAM_KEY]: {
		value: void 0,
		isRotated: false
	} };
	preview_default = () => definePreviewAddon({ initialGlobals });
}));
//#endregion
//#region src/viewport/defaults.ts
var MINIMAL_VIEWPORTS;
var init_defaults = __esmMin((() => {
	MINIMAL_VIEWPORTS = {
		mobile1: {
			name: "Small mobile",
			styles: {
				height: "568px",
				width: "320px"
			},
			type: "mobile"
		},
		mobile2: {
			name: "Large mobile",
			styles: {
				height: "896px",
				width: "414px"
			},
			type: "mobile"
		},
		tablet: {
			name: "Tablet",
			styles: {
				height: "1112px",
				width: "834px"
			},
			type: "tablet"
		},
		desktop: {
			name: "Desktop",
			styles: {
				height: "1024px",
				width: "1280px"
			},
			type: "desktop"
		}
	};
})), URL_VALUE_PATTERN, normalizeGlobal, resolveViewport, toViewportPixels, toResolvedViewportDimensions;
var init_resolveViewport = __esmMin((() => {
	init_constants();
	URL_VALUE_PATTERN = /^([0-9]{1,4})([a-z]{0,4})-([0-9]{1,4})([a-z]{0,4})$/;
	normalizeGlobal = (value, defaultIsRotated) => typeof value === "string" ? {
		value,
		isRotated: defaultIsRotated
	} : {
		value: value?.value,
		isRotated: value?.isRotated ?? defaultIsRotated
	};
	resolveViewport = ({ globals, storyGlobals, userGlobals, options, lastSelectedOption, disable = false, viewMode }) => {
		if (viewMode !== "story") return {
			name: "Responsive",
			type: "desktop",
			width: "100%",
			height: "100%",
			value: RESPONSIVE_VIEWPORT_VALUE,
			option: void 0,
			isCustom: false,
			isDefault: true,
			isLocked: true,
			isRotated: false
		};
		const global = normalizeGlobal(globals?.[PARAM_KEY]);
		const userGlobal = normalizeGlobal(userGlobals?.[PARAM_KEY]);
		const storyGlobal = normalizeGlobal(storyGlobals?.[PARAM_KEY]);
		const storyHasViewport = PARAM_KEY in storyGlobals;
		const primaryGlobal = storyHasViewport ? storyGlobal : userGlobal;
		const secondaryGlobal = storyHasViewport ? userGlobal : storyGlobal;
		const value = primaryGlobal?.value ?? secondaryGlobal?.value ?? global?.value;
		const isRotated = primaryGlobal?.isRotated ?? secondaryGlobal?.isRotated ?? global?.isRotated ?? false;
		const keys = Object.keys(options);
		const isLocked = disable || "viewport" in storyGlobals || !keys.length;
		const [match, vx, ux, vy, uy] = value?.match(URL_VALUE_PATTERN) || [];
		if (match) {
			const x = ux && ux !== "px" ? vx : Math.max(Number(vx), 40);
			const y = uy && uy !== "px" ? vy : Math.max(Number(vy), 40);
			const width = `${x}${ux === "pct" ? "%" : ux || "px"}`;
			const height = `${y}${uy === "pct" ? "%" : uy || "px"}`;
			const selection = lastSelectedOption ? options[lastSelectedOption] : void 0;
			return {
				name: selection?.name ?? "Custom",
				type: selection?.type ?? "other",
				width: isRotated ? height : width,
				height: isRotated ? width : height,
				value: match,
				option: void 0,
				isCustom: true,
				isDefault: false,
				isLocked,
				isRotated
			};
		}
		if (value && keys.length) {
			const { name, styles, type = "other" } = options[value] ?? options[keys[0]];
			return {
				name,
				type,
				width: isRotated ? styles.height : styles.width,
				height: isRotated ? styles.width : styles.height,
				value,
				option: value,
				isCustom: false,
				isDefault: false,
				isLocked,
				isRotated
			};
		}
		return {
			name: "Responsive",
			type: "desktop",
			width: "100%",
			height: "100%",
			value: RESPONSIVE_VIEWPORT_VALUE,
			option: void 0,
			isCustom: false,
			isDefault: true,
			isLocked,
			isRotated: false
		};
	};
	toViewportPixels = (dimension, reference) => {
		const pxMatch = dimension.match(/^(\d+(?:\.\d+)?)px$/);
		if (pxMatch) return Math.round(Number(pxMatch[1]));
		const percentMatch = dimension.match(/^(\d+(?:\.\d+)?)%$/);
		if (percentMatch) return Math.round(reference * Number(percentMatch[1]) / 100);
	};
	toResolvedViewportDimensions = (viewport, reference) => ({
		name: viewport.name,
		value: viewport.value,
		width: toViewportPixels(viewport.width, reference.width),
		height: toViewportPixels(viewport.height, reference.height)
	});
}));
//#endregion
export { init_defaults as a, PARAM_KEY as c, types_exports as d, MINIMAL_VIEWPORTS as i, init_constants as l, resolveViewport as n, init_preview as o, toResolvedViewportDimensions as r, preview_default as s, init_resolveViewport as t, init_types as u };
