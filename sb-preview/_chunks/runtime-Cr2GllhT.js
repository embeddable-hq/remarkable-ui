import { n as __esmMin, r as __exportAll } from "./runtime-XrdeG17s.js";
import { dt as dedent, ft as init_esm } from "./runtime-BLmK_o6X.js";
import { E as instrument, It as init_client_logger, Lt as logger, Rt as once, a as definePreviewAddon, i as init_csf, w as init_instrumenter } from "./runtime-BDKcDDXX.js";
import { c as init_esm$1, d as init_matchers, f as matchers_exports, m as init_dom_esm, p as dom_esm_exports, u as userEvent$1 } from "./runtime-C62mQfpX.js";
import { a as JestChaiExpect, c as getState, d as createMockInstance, f as fn$1, h as spyOn$1, i as JestAsymmetricMatchers, l as init_dist, m as isMockFunction, o as JestExtend, p as init_dist$1, r as GLOBAL_EXPECT, s as customMatchers, u as setState } from "./runtime-DrcCqCxj.js";
import { a as use, i as init_chai, n as assert, o as utils_exports, r as expect$2, t as Assertion } from "./runtime-Ccjv7Z41.js";
//#region src/test/expect.ts
function createExpect() {
	use(JestExtend);
	use(JestChaiExpect);
	use(JestAsymmetricMatchers);
	use(JestAliases);
	const expect = ((value, message) => {
		const { assertionCalls } = getState(expect);
		setState({
			assertionCalls: assertionCalls + 1,
			soft: false
		}, expect);
		return expect$2(value, message);
	});
	Object.assign(expect, expect$2);
	expect.getState = () => getState(expect);
	expect.setState = (state) => setState(state, expect);
	expect.extend = (expects) => expect$2.extend(expect, expects);
	expect.soft = (...args) => {
		const assert = expect(...args);
		expect.setState({ soft: true });
		return assert;
	};
	expect.extend(customMatchers);
	expect.unreachable = (message) => {
		assert.fail(`expected${message ? ` "${message}" ` : " "}not to be reached`);
	};
	function assertions(expected) {
		const errorGen = () => /* @__PURE__ */ new Error(`expected number of assertions to be ${expected}, but got ${expect.getState().assertionCalls}`);
		if ("captureStackTrace" in Error && typeof Error.captureStackTrace === "function") Error.captureStackTrace(errorGen(), assertions);
		expect.setState({
			expectedAssertionsNumber: expected,
			expectedAssertionsNumberErrorGen: errorGen
		});
	}
	function hasAssertions() {
		const error = /* @__PURE__ */ new Error("expected any number of assertion, but got none");
		if ("captureStackTrace" in Error && typeof Error.captureStackTrace === "function") Error.captureStackTrace(error, hasAssertions);
		expect.setState({
			isExpectingAssertions: true,
			isExpectingAssertionsError: error
		});
	}
	setState({
		assertionCalls: 0,
		isExpectingAssertions: false,
		isExpectingAssertionsError: null,
		expectedAssertionsNumber: null,
		expectedAssertionsNumberErrorGen: null
	}, expect);
	utils_exports.addMethod(expect, "assertions", assertions);
	utils_exports.addMethod(expect, "hasAssertions", hasAssertions);
	expect.extend(matchers_exports);
	return expect;
}
var jestAliases, JestAliases, expect$1;
var init_expect = __esmMin((() => {
	init_matchers();
	init_dist();
	init_chai();
	jestAliases = {
		lastCalledWith: "toHaveBeenLastCalledWith",
		nthCalledWith: "toHaveBeenNthCalledWith",
		lastReturnedWith: "toHaveLastReturnedWith",
		nthReturnedWith: "toHaveNthReturnedWith"
	};
	JestAliases = (chai, utils) => {
		for (const [alias, matcher] of Object.entries(jestAliases)) utils.addMethod(chai.Assertion.prototype, alias, function(...args) {
			return chai.Assertion.prototype[matcher].apply(this, args);
		});
	};
	expect$1 = createExpect();
	// @vitest/expect expects this to be set
	Object.defineProperty(globalThis, GLOBAL_EXPECT, {
		value: expect$1,
		writable: true,
		configurable: true
	});
}));
//#endregion
//#region src/test/spy.ts
function onMockCall(callback) {
	listeners.add(callback);
	return () => void listeners.delete(callback);
}
function fn(implementation) {
	const mock = implementation ? fn$1(implementation) : fn$1();
	if (implementation?.name && !isMockFunction(implementation)) mock.mockName(implementation.name);
	mocks.add(mock);
	return reactiveMock(mock);
}
/** Every mock of storybook/test: `mocks`, and the member mocks of instances that are still alive. */
function forEachMock(callback) {
	mocks.forEach(callback);
	for (const ref of instanceMemberMocks) {
		const mock = ref.deref();
		if (mock) callback(mock);
		else instanceMemberMocks.delete(ref);
	}
}
/**
* `@vitest/spy` mocks the prototype members of an automocked class on every instance it constructs,
* past `__STORYBOOK_CREATE_MOCK_INSTANCE__`. (Their calls are also recorded on the mocks of the
* prototype members, which are reactive.) The class mock only lists its instances until its call
* history is cleared, so it registers their member mocks before every `mockClear()`, which
* `mockReset()`, `mockRestore()` and the helpers below call too.
*/
function registerInstanceMemberMocksOnClear(mock, memberNames) {
	const mockClear = mock.mockClear;
	mock.mockClear = function() {
		for (const instance of mock.mock.instances) for (const memberName of memberNames) {
			const member = instance?.[memberName];
			if (isMockFunction(member) && !registeredInstanceMemberMocks.has(member)) {
				registeredInstanceMemberMocks.add(member);
				instanceMemberMocks.add(new WeakRef(member));
			}
		}
		return mockClear.call(this);
	};
}
/**
* Notifies the `onMockCall` listeners on every call of the mock, before its implementation runs.
*
* `@vitest/spy` has no call hook, but records every call with `mock.mock.calls.push(args)` before
* invoking the implementation, and replaces the array on `mockClear()`. So every calls array gets
* a non-enumerable `push` that notifies the listeners. Unlike wrapping the mock function, this
* keeps the mock's identity, which `spyOn` relies on.
*/
function reactiveMock(mock) {
	if (reactiveMocks.has(mock)) return mock;
	reactiveMocks.add(mock);
	const state = mock.mock;
	const notifyOnPush = (calls) => {
		Object.defineProperty(calls, "push", {
			configurable: true,
			enumerable: false,
			writable: true,
			value(...newCalls) {
				const length = Array.prototype.push.apply(calls, newCalls);
				for (const args of newCalls) listeners.forEach((listener) => {
					try {
						listener(mock, args);
					} catch (error) {
						logger.error(error);
					}
				});
				return length;
			}
		});
		return calls;
	};
	let calls = notifyOnPush(state.calls);
	Object.defineProperty(state, "calls", {
		configurable: true,
		enumerable: true,
		get: () => calls,
		set: (newCalls) => {
			calls = notifyOnPush(newCalls);
		}
	});
	return mock;
}
/**
* Since Vitest 4, `mockReset()` also resets the name given with `mockName()`. Storybook names
* mocks (e.g. after their arg) to log their calls as actions, so the bulk helpers keep that name.
*/
function keepingMockName(spy, reset) {
	const name = spy.getMockName();
	reset();
	spy.mockName(name);
}
/**
* Calls [`.mockClear()`](https://vitest.dev/api/mock#mockclear) on every mocked function. This will
* only empty `.mock` state, it will not reset implementation.
*
* It is useful if you need to clean up mock between different assertions.
*/
function clearAllMocks() {
	forEachMock((spy) => spy.mockClear());
	moduleMockSpies.forEach((spy) => spy.mockClear());
}
/**
* Calls [`.mockReset()`](https://vitest.dev/api/mock#mockreset) on every mocked function. This will
* empty `.mock` state, reset "once" implementations and reset the implementation to the original
* one.
*
* This is useful when you want to completely reset a mock to the default state.
*/
function resetAllMocks() {
	forEachMock((spy) => keepingMockName(spy, () => spy.mockReset()));
	moduleMockSpies.forEach((spy) => keepingMockName(spy, () => spy.mockReset()));
}
/**
* Calls [`.mockRestore()`](https://vitest.dev/api/mock#mockrestore) on every mocked function. This
* will restore all original implementations.
*/
function restoreAllMocks() {
	forEachMock((spy) => keepingMockName(spy, () => spy.mockRestore()));
	moduleMockSpies.forEach((spy) => spy.mockClear());
}
function mocked(item, _options = {}) {
	return item;
}
var mocks, storybookGlobals, moduleMockSpies, listeners, spyOn, instanceMemberMocks, registeredInstanceMemberMocks, reactiveMocks;
var init_spy = __esmMin((() => {
	init_dist$1();
	init_client_logger();
	mocks = /* @__PURE__ */ new Set();
	storybookGlobals = globalThis;
	moduleMockSpies = storybookGlobals.__STORYBOOK_MODULE_MOCK_SPIES__ ??= /* @__PURE__ */ new Set();
	listeners = /* @__PURE__ */ new Set();
	spyOn = ((...args) => {
		const mock = spyOn$1(...args);
		mocks.add(mock);
		return reactiveMock(mock);
	});
	storybookGlobals.__STORYBOOK_CREATE_MOCK_INSTANCE__ = (options) => {
		const mock = createMockInstance({
			...options,
			resetToMockName: Boolean(options?.name)
		});
		mocks.add(mock);
		if (options?.prototypeMembers?.length) registerInstanceMemberMocksOnClear(mock, options.prototypeMembers);
		return reactiveMock(mock);
	};
	instanceMemberMocks = /* @__PURE__ */ new Set();
	registeredInstanceMemberMocks = /* @__PURE__ */ new WeakSet();
	reactiveMocks = /* @__PURE__ */ new WeakSet();
}));
//#endregion
//#region src/test/testing-library.ts
var testingLibrary, buildQueries, configure, createEvent, fireEvent, findAllByAltText, findAllByDisplayValue, findAllByLabelText, findAllByPlaceholderText, findAllByRole, findAllByTestId, findAllByText, findAllByTitle, findByAltText, findByDisplayValue, findByLabelText, findByPlaceholderText, findByRole, findByTestId, findByText, findByTitle, getAllByAltText, getAllByDisplayValue, getAllByLabelText, getAllByPlaceholderText, getAllByRole, getAllByTestId, getAllByText, getAllByTitle, getByAltText, getByDisplayValue, getByLabelText, getByPlaceholderText, getByRole, getByTestId, getByText, getByTitle, getConfig, getDefaultNormalizer, getElementError, getNodeText, getQueriesForElement, getRoles, getSuggestedQuery, isInaccessible, logDOM, logRoles, prettyDOM, queries, queryAllByAltText, queryAllByAttribute, queryAllByDisplayValue, queryAllByLabelText, queryAllByPlaceholderText, queryAllByRole, queryAllByTestId, queryAllByText, queryAllByTitle, queryByAltText, queryByAttribute, queryByDisplayValue, queryByLabelText, queryByPlaceholderText, queryByRole, queryByTestId, queryByText, queryByTitle, queryHelpers, screen, waitFor, waitForElementToBeRemoved, within, prettyFormat, uninstrumentedUserEvent, userEvent;
var init_testing_library = __esmMin((() => {
	init_dom_esm();
	init_esm$1();
	init_client_logger();
	init_instrumenter();
	init_esm();
	testingLibrary = instrument({ ...dom_esm_exports }, {
		getKeys: (obj) => Object.keys(obj).filter((key) => key !== "eventWrapper"),
		intercept: (method, path) => path[0] === "fireEvent" || method.startsWith("find") || method.startsWith("waitFor")
	});
	testingLibrary.screen = new Proxy(testingLibrary.screen, { get(target, prop, receiver) {
		if (typeof window !== "undefined" && globalThis.location?.href?.includes("viewMode=docs")) once.warn(dedent`
        You are using Testing Library's \`screen\` object while the story is rendered in docs mode. This will likely lead to issues, as multiple stories are rendered in the same page and therefore screen will potentially find multiple elements. Use the \`canvas\` utility from the story context instead, which will scope the queries to each story's canvas.

        More info: https://storybook.js.org/docs/writing-tests/interaction-testing?ref=error#querying-the-canvas
      `);
		return Reflect.get(target, prop, receiver);
	} });
	({buildQueries, configure, createEvent, fireEvent, findAllByAltText, findAllByDisplayValue, findAllByLabelText, findAllByPlaceholderText, findAllByRole, findAllByTestId, findAllByText, findAllByTitle, findByAltText, findByDisplayValue, findByLabelText, findByPlaceholderText, findByRole, findByTestId, findByText, findByTitle, getAllByAltText, getAllByDisplayValue, getAllByLabelText, getAllByPlaceholderText, getAllByRole, getAllByTestId, getAllByText, getAllByTitle, getByAltText, getByDisplayValue, getByLabelText, getByPlaceholderText, getByRole, getByTestId, getByText, getByTitle, getConfig, getDefaultNormalizer, getElementError, getNodeText, getQueriesForElement, getRoles, getSuggestedQuery, isInaccessible, logDOM, logRoles, prettyDOM, queries, queryAllByAltText, queryAllByAttribute, queryAllByDisplayValue, queryAllByLabelText, queryAllByPlaceholderText, queryAllByRole, queryAllByTestId, queryAllByText, queryAllByTitle, queryByAltText, queryByAttribute, queryByDisplayValue, queryByLabelText, queryByPlaceholderText, queryByRole, queryByTestId, queryByText, queryByTitle, queryHelpers, screen, waitFor, waitForElementToBeRemoved, within, prettyFormat} = testingLibrary);
	uninstrumentedUserEvent = userEvent$1;
	({userEvent} = instrument({ userEvent: userEvent$1 }, {
		intercept: true,
		getKeys: (obj) => Object.keys(obj).filter((key) => key !== "eventWrapper")
	}));
}));
//#endregion
//#region src/test/index.ts
var test_exports = /* @__PURE__ */ __exportAll({
	buildQueries: () => buildQueries,
	clearAllMocks: () => clearAllMocks,
	configure: () => configure,
	createEvent: () => createEvent,
	expect: () => expect,
	findAllByAltText: () => findAllByAltText,
	findAllByDisplayValue: () => findAllByDisplayValue,
	findAllByLabelText: () => findAllByLabelText,
	findAllByPlaceholderText: () => findAllByPlaceholderText,
	findAllByRole: () => findAllByRole,
	findAllByTestId: () => findAllByTestId,
	findAllByText: () => findAllByText,
	findAllByTitle: () => findAllByTitle,
	findByAltText: () => findByAltText,
	findByDisplayValue: () => findByDisplayValue,
	findByLabelText: () => findByLabelText,
	findByPlaceholderText: () => findByPlaceholderText,
	findByRole: () => findByRole,
	findByTestId: () => findByTestId,
	findByText: () => findByText,
	findByTitle: () => findByTitle,
	fireEvent: () => fireEvent,
	fn: () => fn,
	getAllByAltText: () => getAllByAltText,
	getAllByDisplayValue: () => getAllByDisplayValue,
	getAllByLabelText: () => getAllByLabelText,
	getAllByPlaceholderText: () => getAllByPlaceholderText,
	getAllByRole: () => getAllByRole,
	getAllByTestId: () => getAllByTestId,
	getAllByText: () => getAllByText,
	getAllByTitle: () => getAllByTitle,
	getByAltText: () => getByAltText,
	getByDisplayValue: () => getByDisplayValue,
	getByLabelText: () => getByLabelText,
	getByPlaceholderText: () => getByPlaceholderText,
	getByRole: () => getByRole,
	getByTestId: () => getByTestId,
	getByText: () => getByText,
	getByTitle: () => getByTitle,
	getConfig: () => getConfig,
	getDefaultNormalizer: () => getDefaultNormalizer,
	getElementError: () => getElementError,
	getNodeText: () => getNodeText,
	getQueriesForElement: () => getQueriesForElement,
	getRoles: () => getRoles,
	getSuggestedQuery: () => getSuggestedQuery,
	isInaccessible: () => isInaccessible,
	isMockFunction: () => isMockFunction,
	logDOM: () => logDOM,
	logRoles: () => logRoles,
	mocked: () => mocked,
	mocks: () => mocks,
	onMockCall: () => onMockCall,
	prettyDOM: () => prettyDOM,
	prettyFormat: () => prettyFormat,
	queries: () => queries,
	queryAllByAltText: () => queryAllByAltText,
	queryAllByAttribute: () => queryAllByAttribute,
	queryAllByDisplayValue: () => queryAllByDisplayValue,
	queryAllByLabelText: () => queryAllByLabelText,
	queryAllByPlaceholderText: () => queryAllByPlaceholderText,
	queryAllByRole: () => queryAllByRole,
	queryAllByTestId: () => queryAllByTestId,
	queryAllByText: () => queryAllByText,
	queryAllByTitle: () => queryAllByTitle,
	queryByAltText: () => queryByAltText,
	queryByAttribute: () => queryByAttribute,
	queryByDisplayValue: () => queryByDisplayValue,
	queryByLabelText: () => queryByLabelText,
	queryByPlaceholderText: () => queryByPlaceholderText,
	queryByRole: () => queryByRole,
	queryByTestId: () => queryByTestId,
	queryByText: () => queryByText,
	queryByTitle: () => queryByTitle,
	queryHelpers: () => queryHelpers,
	resetAllMocks: () => resetAllMocks,
	restoreAllMocks: () => restoreAllMocks,
	sb: () => sb,
	screen: () => screen,
	spyOn: () => spyOn,
	uninstrumentedUserEvent: () => uninstrumentedUserEvent,
	userEvent: () => userEvent,
	waitFor: () => waitFor,
	waitForElementToBeRemoved: () => waitForElementToBeRemoved,
	within: () => within
});
function getChaiAssertionKeys(obj, depth) {
	return [...Object.keys(Object.getPrototypeOf(obj)).filter((key) => !chaiAssertionPrivateApi.includes(key)), ...["not"].slice(depth / 3)];
}
function getObjectKeys(obj) {
	return Object.keys(obj).filter((key) => key !== "any");
}
function getKeys(obj, depth) {
	if ("constructor" in obj && obj.constructor === Assertion) return getChaiAssertionKeys(obj, depth);
	return getObjectKeys(obj);
}
var chaiAssertionPrivateApi, expect, sb;
var init_test = __esmMin((() => {
	init_instrumenter();
	init_chai();
	init_expect();
	init_spy();
	init_testing_library();
	chaiAssertionPrivateApi = [
		"assert",
		"__methods",
		"__flags",
		"_obj"
	];
	({expect} = instrument({ expect: expect$1 }, {
		getKeys,
		mutate: true,
		intercept: (method) => method !== "expect"
	}));
	sb = { mock: () => {} };
}));
//#endregion
//#region src/test/preview.ts
var resetAllMocksLoader, traverseArgs, nameSpiesAndWrapActionsInSpies, focusGuarded, guardFocusWithoutBrowsingContext, enhanceContext, preview_default;
var init_preview = __esmMin((() => {
	init_csf();
	init_instrumenter();
	init_test();
	resetAllMocksLoader = ({ parameters }) => {
		if (parameters?.test?.mockReset === true) resetAllMocks();
		else if (parameters?.test?.clearMocks === true) clearAllMocks();
		else if (parameters?.test?.restoreMocks !== false) restoreAllMocks();
	};
	traverseArgs = (value, depth = 0, key) => {
		if (depth > 5) return value;
		if (value == null) return value;
		if (isMockFunction(value)) {
			if (key) value.mockName(key);
			return value;
		}
		if (typeof value === "function" && "isAction" in value && value.isAction && !("implicit" in value && value.implicit)) {
			const mock = fn(value);
			if (key) mock.mockName(key);
			return mock;
		}
		if (Array.isArray(value)) {
			depth++;
			for (let i = 0; i < value.length; i++) if (Object.getOwnPropertyDescriptor(value, i)?.writable) value[i] = traverseArgs(value[i], depth);
			return value;
		}
		if (typeof value === "object" && value.constructor === Object) {
			depth++;
			for (const [k, v] of Object.entries(value)) if (Object.getOwnPropertyDescriptor(value, k)?.writable) value[k] = traverseArgs(v, depth, k);
			return value;
		}
		return value;
	};
	nameSpiesAndWrapActionsInSpies = ({ initialArgs }) => {
		traverseArgs(initialArgs);
	};
	focusGuarded = false;
	guardFocusWithoutBrowsingContext = () => {
		if (focusGuarded) return;
		const focus = HTMLElement.prototype.focus;
		HTMLElement.prototype.focus = function(options) {
			if (!this.ownerDocument?.defaultView) return;
			return focus.call(this, options);
		};
		focusGuarded = true;
	};
	enhanceContext = async (context) => {
		if (globalThis.HTMLElement && context.canvasElement instanceof globalThis.HTMLElement) context.canvas = within(context.canvasElement);
		try {
			if (globalThis.document && globalThis.HTMLElement) {
				const { navigator } = globalThis.window;
				const clipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, "clipboard");
				context.userEvent = instrument({ userEvent: uninstrumentedUserEvent.setup() }, {
					intercept: true,
					getKeys: (obj) => Object.keys(obj).filter((key) => key !== "eventWrapper")
				}).userEvent;
				if (clipboardDescriptor) Object.defineProperty(navigator, "clipboard", clipboardDescriptor);
				else Reflect.deleteProperty(navigator, "clipboard");
				guardFocusWithoutBrowsingContext();
			}
		} catch {}
	};
	preview_default = () => definePreviewAddon({ loaders: [
		resetAllMocksLoader,
		nameSpiesAndWrapActionsInSpies,
		enhanceContext
	] });
}));
//#endregion
export { init_spy as a, test_exports as i, preview_default as n, onMockCall as o, init_test as r, init_preview as t };
