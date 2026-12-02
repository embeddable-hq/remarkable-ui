import { n as __esmMin } from "./runtime-XrdeG17s.js";
//#region src/storybook-error.ts
function parseErrorCode({ code, category }) {
	return `SB_${category}_${String(code).padStart(4, "0")}`;
}
function appendErrorRef(url) {
	if (/^(?!.*storybook\.js\.org)|[?&]ref=error\b/.test(url)) return url;
	try {
		const urlObj = new URL(url);
		urlObj.searchParams.set("ref", "error");
		return urlObj.toString();
	} catch {
		return url;
	}
}
var StorybookError;
var init_storybook_error = __esmMin((() => {
	StorybookError = class StorybookError extends Error {
		get fullErrorCode() {
			return parseErrorCode({
				code: this.code,
				category: this.category
			});
		}
		/** Overrides the default `Error.name` property in the format: SB_<CATEGORY>_<CODE>. */
		get name() {
			const errorName = this._name || this.constructor.name;
			return `${this.fullErrorCode} (${errorName})`;
		}
		set name(name) {
			this._name = name;
		}
		constructor(props) {
			super(StorybookError.getFullMessage(props), props.cause === void 0 ? void 0 : { cause: props.cause });
			this.data = {};
			this.fromStorybook = true;
			this.isHandledError = false;
			this.subErrors = [];
			this.category = props.category;
			this.documentation = props.documentation ?? false;
			this.code = props.code;
			this.isHandledError = props.isHandledError ?? false;
			this.agentFacing = props.agentFacing ?? false;
			this.name = props.name;
			this.subErrors = props.subErrors ?? [];
		}
		/** Generates the error message along with additional documentation link (if applicable). */
		static getFullMessage({ documentation, code, category, message }) {
			let page;
			if (documentation === true) page = `https://storybook.js.org/error/${parseErrorCode({
				code,
				category
			})}?ref=error`;
			else if (typeof documentation === "string") page = appendErrorRef(documentation);
			else if (Array.isArray(documentation)) page = `\n${documentation.map((doc) => `\t- ${appendErrorRef(doc)}`).join("\n")}`;
			return `${message}${page != null ? `\n\nMore info: ${page}\n` : ""}`;
		}
	};
}));
//#endregion
export { init_storybook_error as n, StorybookError as t };
