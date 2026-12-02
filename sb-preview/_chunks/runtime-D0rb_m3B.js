import { a as __toESM, n as __esmMin, r as __exportAll } from "./runtime-XrdeG17s.js";
import { $ as pickBy, X as require_memoizerific, Y as isEqual, Z as init_object, a as stringify, at as init_tiny_invariant, dt as dedent, ft as init_esm, ot as invariant, q as init_predicate, r as init_main$1, rt as isPlainObject, s as parse, tt as mapValues } from "./runtime-BLmK_o6X.js";
import { S as init_tags, _ as init_preview, a as init_story_index_filters, b as isReduceMotionEnabled, c as sortStoriesV7, d as userOrAutoTitleFromSpecifier, g as getService, i as init_iframe_resize, l as init_autoTitle, o as isMdxEntry, r as iframeResizeViewportsEqual, s as init_sortStories, t as IFRAME_RESIZE_CONTEXT, u as userOrAutoTitle, v as registerService, x as Tag, y as init_is_reduced_motion_enabled } from "./runtime-DUcbLRUA.js";
import { $ as CURRENT_STORY_WAS_SET, At as UPDATE_QUERY_PARAMS, Ct as STORY_RENDER_PHASE_CHANGED, D as includeConditionalArg, Dt as TELEMETRY_ERROR, Et as STORY_UNCHANGED, F as isExportStory, Ft as deprecate, G as ensureChannel, H as channels_exports, I as storyNameFromExport, It as init_client_logger, J as installNoopChannel, K as getChannel, L as init_mock_channel, Lt as logger, M as toId, Mt as core_events_exports, N as toTestId, Nt as init_core_events, Ot as UNHANDLED_ERRORS_WHILE_PLAYING, Pt as client_logger_exports, Q as CONFIG_ERROR, R as mockChannel, Rt as once, St as STORY_RENDERED, Tt as STORY_THREW_EXCEPTION, U as init_channels, W as clearChannel, X as ARGTYPES_INFO_REQUEST, Y as setChannel, Z as ARGTYPES_INFO_RESPONSE, _ as SNIPPET_RENDERED, _t as STORY_FINISHED, at as MANAGER_INERT_ATTRIBUTE_CHANGED, bt as STORY_MISSING, c as isMeta, ct as PRELOAD_ENTRIES, d as hasCoreAnnotations, dt as RESET_STORY_ARGS, et as DOCS_PREPARED, ft as SET_CURRENT_STORY, gt as STORY_ERRORED, ht as STORY_CHANGED, i as init_csf$1, it as GLOBALS_UPDATED, j as sanitize, jt as UPDATE_STORY_ARGS, k as combineTags, kt as UPDATE_GLOBALS, l as isStory, lt as PREVIEW_INITIALIZED, mt as STORY_ARGS_UPDATED, n as init_actions, nt as FORCE_REMOUNT, o as getStoryChildren, ot as NAVIGATE_URL, p as markAsComposedWithCoreAnnotations, pt as SET_GLOBALS, q as init_channel_slot, r as init_docs_tools, rt as FORCE_RE_RENDER, st as PLAY_FUNCTION_THREW_EXCEPTION, t as actions_exports, tt as DOCS_RENDERED, u as getCoreAnnotations, ut as PREVIEW_KEYDOWN, vt as STORY_HOT_UPDATED, wt as STORY_SPECIFIED, xt as STORY_PREPARED, yt as STORY_INDEX_INVALIDATED } from "./runtime-BDKcDDXX.js";
import { n as init_storybook_error, t as StorybookError } from "./runtime-_db_3yLC.js";
import { a as init_defaults, c as PARAM_KEY, d as types_exports, i as MINIMAL_VIEWPORTS, l as init_constants, n as resolveViewport, r as toResolvedViewportDimensions, t as init_resolveViewport, u as init_types } from "./runtime-DbdlczLo.js";
import { n as require_ansi_to_html, t as require_browser_dtector_umd_min } from "./runtime-DrcCqCxj.js";
import { i as test_exports, r as init_test } from "./runtime-Cr2GllhT.js";
//#region src/preview-errors.ts
var preview_errors_exports = /* @__PURE__ */ __exportAll({
	ArgTypesRemovedFromStoryContextError: () => ArgTypesRemovedFromStoryContextError,
	CalledExtractOnStoreError: () => CalledExtractOnStoreError,
	CalledPreviewMethodBeforeInitializationError: () => CalledPreviewMethodBeforeInitializationError,
	Category: () => Category,
	ElementA11yParameterError: () => ElementA11yParameterError,
	EmptyIndexError: () => EmptyIndexError,
	ImplicitActionsDuringRendering: () => ImplicitActionsDuringRendering,
	InvalidBlockOfPropError: () => InvalidBlockOfPropError,
	InvalidChannelPageError: () => InvalidChannelPageError,
	MdxFileWithNoCsfReferencesError: () => MdxFileWithNoCsfReferencesError,
	MissingRenderToCanvasError: () => MissingRenderToCanvasError,
	MissingStoryAfterHmrError: () => MissingStoryAfterHmrError,
	MissingStoryFromCsfFileError: () => MissingStoryFromCsfFileError,
	MountMustBeDestructuredError: () => MountMustBeDestructuredError,
	NextJsSharpError: () => NextJsSharpError,
	NextjsRouterMocksNotAvailable: () => NextjsRouterMocksNotAvailable,
	NoRenderFunctionError: () => NoRenderFunctionError,
	NoStoryMatchError: () => NoStoryMatchError,
	NoStoryMountedError: () => NoStoryMountedError,
	ProjectAnnotationsAlreadyAppliedError: () => ProjectAnnotationsAlreadyAppliedError,
	StatusTypeIdMismatchError: () => StatusTypeIdMismatchError,
	StoryIndexFetchError: () => StoryIndexFetchError,
	StoryStoreAccessedBeforeInitializationError: () => StoryStoreAccessedBeforeInitializationError,
	StorybookError: () => StorybookError,
	UnknownArgTypesError: () => UnknownArgTypesError,
	UnsupportedViewportDimensionError: () => UnsupportedViewportDimensionError
});
var Category, InvalidChannelPageError, MissingStoryAfterHmrError, ImplicitActionsDuringRendering, CalledExtractOnStoreError, MissingRenderToCanvasError, CalledPreviewMethodBeforeInitializationError, StoryIndexFetchError, MdxFileWithNoCsfReferencesError, EmptyIndexError, NoStoryMatchError, MissingStoryFromCsfFileError, StoryStoreAccessedBeforeInitializationError, MountMustBeDestructuredError, NoRenderFunctionError, NoStoryMountedError, StatusTypeIdMismatchError, ArgTypesRemovedFromStoryContextError, NextJsSharpError, NextjsRouterMocksNotAvailable, UnknownArgTypesError, InvalidBlockOfPropError, UnsupportedViewportDimensionError, ProjectAnnotationsAlreadyAppliedError, ElementA11yParameterError;
var init_preview_errors = __esmMin((() => {
	init_esm();
	init_storybook_error();
	Category = /* @__PURE__ */ function(Category) {
		Category["BLOCKS"] = "BLOCKS";
		Category["DOCS_TOOLS"] = "DOCS-TOOLS";
		Category["PREVIEW_CLIENT_LOGGER"] = "PREVIEW_CLIENT-LOGGER";
		Category["PREVIEW_CHANNELS"] = "PREVIEW_CHANNELS";
		Category["PREVIEW_CORE_EVENTS"] = "PREVIEW_CORE-EVENTS";
		Category["PREVIEW_INSTRUMENTER"] = "PREVIEW_INSTRUMENTER";
		Category["PREVIEW_API"] = "PREVIEW_API";
		Category["PREVIEW_REACT_DOM_SHIM"] = "PREVIEW_REACT-DOM-SHIM";
		Category["PREVIEW_ROUTER"] = "PREVIEW_ROUTER";
		Category["PREVIEW_THEMING"] = "PREVIEW_THEMING";
		Category["RENDERER_HTML"] = "RENDERER_HTML";
		Category["RENDERER_PREACT"] = "RENDERER_PREACT";
		Category["RENDERER_REACT"] = "RENDERER_REACT";
		Category["RENDERER_SERVER"] = "RENDERER_SERVER";
		Category["RENDERER_SVELTE"] = "RENDERER_SVELTE";
		Category["RENDERER_VUE"] = "RENDERER_VUE";
		Category["RENDERER_VUE3"] = "RENDERER_VUE3";
		Category["RENDERER_WEB_COMPONENTS"] = "RENDERER_WEB-COMPONENTS";
		Category["FRAMEWORK_NEXTJS"] = "FRAMEWORK_NEXTJS";
		Category["ADDON_VITEST"] = "ADDON_VITEST";
		Category["ADDON_A11Y"] = "ADDON_A11Y";
		return Category;
	}({});
	InvalidChannelPageError = class extends StorybookError {
		constructor(data) {
			super({
				name: "InvalidChannelPageError",
				category: "PREVIEW_CHANNELS",
				code: 1,
				message: `The postMessage channel transport needs "config.page" to be "manager" or "preview", but received "${data.page}".`
			});
			this.data = data;
		}
	};
	MissingStoryAfterHmrError = class extends StorybookError {
		constructor(data) {
			super({
				name: "MissingStoryAfterHmrError",
				category: "PREVIEW_API",
				code: 1,
				message: dedent`
        Couldn't find story matching id '${data.storyId}' after HMR.
        - Did you just rename a story?
        - Did you remove it from your CSF file?
        - Are you sure a story with the id '${data.storyId}' exists?
        - Please check the values in the stories field of your main.js config and see if they would match your CSF File.
        - Also check the browser console and terminal for potential error messages.`
			});
			this.data = data;
		}
	};
	ImplicitActionsDuringRendering = class extends StorybookError {
		constructor(data) {
			super({
				name: "ImplicitActionsDuringRendering",
				category: "PREVIEW_API",
				code: 2,
				documentation: "https://github.com/storybookjs/storybook/blob/next/MIGRATION.md#disallowimplicitactionsinrenderv8-feature-flag-removed",
				message: dedent`
        We detected that you use an implicit action arg while ${data.phase} of your story.  
        Please provide an explicit spy to your args like this:
          import { fn } from 'storybook/test';
          ... 
          args: {
           ${data.name}: fn()
          }`
			});
			this.data = data;
		}
	};
	CalledExtractOnStoreError = class extends StorybookError {
		constructor() {
			super({
				name: "CalledExtractOnStoreError",
				category: "PREVIEW_API",
				code: 3,
				message: dedent`
        Cannot call \`storyStore.extract()\` without calling \`storyStore.cacheAllCsfFiles()\` first.

        You probably meant to call \`await preview.extract()\` which does the above for you.`
			});
		}
	};
	MissingRenderToCanvasError = class extends StorybookError {
		constructor() {
			super({
				name: "MissingRenderToCanvasError",
				category: "PREVIEW_API",
				code: 4,
				message: dedent`
        Expected your framework's preset to export a \`renderToCanvas\` field.

        Perhaps it needs to be upgraded for Storybook 7.0?`,
				documentation: "https://github.com/storybookjs/storybook/blob/next/MIGRATION.md#mainjs-framework-field"
			});
		}
	};
	CalledPreviewMethodBeforeInitializationError = class extends StorybookError {
		constructor(data) {
			super({
				name: "CalledPreviewMethodBeforeInitializationError",
				category: "PREVIEW_API",
				code: 5,
				message: dedent`
        Called \`Preview.${data.methodName}()\` before initialization.
        
        The preview needs to load the story index before most methods can be called. If you want
        to call \`${data.methodName}\`, try \`await preview.initializationPromise;\` first.
        
        If you didn't call the above code, then likely it was called by an addon that needs to
        do the above.`
			});
			this.data = data;
		}
	};
	StoryIndexFetchError = class extends StorybookError {
		constructor(data) {
			super({
				name: "StoryIndexFetchError",
				category: "PREVIEW_API",
				code: 6,
				message: dedent`
        Error fetching \`/index.json\`:
        
        ${data.text}

        If you are in development, this likely indicates a problem with your Storybook process,
        check the terminal for errors.

        If you are in a deployed Storybook, there may have been an issue deploying the full Storybook
        build.`
			});
			this.data = data;
		}
	};
	MdxFileWithNoCsfReferencesError = class extends StorybookError {
		constructor(data) {
			super({
				name: "MdxFileWithNoCsfReferencesError",
				category: "PREVIEW_API",
				code: 7,
				message: dedent`
        Tried to render docs entry ${data.storyId} but it is a MDX file that has no CSF
        references, or autodocs for a CSF file that some doesn't refer to itself.
        
        This likely is an internal error in Storybook's indexing, or you've attached the
        \`attached-mdx\` tag to an MDX file that is not attached.`
			});
			this.data = data;
		}
	};
	EmptyIndexError = class extends StorybookError {
		constructor() {
			super({
				name: "EmptyIndexError",
				category: "PREVIEW_API",
				code: 8,
				message: dedent`
        Couldn't find any stories in your Storybook.

        - Please check your stories field of your main.js config: does it match correctly?
        - Also check the browser console and terminal for error messages.`
			});
		}
	};
	NoStoryMatchError = class extends StorybookError {
		constructor(data) {
			super({
				name: "NoStoryMatchError",
				category: "PREVIEW_API",
				code: 9,
				message: dedent`
        Couldn't find story matching '${data.storySpecifier}'.

        - Are you sure a story with that id exists?
        - Please check your stories field of your main.js config.
        - Also check the browser console and terminal for error messages.`
			});
			this.data = data;
		}
	};
	MissingStoryFromCsfFileError = class extends StorybookError {
		constructor(data) {
			super({
				name: "MissingStoryFromCsfFileError",
				category: "PREVIEW_API",
				code: 10,
				message: dedent`
        Couldn't find story matching id '${data.storyId}' after importing a CSF file.

        The file was indexed as if the story was there, but then after importing the file in the browser
        we didn't find the story. Possible reasons:
        - You are using a custom story indexer that is misbehaving.
        - You have a custom file loader that is removing or renaming exports.

        Please check your browser console and terminal for errors that may explain the issue.`
			});
			this.data = data;
		}
	};
	StoryStoreAccessedBeforeInitializationError = class extends StorybookError {
		constructor() {
			super({
				name: "StoryStoreAccessedBeforeInitializationError",
				category: "PREVIEW_API",
				code: 11,
				message: dedent`
        Cannot access the Story Store until the index is ready.

        It is not recommended to use methods directly on the Story Store anyway, in Storybook 9 we will
        remove access to the store entirely`
			});
		}
	};
	MountMustBeDestructuredError = class extends StorybookError {
		constructor(data) {
			super({
				name: "MountMustBeDestructuredError",
				category: "PREVIEW_API",
				code: 12,
				message: dedent`
      Incorrect use of mount in the play function.
      
      To use mount in the play function, you must satisfy the following two requirements: 
      
      1. You *must* destructure the mount property from the \`context\` (the argument passed to your play function). 
         This makes sure that Storybook does not start rendering the story before the play function begins.
      
      2. Your Storybook framework or builder must be configured to transpile to ES2017 or newer. 
         This is because destructuring statements and async/await usages are otherwise transpiled away, 
         which prevents Storybook from recognizing your usage of \`mount\`.
      
      Note that Angular is not supported. As async/await is transpiled to support the zone.js polyfill. 
      
      More info: https://storybook.js.org/docs/writing-tests/interaction-testing?ref=error#run-code-before-the-component-gets-rendered
      
      Received the following play function:
      ${data.playFunction}`
			});
			this.data = data;
		}
	};
	NoRenderFunctionError = class extends StorybookError {
		constructor(data) {
			super({
				name: "NoRenderFunctionError",
				category: "PREVIEW_API",
				code: 14,
				message: dedent`
        No render function available for storyId '${data.id}'
      `
			});
			this.data = data;
		}
	};
	NoStoryMountedError = class extends StorybookError {
		constructor() {
			super({
				name: "NoStoryMountedError",
				category: "PREVIEW_API",
				code: 15,
				message: dedent`
        No component is mounted in your story.
        
        This usually occurs when you destructure mount in the play function, but forget to call it.
        
        For example:

        async play({ mount, canvasElement }) {
          // 👈 mount should be called: await mount(); 
          const canvas = within(canvasElement);
          const button = await canvas.findByRole('button');
          await userEvent.click(button);
        };

        Make sure to either remove it or call mount in your play function.
      `
			});
		}
	};
	StatusTypeIdMismatchError = class extends StorybookError {
		constructor(data) {
			super({
				name: "StatusTypeIdMismatchError",
				category: "PREVIEW_API",
				code: 16,
				message: `Status has typeId "${data.status.typeId}" but was added to store with typeId "${data.typeId}". Full status: ${JSON.stringify(data.status, null, 2)}`
			});
			this.data = data;
		}
	};
	ArgTypesRemovedFromStoryContextError = class extends StorybookError {
		constructor(data) {
			super({
				name: "ArgTypesRemovedFromStoryContextError",
				category: "PREVIEW_API",
				code: 17,
				documentation: "https://github.com/storybookjs/storybook/blob/next/MIGRATION.md#argtypes-removed-from-the-story-context",
				message: dedent`
        \`argTypes\` is no longer part of the story context passed to render functions, decorators, loaders, beforeEach, play and afterEach.

        Story: ${data.storyId}

        With server-side docgen the preview only holds the arg types you declared yourself, so this object was incomplete while looking complete.
        - Read \`args\` for the values passed to the story.
        - Read component metadata, such as the inputs or props a component declares, with the reflection API of your framework.
        - Inspect the resolved arg types in the Controls panel or the ArgTypes doc block.`
			});
			this.data = data;
		}
	};
	NextJsSharpError = class extends StorybookError {
		constructor() {
			super({
				name: "NextJsSharpError",
				category: "FRAMEWORK_NEXTJS",
				code: 1,
				documentation: "https://storybook.js.org/docs/get-started/frameworks/nextjs#error-you-are-importing-avif-images-but-you-dont-have-sharp-installed-you-have-to-install-sharp-in-order-to-use-image-optimization-features-in-nextjs",
				message: dedent`
      You are importing avif images, but you don't have sharp installed.

      You have to install sharp in order to use image optimization features in Next.js.
      `
			});
		}
	};
	NextjsRouterMocksNotAvailable = class extends StorybookError {
		constructor(data) {
			super({
				name: "NextjsRouterMocksNotAvailable",
				category: "FRAMEWORK_NEXTJS",
				code: 2,
				message: dedent`
        Tried to access router mocks from "${data.importType}" but they were not created yet. You might be running code in an unsupported environment.
      `
			});
			this.data = data;
		}
	};
	UnknownArgTypesError = class extends StorybookError {
		constructor(data) {
			super({
				name: "UnknownArgTypesError",
				category: "DOCS-TOOLS",
				code: 1,
				documentation: "https://github.com/storybookjs/storybook/issues/26606",
				message: dedent`
        There was a failure when generating detailed ArgTypes in ${data.language} for:
        ${JSON.stringify(data.type, null, 2)} 
        
        Storybook will fall back to use a generic type description instead.

        This type is either not supported or it is a bug in the docgen generation in Storybook.
        If you think this is a bug, please detail it as much as possible in the Github issue.
      `
			});
			this.data = data;
		}
	};
	InvalidBlockOfPropError = class extends StorybookError {
		constructor() {
			super({
				name: "InvalidBlockOfPropError",
				category: "BLOCKS",
				code: 1,
				message: "Unexpected `of={undefined}`, did you mistype a CSF file reference?"
			});
		}
	};
	UnsupportedViewportDimensionError = class extends StorybookError {
		constructor(data) {
			super({
				name: "UnsupportedViewportDimensionError",
				category: "ADDON_VITEST",
				code: 1,
				message: dedent`
        Encountered an unsupported value "${data.value}" when setting the viewport ${data.dimension} dimension.
        
        The Storybook plugin only supports values in the following units:
        - px, vh, vw, em, rem and %.
        
        You can either change the viewport for this story to use one of the supported units or skip the test by adding '!test' to the story's tags per https://storybook.js.org/docs/writing-stories/tags
      `
			});
			this.data = data;
		}
	};
	ProjectAnnotationsAlreadyAppliedError = class extends StorybookError {
		constructor() {
			super({
				name: "ProjectAnnotationsAlreadyAppliedError",
				category: "ADDON_VITEST",
				code: 2,
				documentation: "https://github.com/storybookjs/storybook/blob/next/MIGRATION.md#vitest-addon-setprojectannotations-must-not-be-called-in-setup-files",
				message: dedent`
        setProjectAnnotations() was called from a Vitest setup file, but @storybook/addon-vitest applies your project annotations itself: your .storybook/preview file and the previews of the addons registered in .storybook/main. Calling it again replaces those annotations, so the call has to go:

        - If it only passes your .storybook/preview annotations, delete the call.
        - If it passes an addon's annotations, register that addon in the "addons" field of .storybook/main instead.
        - If it passes custom annotations, move them into .storybook/preview.
        - If the setup file is shared with a Vitest project that uses portable stories directly, list it only in that project's "setupFiles".

        Run "npx storybook automigrate vitest-setup-file" to remove calls that only pass your .storybook/preview annotations, or @storybook/addon-a11y/preview when that addon is already registered.
      `
			});
		}
	};
	ElementA11yParameterError = class extends StorybookError {
		constructor() {
			super({
				name: "ElementA11yParameterError",
				category: "ADDON_A11Y",
				code: 1,
				documentation: "https://github.com/storybookjs/storybook/blob/next/MIGRATION.md#a11y-addon-replace-element-parameter-with-context-parameter",
				message: "The \"element\" parameter in parameters.a11y has been removed. Use \"context\" instead."
			});
		}
	};
}));
//#endregion
//#region src/preview/globals/globals.ts
var globalsNameReferenceMap, globalPackages;
var init_globals = __esmMin((() => {
	globalsNameReferenceMap = {
		"@storybook/global": "__STORYBOOK_MODULE_GLOBAL__",
		"storybook/test": "__STORYBOOK_MODULE_TEST__",
		"storybook/actions": "__STORYBOOK_MODULE_ACTIONS__",
		"storybook/preview-api": "__STORYBOOK_MODULE_PREVIEW_API__",
		"storybook/internal/channels": "__STORYBOOK_MODULE_CHANNELS__",
		"storybook/internal/client-logger": "__STORYBOOK_MODULE_CLIENT_LOGGER__",
		"storybook/internal/core-events": "__STORYBOOK_MODULE_CORE_EVENTS__",
		"storybook/internal/preview-errors": "__STORYBOOK_MODULE_CORE_EVENTS_PREVIEW_ERRORS__",
		"storybook/internal/types": "__STORYBOOK_MODULE_TYPES__",
		"storybook/internal/preview-api": "__STORYBOOK_MODULE_PREVIEW_API__"
	};
	globalPackages = Object.keys(globalsNameReferenceMap);
}));
//#endregion
//#region src/preview-api/modules/addons/main.ts
function getAddonsStore() {
	if (!globalThis[KEY]) globalThis[KEY] = new AddonStore();
	return globalThis[KEY];
}
var AddonStore, KEY, addons;
var init_main = __esmMin((() => {
	init_channels();
	init_mock_channel();
	AddonStore = class {
		constructor() {
			this.getChannel = () => {
				if (this.channel) return this.channel;
				const installed = getChannel();
				if (installed) {
					this.channel = installed;
					this.resolve();
					return this.channel;
				}
				return mockChannel();
			};
			this.ready = () => this.promise;
			this.hasChannel = () => !!this.channel || !!getChannel();
			this.setChannel = (channel) => {
				this.channel = channel;
				setChannel(channel);
				this.resolve();
			};
			this.promise = new Promise((res) => {
				this.resolve = () => res(this.getChannel());
			});
		}
	};
	KEY = "__STORYBOOK_ADDONS_PREVIEW";
	addons = getAddonsStore();
}));
//#endregion
//#region src/preview-api/modules/store/csf/hideArgTypes.ts
/**
* Wraps a story context so that reading `argTypes` throws. Accepts a context that still holds
* `argTypes` or a copy of one that was hidden already.
*/
function hideArgTypes(context) {
	const known = hiddenContexts.get(context);
	if (known) return known;
	const target = Object.isExtensible(context) ? context : { ...context };
	const hidden = new Proxy(target, {
		get(target, key, receiver) {
			if (key === HIDDEN_KEY) throw new ArgTypesRemovedFromStoryContextError({ storyId: target.id });
			if (key === "context") return receiver;
			return Reflect.get(target, key, receiver);
		},
		has(target, key) {
			return key !== HIDDEN_KEY && Reflect.has(target, key);
		},
		ownKeys(target) {
			return Reflect.ownKeys(target).filter((key) => key !== HIDDEN_KEY);
		},
		getOwnPropertyDescriptor(target, key) {
			return key === HIDDEN_KEY ? void 0 : Reflect.getOwnPropertyDescriptor(target, key);
		}
	});
	hiddenContexts.set(context, hidden);
	hiddenContexts.set(hidden, hidden);
	return hidden;
}
var HIDDEN_KEY, hiddenContexts;
var init_hideArgTypes = __esmMin((() => {
	init_preview_errors();
	HIDDEN_KEY = "argTypes";
	hiddenContexts = /* @__PURE__ */ new WeakMap();
}));
//#endregion
//#region src/preview-api/modules/addons/hooks.ts
function hookify(fn) {
	const hookified = (...args) => {
		const isDecorator = typeof args[0] === "function";
		const { hooks } = isDecorator ? args[1] : args[0];
		const prevPhase = hooks.currentPhase;
		const prevHooks = hooks.currentHooks;
		const prevNextHookIndex = hooks.nextHookIndex;
		const prevDecoratorName = hooks.currentDecoratorName;
		hooks.currentDecoratorName = fn.name;
		if (hooks.prevMountedDecorators.has(fn)) {
			hooks.currentPhase = "UPDATE";
			hooks.currentHooks = hooks.hookListsMap.get(fn) || [];
		} else {
			hooks.currentPhase = "MOUNT";
			hooks.currentHooks = [];
			hooks.hookListsMap.set(fn, hooks.currentHooks);
			hooks.prevMountedDecorators.add(fn);
		}
		hooks.nextHookIndex = 0;
		const prevContext = globalThis.STORYBOOK_HOOKS_CONTEXT;
		globalThis.STORYBOOK_HOOKS_CONTEXT = hooks;
		const result = isDecorator ? fn(args[0], hideArgTypes(args[1])) : fn(...args);
		globalThis.STORYBOOK_HOOKS_CONTEXT = prevContext;
		if (hooks.currentPhase === "UPDATE" && hooks.getNextHook() != null) throw new Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
		hooks.currentPhase = prevPhase;
		hooks.currentHooks = prevHooks;
		hooks.nextHookIndex = prevNextHookIndex;
		hooks.currentDecoratorName = prevDecoratorName;
		return result;
	};
	hookified.originalFn = fn;
	return hookified;
}
function getHooksContextOrNull() {
	return globalThis.STORYBOOK_HOOKS_CONTEXT || null;
}
function getHooksContextOrThrow() {
	const hooks = getHooksContextOrNull();
	if (hooks == null) throw invalidHooksError();
	return hooks;
}
function useHook(name, callback, deps) {
	const hooks = getHooksContextOrThrow();
	if (hooks.currentPhase === "MOUNT") {
		if (deps != null && !Array.isArray(deps)) logger.warn(`${name} received a final argument that is not an array (instead, received ${deps}). When specified, the final argument must be an array.`);
		const hook = {
			name,
			deps
		};
		hooks.currentHooks.push(hook);
		callback(hook);
		return hook;
	}
	if (hooks.currentPhase === "UPDATE") {
		const hook = hooks.getNextHook();
		if (hook == null) throw new Error("Rendered more hooks than during the previous render.");
		if (hook.name !== name) logger.warn(`Storybook has detected a change in the order of Hooks${hooks.currentDecoratorName ? ` called by ${hooks.currentDecoratorName}` : ""}. This will lead to bugs and errors if not fixed.`);
		if (deps != null && hook.deps == null) logger.warn(`${name} received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.`);
		if (deps != null && hook.deps != null && deps.length !== hook.deps.length) logger.warn(`The final argument passed to ${name} changed size between renders. The order and size of this array must remain constant.
Previous: ${hook.deps}
Incoming: ${deps}`);
		if (deps == null || hook.deps == null || !areDepsEqual(deps, hook.deps)) {
			callback(hook);
			hook.deps = deps;
		}
		return hook;
	}
	throw invalidHooksError();
}
function useMemoLike(name, nextCreate, deps) {
	const { memoizedState } = useHook(name, (hook) => {
		hook.memoizedState = nextCreate();
	}, deps);
	return memoizedState;
}
/**
* Returns a memoized value.
*
* @example
*
* ```ts
* const memoizedValue = useMemo(() => {
*   return doExpensiveCalculation(a, b);
* }, [a, b]);
* ```
*
* @template T The type of the memoized value.
* @param {() => T} nextCreate A function that returns the memoized value.
* @param {any[]} [deps] An optional array of dependencies. If any of the dependencies change, the
*   memoized value will be recomputed.
* @returns {T} The memoized value.
*/
function useMemo(nextCreate, deps) {
	return useMemoLike("useMemo", nextCreate, deps);
}
/**
* Returns a memoized callback.
*
* @example
*
* ```ts
* const memoizedCallback = useCallback(() => {
*   doSomething(a, b);
* }, [a, b]);
* ```
*
* @template T The type of the callback function.
* @param {T} callback The callback function to memoize.
* @param {any[]} [deps] An optional array of dependencies. If any of the dependencies change, the
*   memoized callback will be recomputed.
* @returns {T} The memoized callback.
*/
function useCallback(callback, deps) {
	return useMemoLike("useCallback", () => callback, deps);
}
function useRefLike(name, initialValue) {
	return useMemoLike(name, () => ({ current: initialValue }), []);
}
/**
* Returns a mutable ref object.
*
* @example
*
* ```ts
* const ref = useRef(0);
* ref.current = 1;
* ```
*
* @template T The type of the ref object.
* @param {T} initialValue The initial value of the ref object.
* @returns {{ current: T }} The mutable ref object.
*/
function useRef(initialValue) {
	return useRefLike("useRef", initialValue);
}
function triggerUpdate() {
	const hooks = getHooksContextOrNull();
	if (hooks != null && hooks.currentPhase !== "NONE") hooks.hasUpdates = true;
	else try {
		addons.getChannel().emit(FORCE_RE_RENDER);
	} catch (e) {
		logger.warn("State updates of Storybook preview hooks work only in browser");
	}
}
function useStateLike(name, initialState) {
	const stateRef = useRefLike(name, typeof initialState === "function" ? initialState() : initialState);
	const setState = (update) => {
		stateRef.current = typeof update === "function" ? update(stateRef.current) : update;
		triggerUpdate();
	};
	return [stateRef.current, setState];
}
/**
* Returns a stateful value and a function to update it.
*
* @example
*
* ```ts
* const [count, setCount] = useState(0);
* setCount(count + 1);
* ```
*
* @template S The type of the state.
* @param {(() => S) | S} initialState The initial state value or a function that returns the
*   initial state value.
* @returns {[S, (update: ((prevState: S) => S) | S) => void]} An array containing the current state
*   value and a function to update it.
*/
function useState(initialState) {
	return useStateLike("useState", initialState);
}
function useReducer(reducer, initialArg, init) {
	const [state, setState] = useStateLike("useReducer", init != null ? () => init(initialArg) : initialArg);
	const dispatch = (action) => setState((prevState) => reducer(prevState, action));
	return [state, dispatch];
}
/**
* Triggers a side effect, see https://reactjs.org/docs/hooks-reference.html#usestate Effects are
* triggered synchronously after rendering the story
*
* @example
*
* ```ts
* useEffect(() => {
*   // Do something after rendering the story
*   return () => {
*     // Do something when the component unmounts or the effect is re-run
*   };
* }, [dependency1, dependency2]);
* ```
*
* @param {() => (() => void) | void} create A function that creates the effect. It should return a
*   cleanup function, or nothing.
* @param {any[]} [deps] An optional array of dependencies. If any of the dependencies change, the
*   effect will be re-run.
* @returns {void}
*/
function useEffect(create, deps) {
	const hooks = getHooksContextOrThrow();
	const effect = useMemoLike("useEffect", () => ({ create }), deps);
	if (!hooks.currentEffects.includes(effect)) hooks.currentEffects.push(effect);
}
/**
* Subscribes to events emitted by the Storybook channel and returns a function to emit events.
*
* @example
*
* ```ts
* // Subscribe to an event and emit it
* const emit = useChannel({ 'my-event': (arg1, arg2) => console.log(arg1, arg2) });
* emit('my-event', 'Hello', 'world!');
* ```
*
* @param {EventMap} eventMap A map of event listeners to subscribe to.
* @param {any[]} [deps=[]] An optional array of dependencies. If any of the dependencies change,
*   the event listeners will be re-subscribed. Default is `[]`
* @returns {(...args: any[]) => void} A function to emit events to the Storybook channel.
*/
function useChannel(eventMap, deps = []) {
	const channel = addons.getChannel();
	useEffect(() => {
		Object.entries(eventMap).forEach(([type, listener]) => channel.on(type, listener));
		return () => {
			Object.entries(eventMap).forEach(([type, listener]) => channel.removeListener(type, listener));
		};
	}, [...Object.keys(eventMap), ...deps]);
	return useCallback(channel.emit.bind(channel), [channel]);
}
/**
* Returns the current story context, including the story's ID, parameters, and other metadata.
*
* @example
*
* ```ts
* const { id, parameters } = useStoryContext();
* console.log(`Current story ID: ${id}`);
* console.log(`Current story parameters: ${JSON.stringify(parameters)}`);
* ```
*
* @template TRenderer The type of the story's renderer.
* @template TArgs The type of the story's args.
* @returns {StoryContext<TRenderer>} The current story context.
*/
function useStoryContext() {
	const { currentContext } = getHooksContextOrThrow();
	if (currentContext == null) throw invalidHooksError();
	return hideArgTypes(currentContext);
}
/**
* Returns the value of a specific parameter for the current story, or a default value if the
* parameter is not set.
*
* @example
*
* ```ts
* // Retrieve the value of a parameter named "myParam"
* const myParamValue = useParameter<string>('myParam', 'default value');
* console.log(`The value of myParam is: ${myParamValue}`);
* ```
*
* @template S The type of the parameter value.
* @param {string} parameterKey The key of the parameter to retrieve.
* @param {S} [defaultValue] An optional default value to return if the parameter is not set.
* @returns {S | undefined} The value of the parameter, or the default value if the parameter is not
*   set.
*/
function useParameter(parameterKey, defaultValue) {
	const { parameters } = useStoryContext();
	if (parameterKey) return parameters[parameterKey] ?? defaultValue;
}
/**
* Returns the current args for the story, and functions to update and reset them.
*
* @example
*
* ```ts
* const [args, updateArgs, resetArgs] = useArgs<{ name: string; age: number }>();
* console.log(`Current args: ${JSON.stringify(args)}`);
* updateArgs({ name: 'John' });
* resetArgs(['name']);
* ```
*
* @template TArgs The type of the story's args.
* @returns {[TArgs, (newArgs: Partial<TArgs>) => void, (argNames?: (keyof TArgs)[]) => void]} An
*   array containing the current args, a function to update them, and a function to reset them.
*/
function useArgs() {
	const channel = addons.getChannel();
	const { id: storyId, args } = useStoryContext();
	return [
		args,
		useCallback((updatedArgs) => channel.emit(UPDATE_STORY_ARGS, {
			storyId,
			updatedArgs
		}), [channel, storyId]),
		useCallback((argNames) => channel.emit(RESET_STORY_ARGS, {
			storyId,
			argNames
		}), [channel, storyId])
	];
}
/**
* Returns the current global args for the story, and a function to update them.
*
* @example
*
* ```ts
* const [globals, updateGlobals] = useGlobals();
* console.log(`Current globals: ${JSON.stringify(globals)}`);
* updateGlobals({ theme: 'dark' });
* ```
*
* @returns {[Args, (newGlobals: Args) => void]} An array containing the current global args, and a
*   function to update them.
*/
function useGlobals() {
	const channel = addons.getChannel();
	const { globals } = useStoryContext();
	return [globals, useCallback((newGlobals) => channel.emit(UPDATE_GLOBALS, { globals: newGlobals }), [channel])];
}
var HooksContext, numberOfRenders, RENDER_LIMIT, applyHooks, areDepsEqual, invalidHooksError;
var init_hooks$1 = __esmMin((() => {
	init_client_logger();
	init_core_events();
	init_hideArgTypes();
	init_main();
	HooksContext = class {
		constructor() {
			this.hookListsMap = void 0;
			this.mountedDecorators = void 0;
			this.prevMountedDecorators = void 0;
			this.currentHooks = void 0;
			this.nextHookIndex = void 0;
			this.currentPhase = void 0;
			this.currentEffects = void 0;
			this.prevEffects = void 0;
			this.currentDecoratorName = void 0;
			this.hasUpdates = void 0;
			this.currentContext = void 0;
			this.renderListener = (storyId) => {
				if (storyId !== this.currentContext?.id) return;
				this.triggerEffects();
				this.currentContext = null;
				this.removeRenderListeners();
			};
			this.init();
		}
		init() {
			this.hookListsMap = /* @__PURE__ */ new WeakMap();
			this.mountedDecorators = /* @__PURE__ */ new Set();
			this.prevMountedDecorators = /* @__PURE__ */ new Set();
			this.currentHooks = [];
			this.nextHookIndex = 0;
			this.currentPhase = "NONE";
			this.currentEffects = [];
			this.prevEffects = [];
			this.currentDecoratorName = null;
			this.hasUpdates = false;
			this.currentContext = null;
		}
		clean() {
			this.prevEffects.forEach((effect) => {
				if (effect.destroy) effect.destroy();
			});
			this.init();
			this.removeRenderListeners();
		}
		getNextHook() {
			const hook = this.currentHooks[this.nextHookIndex];
			this.nextHookIndex += 1;
			return hook;
		}
		triggerEffects() {
			this.prevEffects.forEach((effect) => {
				if (!this.currentEffects.includes(effect) && effect.destroy) effect.destroy();
			});
			this.currentEffects.forEach((effect) => {
				if (!this.prevEffects.includes(effect)) effect.destroy = effect.create();
			});
			this.prevEffects = this.currentEffects;
			this.currentEffects = [];
		}
		addRenderListeners() {
			this.removeRenderListeners();
			addons.getChannel().on(STORY_RENDERED, this.renderListener);
		}
		removeRenderListeners() {
			addons.getChannel().removeListener(STORY_RENDERED, this.renderListener);
		}
	};
	numberOfRenders = 0;
	RENDER_LIMIT = 25;
	applyHooks = (applyDecorators) => (storyFn, decorators) => {
		const decorated = applyDecorators(hookify(storyFn), decorators.map((decorator) => hookify(decorator)));
		return (context) => {
			const { hooks } = context;
			hooks.prevMountedDecorators ??= /* @__PURE__ */ new Set();
			hooks.mountedDecorators = /* @__PURE__ */ new Set([storyFn, ...decorators]);
			hooks.currentContext = context;
			hooks.hasUpdates = false;
			let result = decorated(context);
			numberOfRenders = 1;
			while (hooks.hasUpdates) {
				hooks.hasUpdates = false;
				hooks.currentEffects = [];
				result = decorated(context);
				numberOfRenders += 1;
				if (numberOfRenders > RENDER_LIMIT) throw new Error("Too many re-renders. Storybook limits the number of renders to prevent an infinite loop.");
			}
			hooks.addRenderListeners();
			return result;
		};
	};
	areDepsEqual = (deps, nextDeps) => deps.length === nextDeps.length && deps.every((dep, i) => dep === nextDeps[i]);
	invalidHooksError = () => /* @__PURE__ */ new Error("Storybook preview hooks can only be called inside decorators and story functions.\n\nWhen combining Storybook hooks (e.g. useArgs) with framework hooks (e.g. React's useState, useEffect, useRef) in the same render function, use Storybook's equivalents from 'storybook/preview-api' instead: useState, useEffect, useRef, useMemo, useCallback, useReducer.");
}));
//#endregion
//#region src/preview-api/modules/addons/make-decorator.ts
var makeDecorator;
var init_make_decorator = __esmMin((() => {
	makeDecorator = ({ name, parameterName, wrapper, skipIfNoParametersOrOptions = false }) => {
		const decorator = (options) => (storyFn, context) => {
			const parameters = context.parameters && context.parameters[parameterName];
			if (parameters && parameters.disable) return storyFn(context);
			if (skipIfNoParametersOrOptions && !options && !parameters) return storyFn(context);
			return wrapper(storyFn, context, {
				options,
				parameters
			});
		};
		return (...args) => {
			if (typeof args[0] === "function") return decorator()(...args);
			return (...innerArgs) => {
				if (innerArgs.length > 1) {
					if (args.length > 1) return decorator(args)(...innerArgs);
					return decorator(...args)(...innerArgs);
				}
				throw new Error(`Passing stories directly into ${name}() is not allowed,
        instead use addDecorator(${name}) and pass options with the '${parameterName}' parameter`);
			};
		};
	};
}));
//#endregion
//#region src/preview-api/modules/addons/index.ts
var init_addons$1 = __esmMin((() => {
	init_main();
	init_hooks$1();
	init_make_decorator();
}));
//#endregion
//#region src/preview-api/addons.ts
var init_addons = __esmMin((() => {
	init_addons$1();
}));
//#endregion
//#region src/preview-api/modules/store/args.ts
function groupArgsByTarget({ args, argTypes }) {
	const groupedArgs = {};
	Object.entries(args).forEach(([name, value]) => {
		const { target = UNTARGETED } = argTypes[name] || {};
		groupedArgs[target] = groupedArgs[target] || {};
		groupedArgs[target][name] = value;
	});
	return groupedArgs;
}
var INCOMPATIBLE, map, mapArgsToTypes, combineArgs, validateOptions, DEEPLY_EQUAL, deepDiff, UNTARGETED;
var init_args = __esmMin((() => {
	init_client_logger();
	init_predicate();
	init_esm();
	INCOMPATIBLE = Symbol("incompatible");
	map = (arg, argType) => {
		const type = argType.type;
		if (arg === void 0 || arg === null || !type) return arg;
		if (argType.mapping) return arg;
		switch (type.name) {
			case "string": return String(arg);
			case "enum": return arg;
			case "number": return Number(arg);
			case "boolean": return String(arg) === "true";
			case "array":
				if (!type.value || !Array.isArray(arg)) return INCOMPATIBLE;
				return arg.reduce((acc, item, index) => {
					const mapped = map(item, { type: type.value });
					if (mapped !== INCOMPATIBLE) acc[index] = mapped;
					return acc;
				}, new Array(arg.length));
			case "object":
				if (typeof arg === "string" || typeof arg === "number") return arg;
				if (!type.value || typeof arg !== "object") return INCOMPATIBLE;
				return Object.entries(arg).reduce((acc, [key, val]) => {
					const mapped = map(val, { type: type.value[key] });
					return mapped === INCOMPATIBLE ? acc : Object.assign(acc, { [key]: mapped });
				}, {});
			case "other":
				if (typeof arg === "string" || typeof arg === "number" || typeof arg === "boolean") return arg;
				return INCOMPATIBLE;
			default: return INCOMPATIBLE;
		}
	};
	mapArgsToTypes = (args, argTypes) => {
		return Object.entries(args).reduce((acc, [key, value]) => {
			if (!argTypes[key]) return acc;
			const mapped = map(value, argTypes[key]);
			return mapped === INCOMPATIBLE ? acc : Object.assign(acc, { [key]: mapped });
		}, {});
	};
	combineArgs = (value, update) => {
		if (Array.isArray(value) && Array.isArray(update)) return update.reduce((acc, upd, index) => {
			acc[index] = combineArgs(value[index], update[index]);
			return acc;
		}, [...value]).filter((v) => v !== void 0);
		if (!isPlainObject(value) || !isPlainObject(update)) return update;
		return Object.keys({
			...value,
			...update
		}).reduce((acc, key) => {
			if (key in update) {
				const combined = combineArgs(value[key], update[key]);
				if (combined !== void 0) acc[key] = combined;
			} else acc[key] = value[key];
			return acc;
		}, {});
	};
	validateOptions = (args, argTypes) => {
		return Object.entries(argTypes).reduce((acc, [key, { options }]) => {
			function allowArg() {
				if (key in args) acc[key] = args[key];
				return acc;
			}
			if (!options) return allowArg();
			if (!Array.isArray(options)) {
				once.error(dedent`
        Invalid argType: '${key}.options' should be an array.

        More info: https://storybook.js.org/docs/api/arg-types?ref=error
      `);
				return allowArg();
			}
			if (options.some((opt) => opt && ["object", "function"].includes(typeof opt))) {
				once.error(dedent`
        Invalid argType: '${key}.options' should only contain primitives. Use a 'mapping' for complex values.

        More info: https://storybook.js.org/docs/writing-stories/args?ref=error#mapping-to-complex-arg-values
      `);
				return allowArg();
			}
			const isArray = Array.isArray(args[key]);
			const invalidIndex = isArray && args[key].findIndex((val) => !options.includes(val));
			const isValidArray = isArray && invalidIndex === -1;
			if (args[key] === void 0 || options.includes(args[key]) || isValidArray) return allowArg();
			const field = isArray ? `${key}[${invalidIndex}]` : key;
			const supportedOptions = options.map((opt) => typeof opt === "string" ? `'${opt}'` : String(opt)).join(", ");
			once.warn(`Received illegal value for '${field}'. Supported options: ${supportedOptions}`);
			return acc;
		}, {});
	};
	DEEPLY_EQUAL = Symbol("Deeply equal");
	deepDiff = (value, update) => {
		if (typeof value !== typeof update) return update;
		if (isEqual(value, update)) return DEEPLY_EQUAL;
		if (Array.isArray(value) && Array.isArray(update)) {
			const res = update.reduce((acc, upd, index) => {
				const diff = deepDiff(value[index], upd);
				if (diff !== DEEPLY_EQUAL) acc[index] = diff;
				return acc;
			}, new Array(update.length));
			if (update.length >= value.length) return res;
			return res.concat(new Array(value.length - update.length).fill(void 0));
		}
		if (isPlainObject(value) && isPlainObject(update)) return Object.keys({
			...value,
			...update
		}).reduce((acc, key) => {
			const diff = deepDiff(value?.[key], update?.[key]);
			return diff === DEEPLY_EQUAL ? acc : Object.assign(acc, { [key]: diff });
		}, {});
		return update;
	};
	UNTARGETED = "UNTARGETED";
}));
//#endregion
//#region src/preview-api/modules/store/parameters.ts
var combineParameters;
var init_parameters = __esmMin((() => {
	init_predicate();
	combineParameters = (...parameterSets) => {
		const mergeKeys = {};
		const definedParametersSets = parameterSets.filter(Boolean);
		const combined = definedParametersSets.reduce((acc, parameters) => {
			Object.entries(parameters).forEach(([key, value]) => {
				const existing = acc[key];
				if (Array.isArray(value) || typeof existing === "undefined") acc[key] = value;
				else if (isPlainObject(value) && isPlainObject(existing)) mergeKeys[key] = true;
				else if (typeof value !== "undefined") acc[key] = value;
			});
			return acc;
		}, {});
		Object.keys(mergeKeys).forEach((key) => {
			const mergeValues = definedParametersSets.filter(Boolean).map((p) => p[key]).filter((value) => typeof value !== "undefined");
			if (mergeValues.every((value) => isPlainObject(value))) combined[key] = combineParameters(...mergeValues);
			else combined[key] = mergeValues[mergeValues.length - 1];
		});
		return combined;
	};
}));
//#endregion
//#region src/preview-api/modules/store/inferArgTypes.ts
var inferType, inferArgTypes;
var init_inferArgTypes = __esmMin((() => {
	init_client_logger();
	init_object();
	init_esm();
	init_parameters();
	inferType = (value, name, visited, cache) => {
		const type = typeof value;
		switch (type) {
			case "boolean":
			case "string":
			case "number":
			case "function":
			case "symbol": return { name: type };
			default: break;
		}
		if (value) {
			if (cache.has(value)) return cache.get(value);
			if (visited.has(value)) {
				logger.warn(dedent`
        We've detected a cycle in arg '${name}'. Args should be JSON-serializable.

        Consider using the mapping feature or fully custom args:
        - Mapping: https://storybook.js.org/docs/writing-stories/args#mapping-to-complex-arg-values
        - Custom args: https://storybook.js.org/docs/essentials/controls#fully-custom-args
      `);
				return {
					name: "other",
					value: "cyclic object"
				};
			}
			visited.add(value);
			let result;
			if (Array.isArray(value)) result = {
				name: "array",
				value: value.length > 0 ? inferType(value[0], name, visited, cache) : {
					name: "other",
					value: "unknown"
				}
			};
			else result = {
				name: "object",
				value: mapValues(value, (field) => inferType(field, name, visited, cache))
			};
			visited.delete(value);
			cache.set(value, result);
			return result;
		}
		return {
			name: "object",
			value: {}
		};
	};
	inferArgTypes = (context) => {
		const { id, argTypes: userArgTypes = {}, initialArgs = {} } = context;
		const cache = /* @__PURE__ */ new Map();
		return combineParameters(Object.fromEntries(Object.entries(initialArgs).filter(([key]) => !userArgTypes[key]?.type).map(([key, arg]) => [key, {
			name: key,
			type: inferType(arg, `${id}.${key}`, /* @__PURE__ */ new Set(), cache)
		}])), mapValues(userArgTypes, (argType, key) => ({ name: key })), userArgTypes);
	};
	inferArgTypes.secondPass = true;
}));
//#endregion
//#region src/preview-api/modules/store/ArgsStore.ts
function deleteUndefined(obj) {
	Object.keys(obj).forEach((key) => obj[key] === void 0 && delete obj[key]);
	return obj;
}
var argTypesForValidation, ArgsStore;
var init_ArgsStore = __esmMin((() => {
	init_args();
	init_inferArgTypes();
	argTypesForValidation = (story) => globalThis.FEATURES?.docgenServer ? inferArgTypes({
		id: story.id,
		argTypes: story.argTypes,
		initialArgs: story.initialArgs
	}) : story.argTypes;
	ArgsStore = class {
		constructor() {
			this.initialArgsByStoryId = {};
			this.argsByStoryId = {};
		}
		get(storyId) {
			if (!(storyId in this.argsByStoryId)) throw new Error(`No args known for ${storyId} -- has it been rendered yet?`);
			return this.argsByStoryId[storyId];
		}
		setInitial(story) {
			if (!this.initialArgsByStoryId[story.id]) {
				this.initialArgsByStoryId[story.id] = story.initialArgs;
				this.argsByStoryId[story.id] = story.initialArgs;
			} else if (this.initialArgsByStoryId[story.id] !== story.initialArgs) {
				const delta = deepDiff(this.initialArgsByStoryId[story.id], this.argsByStoryId[story.id]);
				this.initialArgsByStoryId[story.id] = story.initialArgs;
				this.argsByStoryId[story.id] = story.initialArgs;
				if (delta !== DEEPLY_EQUAL) this.updateFromDelta(story, delta);
			}
		}
		updateFromDelta(story, delta) {
			const validatedDelta = validateOptions(delta, argTypesForValidation(story));
			this.argsByStoryId[story.id] = combineArgs(this.argsByStoryId[story.id], validatedDelta);
		}
		updateFromPersisted(story, persisted) {
			const mappedPersisted = mapArgsToTypes(persisted, argTypesForValidation(story));
			return this.updateFromDelta(story, mappedPersisted);
		}
		update(storyId, argsUpdate) {
			if (!(storyId in this.argsByStoryId)) throw new Error(`No args known for ${storyId} -- has it been rendered yet?`);
			this.argsByStoryId[storyId] = deleteUndefined({
				...this.argsByStoryId[storyId],
				...argsUpdate
			});
		}
	};
}));
//#endregion
//#region src/preview-api/modules/store/GlobalsStore.ts
var GlobalsStore;
var init_GlobalsStore = __esmMin((() => {
	init_client_logger();
	init_args();
	GlobalsStore = class {
		constructor({ globals = {}, globalTypes = {} }) {
			this.set({
				globals,
				globalTypes
			});
		}
		set({ globals = {}, globalTypes = {} }) {
			const delta = this.initialGlobals && deepDiff(this.initialGlobals, this.globals);
			this.allowedGlobalNames = /* @__PURE__ */ new Set([...Object.keys(globals), ...Object.keys(globalTypes)]);
			this.initialGlobals = { ...globals };
			this.globals = this.initialGlobals;
			if (delta && delta !== DEEPLY_EQUAL) this.updateFromPersisted(delta);
		}
		filterAllowedGlobals(globals) {
			return Object.entries(globals).reduce((acc, [key, value]) => {
				if (this.allowedGlobalNames.has(key)) acc[key] = value;
				else logger.warn(`Attempted to set a global (${key}) that is not defined in initial globals or globalTypes`);
				return acc;
			}, {});
		}
		updateFromPersisted(persisted) {
			const allowedUrlGlobals = this.filterAllowedGlobals(persisted);
			this.globals = combineArgs(this.globals, allowedUrlGlobals);
		}
		get() {
			return this.globals;
		}
		update(newGlobals) {
			this.globals = {
				...this.globals,
				...this.filterAllowedGlobals(newGlobals)
			};
			for (const key in newGlobals) if (newGlobals[key] === void 0) this.globals[key] = this.initialGlobals[key];
		}
	};
}));
//#endregion
//#region src/preview-api/modules/store/StoryIndexStore.ts
var import_memoizerific$1, getImportPathMap, StoryIndexStore;
var init_StoryIndexStore = __esmMin((() => {
	init_preview_errors();
	import_memoizerific$1 = /* @__PURE__ */ __toESM(require_memoizerific(), 1);
	getImportPathMap = (0, import_memoizerific$1.default)(1)((entries) => Object.values(entries).reduce((acc, entry) => {
		acc[entry.importPath] = acc[entry.importPath] || entry;
		return acc;
	}, {}));
	StoryIndexStore = class {
		constructor({ entries } = {
			v: 5,
			entries: {}
		}) {
			this.entries = entries;
		}
		entryFromSpecifier(specifier) {
			const entries = Object.values(this.entries);
			if (specifier === "*") return entries[0];
			if (typeof specifier === "string") {
				if (Object.hasOwn(this.entries, specifier)) return this.entries[specifier];
				return entries.find((entry) => entry.id.startsWith(specifier));
			}
			const { name, title } = specifier;
			return entries.find((entry) => entry.name === name && entry.title === title);
		}
		storyIdToEntry(storyId) {
			if (!Object.hasOwn(this.entries, storyId)) throw new MissingStoryAfterHmrError({ storyId });
			return this.entries[storyId];
		}
		importPathToEntry(importPath) {
			return getImportPathMap(this.entries)[importPath];
		}
	};
}));
//#endregion
//#region src/preview-api/modules/store/csf/normalizeInputTypes.ts
var normalizeType, normalizeControl, normalizeInputType, normalizeInputTypes;
var init_normalizeInputTypes = __esmMin((() => {
	init_object();
	normalizeType = (type) => {
		return typeof type === "string" ? { name: type } : type;
	};
	normalizeControl = (control) => {
		if (typeof control === "string") return {
			type: control,
			disable: false
		};
		if (control && typeof control === "object" && "type" in control && !("disable" in control)) return {
			...control,
			disable: false
		};
		return control;
	};
	normalizeInputType = (inputType, key) => {
		const { type, control, ...rest } = inputType;
		const normalized = {
			name: key,
			...rest
		};
		if (type) normalized.type = normalizeType(type);
		if (control) normalized.control = normalizeControl(control);
		else if (control === false) normalized.control = { disable: true };
		return normalized;
	};
	normalizeInputTypes = (inputTypes) => mapValues(inputTypes, normalizeInputType);
}));
//#endregion
//#region src/preview-api/modules/preview-web/render/mount-utils.ts
function mountDestructured(playFunction) {
	return playFunction != null && getUsedProps(playFunction).includes("mount");
}
/**
* Extracts a list of properties destructured from the argument of a play function, either inline or
* as the first statement in the body of the function.
*
* @param fn - The function to extract the properties from.
* @returns An array of property names.
*/
function getUsedProps(fn) {
	const [, args, body] = fn.toString().match(/[^(]*\(([^)]+)\)(?:.*{([^]+)})?/) || [];
	if (!args) return [];
	const [firstArg] = splitByComma(args);
	if (!firstArg) return [];
	const [, destructuredProps] = firstArg.match(/^{([^]+)}$/) || [];
	if (destructuredProps) return splitByComma(stripComments(destructuredProps)).map((prop) => prop.replace(/:.*|=.*/g, "").trim());
	if (!firstArg.match(/^[a-z_$][0-9a-z_$]*$/i)) return [];
	const escapedArg = firstArg.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	const [, destructuredArg] = body?.trim()?.match(new RegExp(`^(?:const|let|var)\\s*{([^}]+)}\\s*=\\s*${escapedArg};`)) || [];
	if (destructuredArg) return splitByComma(stripComments(destructuredArg)).map((prop) => prop.replace(/:.*|=.*/g, "").trim());
	return [];
}
/**
* Strips JavaScript comments from a string.
*
* @param s - The string to strip comments from.
* @returns The string with comments removed.
*/
function stripComments(s) {
	s = s.replace(/\/\/.*$/gm, "");
	s = s.replace(/\/\*[\s\S]*?\*\//g, "");
	return s;
}
/**
* Splits a string by top-level commas, ignoring commas nested within curly or square brackets.
*
* This is useful for parsing function argument lists or destructured object patterns where elements
* inside nested structures (like { a, b: [x, y], c }) should not be split.
*
* @param s - The string to split.
* @returns An array of substrings split by top-level commas.
*/
function splitByComma(s) {
	const result = [];
	const stack = [];
	let start = 0;
	for (let i = 0; i < s.length; i++) if (s[i] === "{" || s[i] === "[") stack.push(s[i] === "{" ? "}" : "]");
	else if (s[i] === stack[stack.length - 1]) stack.pop();
	else if (!stack.length && s[i] === ",") {
		const token = s.substring(start, i).trim();
		if (token) result.push(token);
		start = i + 1;
	}
	const lastToken = s.substring(start).trim();
	if (lastToken) result.push(lastToken);
	return result;
}
var init_mount_utils = __esmMin((() => {}));
//#endregion
//#region src/preview-api/modules/store/csf/normalizeArrays.ts
var normalizeArrays;
var init_normalizeArrays = __esmMin((() => {
	normalizeArrays = (array) => {
		if (Array.isArray(array)) return array;
		return array ? [array] : [];
	};
}));
//#endregion
//#region src/preview-api/modules/store/csf/normalizeStory.ts
function normalizeStory(key, storyAnnotations, meta) {
	const storyObject = storyAnnotations;
	const userStoryFn = typeof storyAnnotations === "function" ? storyAnnotations : null;
	const exportName = storyNameFromExport(key);
	const name = typeof storyObject !== "function" && storyObject.name || storyObject.storyName || exportName;
	const decorators = normalizeArrays(storyObject.decorators);
	const parameters = { ...storyObject.parameters };
	const args = { ...storyObject.args };
	const argTypes = { ...storyObject.argTypes };
	const loaders = normalizeArrays(storyObject.loaders);
	const beforeEach = normalizeArrays(storyObject.beforeEach);
	const afterEach = normalizeArrays(storyObject.afterEach);
	const { render, play, tags = [], globals = {} } = storyObject;
	return {
		moduleExport: storyAnnotations,
		id: parameters.__id || toId(meta.id, exportName),
		name,
		tags,
		decorators,
		parameters,
		args,
		argTypes: normalizeInputTypes(argTypes),
		loaders,
		beforeEach,
		afterEach,
		globals,
		...render && { render },
		...userStoryFn && { userStoryFn },
		...play && { play }
	};
}
var init_normalizeStory = __esmMin((() => {
	init_csf$1();
	init_normalizeArrays();
	init_normalizeInputTypes();
}));
//#endregion
//#region src/preview-api/modules/store/csf/normalizeComponentAnnotations.ts
function normalizeComponentAnnotations(defaultExport, title = defaultExport.title, importPath) {
	const { id, argTypes } = defaultExport;
	return {
		id: sanitize(id || title),
		...defaultExport,
		title,
		...argTypes && { argTypes: normalizeInputTypes(argTypes) },
		parameters: {
			fileName: importPath,
			...defaultExport.parameters
		}
	};
}
var init_normalizeComponentAnnotations = __esmMin((() => {
	init_csf$1();
	init_normalizeInputTypes();
}));
//#endregion
//#region src/preview-api/modules/store/csf/processCSFFile.ts
function processCSFFile(moduleExports, importPath, title) {
	const { default: defaultExport, __namedExportsOrder, ...namedExports } = moduleExports;
	const factoryStory = Object.values(namedExports).find((it) => isStory(it));
	if (factoryStory) {
		const meta = normalizeComponentAnnotations(factoryStory.meta.input, title, importPath);
		checkDisallowedParameters(meta.parameters);
		const csfFile = {
			meta,
			stories: {},
			moduleExports
		};
		Object.keys(namedExports).forEach((key) => {
			if (isExportStory(key, meta) && isStory(namedExports[key])) {
				const story = namedExports[key];
				const storyMeta = normalizeStory(key, story.input, meta);
				checkDisallowedParameters(storyMeta.parameters);
				csfFile.stories[storyMeta.id] = storyMeta;
				getStoryChildren(story).forEach((child) => {
					const name = child.input.name;
					const childId = toTestId(storyMeta.id, name);
					child.input.parameters ??= {};
					child.input.parameters.__id = childId;
					csfFile.stories[childId] = normalizeStory(name, child.input, meta);
				});
			}
		});
		csfFile.projectAnnotations = factoryStory.meta.preview.composed;
		return csfFile;
	}
	const meta = normalizeComponentAnnotations(defaultExport, title, importPath);
	checkDisallowedParameters(meta.parameters);
	const csfFile = {
		meta,
		stories: {},
		moduleExports
	};
	Object.keys(namedExports).forEach((key) => {
		if (isExportStory(key, meta)) {
			const storyMeta = normalizeStory(key, namedExports[key], meta);
			checkDisallowedParameters(storyMeta.parameters);
			csfFile.stories[storyMeta.id] = storyMeta;
		}
	});
	return csfFile;
}
var checkGlobals, checkDisallowedParameters;
var init_processCSFFile = __esmMin((() => {
	init_client_logger();
	init_csf$1();
	init_normalizeComponentAnnotations();
	init_normalizeStory();
	checkGlobals = (parameters) => {
		const { globals, globalTypes } = parameters;
		if (globals || globalTypes) logger.error("Global args/argTypes can only be set globally", JSON.stringify({
			globals,
			globalTypes
		}));
	};
	checkDisallowedParameters = (parameters) => {
		if (!parameters) return;
		checkGlobals(parameters);
	};
}));
//#endregion
//#region src/preview-api/modules/store/decorators.ts
function decorateStory(storyFn, decorator, bindWithContext) {
	const boundStoryFunction = bindWithContext(storyFn);
	return (context) => decorator(boundStoryFunction, context);
}
/**
* Currently StoryContextUpdates are allowed to have any key in the type. However, you cannot
* overwrite any of the build-it "static" keys.
*
* @param inputContextUpdate StoryContextUpdate
* @returns StoryContextUpdate
*/
function sanitizeStoryContextUpdate({ componentId, title, id, name, parameters, initialArgs, ...update } = {}) {
	delete update.argTypes;
	return update;
}
function defaultDecorateStory(storyFn, decorators) {
	const contextStore = {};
	/**
	* When you call the story function inside a decorator, e.g.:
	*
	* ```jsx
	* <div>{storyFn({ foo: 'bar' })}</div>;
	* ```
	*
	* This will override the `foo` property on the `innerContext`, which gets merged in with the
	* default context
	*/
	const bindWithContext = (decoratedStoryFn) => (update) => {
		if (!contextStore.value) throw new Error("Decorated function called without init");
		contextStore.value = {
			...contextStore.value,
			...sanitizeStoryContextUpdate(update)
		};
		return decoratedStoryFn(contextStore.value);
	};
	const decoratedWithContextStore = decorators.reduce((story, decorator) => decorateStory(story, decorator, bindWithContext), storyFn);
	return (context) => {
		contextStore.value = context;
		return decoratedWithContextStore(context);
	};
}
var init_decorators = __esmMin((() => {}));
//#endregion
//#region src/preview-api/modules/store/csf/prepareStory.ts
function prepareStory(storyAnnotations, componentAnnotations, projectAnnotations) {
	const { moduleExport, id, name } = storyAnnotations || {};
	const partialAnnotations = preparePartialAnnotations(storyAnnotations, componentAnnotations, projectAnnotations);
	const applyLoaders = async (context) => {
		const loaded = {};
		for (const loaders of [
			normalizeArrays(projectAnnotations.loaders),
			normalizeArrays(componentAnnotations.loaders),
			normalizeArrays(storyAnnotations.loaders)
		]) {
			if (context.abortSignal.aborted) return loaded;
			const loadResults = await Promise.all(loaders.map((loader) => loader(context)));
			Object.assign(loaded, ...loadResults);
		}
		return loaded;
	};
	const applyBeforeEach = async (context) => {
		const cleanupCallbacks = new Array();
		for (const beforeEach of [
			...normalizeArrays(projectAnnotations.beforeEach),
			...normalizeArrays(componentAnnotations.beforeEach),
			...normalizeArrays(storyAnnotations.beforeEach)
		]) {
			if (context.abortSignal.aborted) return cleanupCallbacks;
			const cleanup = await beforeEach(context);
			if (cleanup) cleanupCallbacks.push(cleanup);
		}
		return cleanupCallbacks;
	};
	const applyAfterEach = async (context) => {
		const reversedFinalizers = [
			...normalizeArrays(projectAnnotations.afterEach),
			...normalizeArrays(componentAnnotations.afterEach),
			...normalizeArrays(storyAnnotations.afterEach)
		].reverse();
		for (const finalizer of reversedFinalizers) {
			if (context.abortSignal.aborted) return;
			await finalizer(context);
		}
	};
	const undecoratedStoryFn = (context) => context.originalStoryFn(context.args, hideArgTypes(context));
	const { applyDecorators = defaultDecorateStory, runStep } = projectAnnotations;
	const decorators = [
		...normalizeArrays(storyAnnotations?.decorators),
		...normalizeArrays(componentAnnotations?.decorators),
		...normalizeArrays(projectAnnotations?.decorators)
	];
	const render = storyAnnotations?.userStoryFn || storyAnnotations?.render || componentAnnotations.render || projectAnnotations.render;
	const decoratedStoryFn = applyHooks(applyDecorators)(undecoratedStoryFn, decorators);
	const unboundStoryFn = (context) => decoratedStoryFn(context);
	const playFunction = storyAnnotations?.play ?? componentAnnotations?.play;
	const usesMount = mountDestructured(playFunction);
	if (!render && !usesMount) throw new NoRenderFunctionError({ id });
	const defaultMount = (context) => {
		return async () => {
			await context.renderToCanvas();
			return context.canvas;
		};
	};
	const mount = storyAnnotations.mount ?? componentAnnotations.mount ?? projectAnnotations.mount ?? defaultMount;
	const testingLibraryRender = projectAnnotations.testingLibraryRender;
	return {
		storyGlobals: {},
		...partialAnnotations,
		moduleExport,
		id,
		name,
		originalStoryFn: render,
		undecoratedStoryFn,
		unboundStoryFn,
		applyLoaders,
		applyBeforeEach,
		applyAfterEach,
		playFunction,
		runStep,
		mount,
		testingLibraryRender,
		renderToCanvas: projectAnnotations.renderToCanvas,
		usesMount
	};
}
function prepareMeta(componentAnnotations, projectAnnotations, moduleExport) {
	return {
		...preparePartialAnnotations(void 0, componentAnnotations, projectAnnotations),
		moduleExport
	};
}
function preparePartialAnnotations(storyAnnotations, componentAnnotations, projectAnnotations) {
	const defaultTags = [Tag.DEV, Tag.TEST];
	const extraTags = globalThis.DOCS_OPTIONS?.autodocs === true ? [Tag.AUTODOCS] : [];
	/**
	* DISCLAIMER: This feels like a hack but seems like it's the only way to override the autodocs
	* tag for test-fn stories. That's because the Story index does not include negated tags e.g.
	* !autodocs so the negation does not get passed through, and therefore we need to do it here.
	* Therefore, unfortunately we have to duplicate the logic here.
	*/
	const overrideTags = storyAnnotations?.tags?.includes(Tag.TEST_FN) ? [`!${Tag.AUTODOCS}`] : [];
	const tags = combineTags(...defaultTags, ...extraTags, ...projectAnnotations.tags ?? [], ...componentAnnotations.tags ?? [], ...overrideTags, ...storyAnnotations?.tags ?? []);
	const parameters = combineParameters(projectAnnotations.parameters, componentAnnotations.parameters, storyAnnotations?.parameters);
	const { argTypesEnhancers = [], argsEnhancers = [] } = projectAnnotations;
	const passedArgTypes = combineParameters(projectAnnotations.argTypes, componentAnnotations.argTypes, storyAnnotations?.argTypes);
	if (storyAnnotations) {
		const render = storyAnnotations?.userStoryFn || storyAnnotations?.render || componentAnnotations.render || projectAnnotations.render;
		parameters.__isArgsStory = render && render.length > 0;
		if (typeof parameters.docs?.source?.transform === "function") parameters.__hasSourceTransform = true;
	}
	const passedArgs = {
		...projectAnnotations.args,
		...componentAnnotations.args,
		...storyAnnotations?.args
	};
	const storyGlobals = {
		...componentAnnotations.globals,
		...storyAnnotations?.globals
	};
	const contextForEnhancers = {
		componentId: componentAnnotations.id,
		title: componentAnnotations.title,
		id: storyAnnotations?.id || componentAnnotations.id,
		name: storyAnnotations?.name || "__meta",
		component: componentAnnotations.component,
		subcomponents: componentAnnotations.subcomponents,
		tags,
		parameters,
		initialArgs: passedArgs,
		argTypes: passedArgTypes,
		storyGlobals
	};
	contextForEnhancers.argTypes = argTypesEnhancers.filter((enhancer) => {
		if (globalThis.FEATURES?.docgenServer && enhancer.secondPass) return false;
		return true;
	}).reduce((accumulatedArgTypes, enhancer) => enhancer({
		...contextForEnhancers,
		argTypes: accumulatedArgTypes
	}), contextForEnhancers.argTypes);
	const initialArgsBeforeEnhancers = { ...passedArgs };
	contextForEnhancers.initialArgs = [...argsEnhancers].reduce((accumulatedArgs, enhancer) => ({
		...accumulatedArgs,
		...enhancer({
			...contextForEnhancers,
			initialArgs: accumulatedArgs
		})
	}), initialArgsBeforeEnhancers);
	const { name, ...withoutStoryIdentifiers } = contextForEnhancers;
	return withoutStoryIdentifiers;
}
function prepareContext(context) {
	const { args: unmappedArgs } = context;
	const argsByTarget = groupArgsByTarget(context);
	const targetedContext = {
		...context,
		allArgs: context.args,
		argsByTarget,
		args: argsByTarget["UNTARGETED"] || {}
	};
	const mappedArgs = Object.entries(targetedContext.args).reduce((acc, [key, val]) => {
		if (!targetedContext.argTypes[key]?.mapping) {
			acc[key] = val;
			return acc;
		}
		const mappingFn = (originalValue) => {
			const mapping = targetedContext.argTypes[key].mapping;
			return mapping && originalValue in mapping ? mapping[originalValue] : originalValue;
		};
		acc[key] = Array.isArray(val) ? val.map(mappingFn) : mappingFn(val);
		return acc;
	}, {});
	const includedArgs = Object.entries(mappedArgs).reduce((acc, [key, val]) => {
		if (includeConditionalArg(targetedContext.argTypes[key] || {}, mappedArgs, targetedContext.globals)) acc[key] = val;
		return acc;
	}, {});
	return {
		...targetedContext,
		unmappedArgs,
		args: includedArgs
	};
}
var init_prepareStory = __esmMin((() => {
	init_csf$1();
	init_preview_errors();
	init_tags();
	init_addons$1();
	init_mount_utils();
	init_args();
	init_decorators();
	init_parameters();
	init_hideArgTypes();
	init_normalizeArrays();
}));
//#endregion
//#region src/preview-api/modules/store/filterArgTypes.ts
var matches, filterArgTypes;
var init_filterArgTypes = __esmMin((() => {
	init_object();
	matches = (name, descriptor) => Array.isArray(descriptor) ? descriptor.includes(name) : name.match(descriptor);
	filterArgTypes = (argTypes, include, exclude) => {
		if (!include && !exclude) return argTypes;
		return argTypes && pickBy(argTypes, (argType, key) => {
			const name = argType.name || key.toString();
			return !!(!include || matches(name, include)) && (!exclude || !matches(name, exclude));
		});
	};
}));
//#endregion
//#region src/preview-api/modules/store/inferControls.ts
var inferControl, inferControls;
var init_inferControls = __esmMin((() => {
	init_client_logger();
	init_object();
	init_filterArgTypes();
	init_parameters();
	inferControl = (argType, name, matchers) => {
		const { type, options } = argType;
		if (!type) return;
		if (matchers.color && matchers.color.test(name)) {
			const controlType = type.name;
			if (controlType === "string") return { control: { type: "color" } };
			if (controlType !== "enum") logger.warn(`Addon controls: Control of type color only supports string, received "${controlType}" instead`);
		}
		if (matchers.date && matchers.date.test(name)) return { control: { type: "date" } };
		switch (type.name) {
			case "array": return { control: { type: "object" } };
			case "boolean": return { control: { type: "boolean" } };
			case "string": return { control: { type: "text" } };
			case "number": return { control: { type: "number" } };
			case "enum": {
				const { value } = type;
				return {
					control: { type: value?.length <= 5 ? "radio" : "select" },
					options: value
				};
			}
			case "function":
			case "symbol": return null;
			default: return { control: { type: options ? "select" : "object" } };
		}
	};
	inferControls = (context) => {
		const { argTypes, parameters: { __isArgsStory, controls: { include = null, exclude = null, matchers = {} } = {} } } = context;
		if (!__isArgsStory) return argTypes;
		const filteredArgTypes = filterArgTypes(argTypes, include, exclude);
		return combineParameters(mapValues(filteredArgTypes, (argType, name) => {
			return argType?.type && inferControl(argType, name.toString(), matchers);
		}), filteredArgTypes);
	};
	inferControls.secondPass = true;
}));
//#endregion
//#region src/preview-api/modules/store/csf/normalizeProjectAnnotations.ts
function normalizeProjectAnnotations({ argTypes, argTypesEnhancers, decorators, loaders, beforeEach, afterEach, initialGlobals, ...annotations }) {
	return {
		...argTypes && { argTypes: normalizeInputTypes(argTypes) },
		decorators: normalizeArrays(decorators),
		loaders: normalizeArrays(loaders),
		beforeEach: normalizeArrays(beforeEach),
		afterEach: normalizeArrays(afterEach),
		argTypesEnhancers: [
			...argTypesEnhancers || [],
			inferArgTypes,
			inferControls
		],
		initialGlobals,
		...annotations
	};
}
var init_normalizeProjectAnnotations = __esmMin((() => {
	init_inferArgTypes();
	init_inferControls();
	init_normalizeArrays();
	init_normalizeInputTypes();
}));
//#endregion
//#region src/preview-api/modules/store/csf/beforeAll.ts
var composeBeforeAllHooks;
var init_beforeAll = __esmMin((() => {
	composeBeforeAllHooks = (hooks) => {
		return async () => {
			const cleanups = [];
			for (const hook of hooks) {
				const cleanup = await hook();
				if (cleanup) cleanups.unshift(cleanup);
			}
			return async () => {
				for (const cleanup of cleanups) await cleanup();
			};
		};
	};
}));
//#endregion
//#region src/preview-api/modules/store/csf/stepRunners.ts
/**
* Compose step runners to create a single step runner that applies each step runner in order.
*
* A step runner is a function that takes a defined step:
*
* @example
*
* ```ts
* step('label', () => {});
* ```
*
* ...and runs it. The prototypical example is from `core/interactions` where the step runner will
* decorate all instrumented code inside the step with information about the label.
*
* In theory it is possible to have more than one addon that wants to run steps; they can be
* composed together in a similar fashion to decorators. In some ways step runners are like
* decorators except it is not intended that they change the context or the play function.
*
* The basic implementation of a step runner is `async (label, play, context) => play(context)` --
* in fact this is what `composeStepRunners([])` will do.
*
* @param stepRunners An array of StepRunner
* @returns A StepRunner that is the composition of the arguments
*/
function composeStepRunners(stepRunners) {
	return async (label, play, playContext) => {
		await stepRunners.reduceRight((innerPlay, stepRunner) => async () => stepRunner(label, innerPlay, playContext), async () => play(playContext))();
	};
}
var init_stepRunners = __esmMin((() => {}));
//#endregion
//#region src/preview-api/modules/store/csf/composeConfigs.ts
function getField(moduleExportList, field) {
	return moduleExportList.map((xs) => xs.default?.[field] ?? xs[field]).filter(Boolean);
}
function getArrayField(moduleExportList, field) {
	return getField(moduleExportList, field).reduce((prev, cur) => {
		const normalized = normalizeArrays(cur);
		return [...prev, ...normalized];
	}, []);
}
function getObjectField(moduleExportList, field) {
	return Object.assign({}, ...getField(moduleExportList, field));
}
function getSingletonField(moduleExportList, field) {
	return getField(moduleExportList, field).pop();
}
function composeConfigs(moduleExportList) {
	const allArgTypeEnhancers = getArrayField(moduleExportList, "argTypesEnhancers");
	const stepRunners = getField(moduleExportList, "runStep");
	const beforeAllHooks = getArrayField(moduleExportList, "beforeAll");
	return {
		parameters: combineParameters(...getField(moduleExportList, "parameters")),
		decorators: getArrayField([...moduleExportList].reverse(), "decorators"),
		args: getObjectField(moduleExportList, "args"),
		argsEnhancers: getArrayField(moduleExportList, "argsEnhancers"),
		argTypes: getObjectField(moduleExportList, "argTypes"),
		argTypesEnhancers: [...allArgTypeEnhancers.filter((e) => !e.secondPass), ...allArgTypeEnhancers.filter((e) => e.secondPass)],
		initialGlobals: getObjectField(moduleExportList, "initialGlobals"),
		globalTypes: getObjectField(moduleExportList, "globalTypes"),
		loaders: getArrayField(moduleExportList, "loaders"),
		beforeAll: composeBeforeAllHooks(beforeAllHooks),
		beforeEach: getArrayField(moduleExportList, "beforeEach"),
		afterEach: getArrayField(moduleExportList, "afterEach"),
		render: getSingletonField(moduleExportList, "render"),
		renderToCanvas: getSingletonField(moduleExportList, "renderToCanvas"),
		applyDecorators: getSingletonField(moduleExportList, "applyDecorators"),
		runStep: composeStepRunners(stepRunners),
		tags: getArrayField(moduleExportList, "tags"),
		mount: getSingletonField(moduleExportList, "mount"),
		testingLibraryRender: getSingletonField(moduleExportList, "testingLibraryRender")
	};
}
var init_composeConfigs = __esmMin((() => {
	init_parameters();
	init_beforeAll();
	init_normalizeArrays();
	init_stepRunners();
}));
//#endregion
//#region src/preview-api/modules/store/csf/composeProjectAnnotationsWithCore.ts
/**
* Composes project annotations together, prepending Storybook's core annotations unless they are
* already present, and flags the result via {@link markAsComposedWithCoreAnnotations} so later
* composition does not add them a second time.
*
* Core annotations carry behavior that must be applied exactly once per realm: decorators, loaders,
* `beforeEach`, and the `beforeAll` hooks that register the built-in open services (`core/docgen`,
* `core/story-docs`). CSF4 previews (`definePreview`) already fold the core annotations into their
* `composed` result and mark it; plain CSF1-3 previews do not. Every entrypoint that runs `beforeAll`
* or builds the story store off the raw project annotations (the browser preview, the store, and
* portable stories) funnels them through here so the behavior is identical across all of them.
*
* Pass the *raw* annotation modules (not pre-composed) so the CSF4 marker survives the
* `hasCoreAnnotations` check. The result is composed but NOT normalized — callers that need a
* {@link NormalizedProjectAnnotations} should run `normalizeProjectAnnotations` on top.
*/
function composeProjectAnnotationsWithCore(annotations) {
	const definedAnnotations = annotations.filter(Boolean);
	return markAsComposedWithCoreAnnotations(composeConfigs(definedAnnotations.some((annotation) => hasCoreAnnotations(annotation)) ? definedAnnotations : [...getCoreAnnotations(), ...definedAnnotations]));
}
var init_composeProjectAnnotationsWithCore = __esmMin((() => {
	init_csf$1();
	init_composeConfigs();
}));
//#endregion
//#region src/preview-api/modules/preview-web/render/animation-utils.ts
function isTestEnvironment() {
	return !!globalThis.__vitest_browser__;
}
/** Snap document-timeline CSS animations and transitions. Finite animations finish when `atEnd` is true; otherwise they pause at t=0. */
function pauseAnimations(atEnd = true) {
	if (!("document" in globalThis && "createElement" in globalThis.document && "getAnimations" in globalThis.document)) return () => {};
	const previousStates = [];
	const handledAnimations = /* @__PURE__ */ new WeakSet();
	const pauseAllAnimations = () => {
		const animationRoots = [globalThis.document, ...getShadowRoots(globalThis.document)];
		for (const animation of animationRoots.flatMap((root) => root?.getAnimations?.() || [])) {
			if (!isDocumentAnimation(animation) || handledAnimations.has(animation) && animation.playState !== "running") continue;
			handledAnimations.add(animation);
			previousStates.push({
				animation,
				playState: animation.playState,
				currentTime: animation.currentTime
			});
			if (atEnd && isFiniteAnimation(animation)) try {
				animation.finish();
			} catch {
				animation.pause();
				animation.currentTime = 0;
			}
			else {
				animation.pause();
				animation.currentTime = 0;
			}
		}
		document.body?.clientHeight;
	};
	addEventListener("animationstart", pauseAllAnimations);
	addEventListener("transitionrun", pauseAllAnimations);
	pauseAllAnimations();
	return () => {
		removeEventListener("animationstart", pauseAllAnimations);
		removeEventListener("transitionrun", pauseAllAnimations);
		while (previousStates.length > 0) {
			const { animation, playState, currentTime } = previousStates.pop();
			try {
				animation.currentTime = currentTime;
				if (playState === "paused") animation.pause();
				else if (playState === "running") animation.play();
			} catch {}
		}
	};
}
async function waitForAnimations(signal) {
	if (!("document" in globalThis && "getAnimations" in globalThis.document && "querySelectorAll" in globalThis.document)) return;
	let timedOut = false;
	await Promise.race([new Promise((resolve) => {
		setTimeout(() => {
			const checkAnimationsFinished = async () => {
				if (timedOut || signal?.aborted) return;
				const runningAnimations = [globalThis.document, ...getShadowRoots(globalThis.document)].flatMap((root) => root?.getAnimations?.() || []).filter((animation) => animation.playState === "running" && animation.timeline instanceof DocumentTimeline && isFiniteAnimation(animation));
				if (runningAnimations.length > 0) {
					await Promise.allSettled(runningAnimations.map(async (animation) => animation.finished));
					await checkAnimationsFinished();
				}
			};
			checkAnimationsFinished().then(resolve);
		}, 100);
	}), new Promise((resolve) => setTimeout(() => {
		timedOut = true;
		resolve(void 0);
	}, ANIMATION_TIMEOUT))]);
}
function getShadowRoots(doc) {
	return [doc, ...doc.querySelectorAll("*")].reduce((acc, el) => {
		if ("shadowRoot" in el && el.shadowRoot) acc.push(el.shadowRoot, ...getShadowRoots(el.shadowRoot));
		return acc;
	}, []);
}
function isDocumentAnimation(anim) {
	return (anim instanceof CSSAnimation || anim instanceof CSSTransition) && anim.timeline instanceof DocumentTimeline;
}
function isFiniteAnimation(anim) {
	return !(anim.effect instanceof KeyframeEffect && anim.effect.getTiming().iterations === Infinity);
}
var ANIMATION_TIMEOUT;
var init_animation_utils = __esmMin((() => {
	ANIMATION_TIMEOUT = 5e3;
}));
//#endregion
//#region src/preview-api/modules/store/reporter-api.ts
var ReporterAPI;
var init_reporter_api = __esmMin((() => {
	ReporterAPI = class {
		constructor() {
			this.reports = [];
		}
		async addReport(report) {
			this.reports.push(report);
		}
	};
}));
//#endregion
//#region src/preview-api/modules/store/csf/csf-factory-utils.ts
function getCsfFactoryAnnotations(story, meta, projectAnnotations) {
	return isStory(story) ? {
		story: story.input,
		meta: story.meta.input,
		preview: story.meta.preview.composed
	} : {
		story,
		meta: isMeta(meta) ? meta.input : meta,
		preview: projectAnnotations
	};
}
var init_csf_factory_utils = __esmMin((() => {
	init_csf$1();
}));
//#endregion
//#region src/preview-api/modules/store/csf/portable-stories.ts
function setDefaultProjectAnnotations(_defaultProjectAnnotations) {
	globalThis.defaultProjectAnnotations = _defaultProjectAnnotations;
}
function setProjectAnnotations(projectAnnotations) {
	if (globalThis.__STORYBOOK_ADDON_VITEST_PROJECT_ANNOTATIONS_APPLIED__) throw new ProjectAnnotationsAlreadyAppliedError();
	globalThis.__STORYBOOK_SET_PROJECT_ANNOTATIONS_CALLED__ = true;
	const annotations = Array.isArray(projectAnnotations) ? projectAnnotations : [projectAnnotations];
	globalThis.globalProjectAnnotations = composeProjectAnnotationsWithCore([globalThis.defaultProjectAnnotations ?? {}, ...annotations]);
	return globalThis.globalProjectAnnotations ?? {};
}
function composeStory(storyAnnotations, componentAnnotations, projectAnnotations, defaultConfig, exportsName) {
	if (storyAnnotations === void 0) throw new Error("Expected a story but received undefined.");
	componentAnnotations.title = componentAnnotations.title ?? DEFAULT_STORY_TITLE;
	const normalizedComponentAnnotations = normalizeComponentAnnotations(componentAnnotations);
	const storyName = exportsName || storyAnnotations.storyName || storyAnnotations.name || DEFAULT_STORY_NAME;
	const normalizedStory = normalizeStory(storyName, storyAnnotations, normalizedComponentAnnotations);
	const normalizedProjectAnnotations = normalizeProjectAnnotations(composeConfigs([defaultConfig ?? globalThis.globalProjectAnnotations ?? {}, projectAnnotations ?? {}]));
	const story = prepareStory(normalizedStory, normalizedComponentAnnotations, normalizedProjectAnnotations);
	const globals = {
		...normalizedProjectAnnotations.initialGlobals,
		...story.storyGlobals
	};
	const reporting = new ReporterAPI();
	const initializeContext = (extraArgs) => {
		const context = prepareContext({
			hooks: new HooksContext(),
			globals,
			args: {
				...story.initialArgs,
				...extraArgs
			},
			viewMode: "story",
			reporting,
			loaded: {},
			abortSignal: new AbortController().signal,
			step: (label, play) => story.runStep(label, play, hideArgTypes(context)),
			canvasElement: null,
			canvas: {},
			userEvent: {},
			globalTypes: normalizedProjectAnnotations.globalTypes,
			...story,
			context: null,
			mount: null
		});
		context.parameters.__isPortableStory = true;
		context.context = context;
		if (story.renderToCanvas) context.renderToCanvas = async () => {
			const unmount = await story.renderToCanvas?.({
				componentId: story.componentId,
				title: story.title,
				id: story.id,
				name: story.name,
				tags: story.tags,
				showMain: () => {},
				showError: (error) => {
					throw new Error(`${error.title}\n${error.description}`);
				},
				showException: (error) => {
					throw error;
				},
				forceRemount: true,
				storyContext: context,
				storyFn: () => story.unboundStoryFn(context),
				unboundStoryFn: story.unboundStoryFn
			}, context.canvasElement);
			if (unmount) cleanups.push(unmount);
			const hooks = context.hooks;
			cleanups.push(() => hooks.clean());
			hooks.renderListener(context.id);
		};
		context.mount = story.mount(context);
		return context;
	};
	let loadedContext;
	const play = async (extraContext) => {
		const context = initializeContext();
		context.canvasElement ??= globalThis?.document?.body;
		if (loadedContext) context.loaded = loadedContext.loaded;
		Object.assign(context, extraContext);
		return story.playFunction(hideArgTypes(context));
	};
	const run = (extraContext) => {
		const context = initializeContext();
		Object.assign(context, extraContext);
		return runStory(story, context);
	};
	const playFunction = story.playFunction ? play : void 0;
	return Object.assign(function storyFn(extraArgs) {
		const context = initializeContext(extraArgs);
		if (loadedContext) context.loaded = loadedContext.loaded;
		return story.unboundStoryFn(context);
	}, {
		id: story.id,
		storyName,
		load: async () => {
			for (const callback of [...cleanups].reverse()) await callback();
			cleanups.length = 0;
			const context = initializeContext();
			const hookContext = hideArgTypes(context);
			context.loaded = await story.applyLoaders(hookContext);
			cleanups.push(...(await story.applyBeforeEach(hookContext)).filter(Boolean));
			loadedContext = context;
		},
		globals,
		args: story.initialArgs,
		parameters: story.parameters,
		argTypes: story.argTypes,
		play: playFunction,
		run,
		reporting,
		tags: story.tags
	});
}
function composeStories(storiesImport, globalConfig, composeStoryFn = defaultComposeStory) {
	const { default: metaExport, __esModule, __namedExportsOrder, ...stories } = storiesImport;
	let meta = metaExport;
	return Object.entries(stories).reduce((storiesMap, [exportsName, story]) => {
		const { story: storyAnnotations, meta: componentAnnotations } = getCsfFactoryAnnotations(story);
		if (!meta && componentAnnotations) meta = componentAnnotations;
		if (!isExportStory(exportsName, meta)) return storiesMap;
		return Object.assign(storiesMap, { [exportsName]: composeStoryFn(storyAnnotations, meta, globalConfig, exportsName) });
	}, {});
}
async function runStory(story, context) {
	for (const callback of [...cleanups].reverse()) await callback();
	cleanups.length = 0;
	const hookContext = hideArgTypes(context);
	if (!context.canvasElement) {
		const container = document.createElement("div");
		globalThis?.document?.body?.appendChild(container);
		context.canvasElement = container;
		cleanups.push(() => {
			if (globalThis?.document?.body?.contains(container)) globalThis?.document?.body?.removeChild(container);
		});
	}
	context.loaded = await story.applyLoaders(hookContext);
	if (context.abortSignal.aborted) return;
	cleanups.push(...(await story.applyBeforeEach(hookContext)).filter(Boolean));
	const playFunction = story.playFunction;
	const isMountDestructured = story.usesMount;
	if (!isMountDestructured) await context.mount();
	if (context.abortSignal.aborted) return;
	if (playFunction) {
		if (!isMountDestructured) context.mount = async () => {
			throw new MountMustBeDestructuredError({ playFunction: playFunction.toString() });
		};
		await playFunction(hookContext);
	}
	let cleanUp;
	if (isTestEnvironment()) cleanUp = pauseAnimations();
	else await waitForAnimations(context.abortSignal);
	try {
		await story.applyAfterEach(hookContext);
	} finally {
		await cleanUp?.();
	}
}
var DEFAULT_STORY_TITLE, DEFAULT_STORY_NAME, cleanups, defaultComposeStory;
var init_portable_stories = __esmMin((() => {
	init_csf$1();
	init_preview_errors();
	init_addons();
	init_animation_utils();
	init_reporter_api();
	init_composeConfigs();
	init_composeProjectAnnotationsWithCore();
	init_csf_factory_utils();
	init_normalizeComponentAnnotations();
	init_normalizeProjectAnnotations();
	init_normalizeStory();
	init_hideArgTypes();
	init_prepareStory();
	DEFAULT_STORY_TITLE = "ComposedStory";
	DEFAULT_STORY_NAME = "Unnamed Story";
	cleanups = [];
	defaultComposeStory = (story, component, project, exportsName) => composeStory(story, component, project, {}, exportsName);
}));
//#endregion
//#region src/preview-api/modules/store/csf/index.ts
var init_csf = __esmMin((() => {
	init_normalizeInputTypes();
	init_normalizeStory();
	init_processCSFFile();
	init_prepareStory();
	init_hideArgTypes();
	init_normalizeComponentAnnotations();
	init_normalizeProjectAnnotations();
	init_normalizeArrays();
	init_composeConfigs();
	init_composeProjectAnnotationsWithCore();
	init_stepRunners();
	init_portable_stories();
	init_csf_factory_utils();
}));
//#endregion
//#region src/preview-api/modules/store/StoryStore.ts
/**
* Compose and normalize the project annotations for the store, prepending the core annotations via
* {@link composeProjectAnnotationsWithCore} (CSF4 previews are detected and not double-composed).
*/
function composeProjectAnnotations(projectAnnotations) {
	return normalizeProjectAnnotations(composeProjectAnnotationsWithCore([projectAnnotations]));
}
var import_memoizerific, CSF_CACHE_SIZE, STORY_CACHE_SIZE, StoryStore;
var init_StoryStore = __esmMin((() => {
	init_preview_errors();
	import_memoizerific = /* @__PURE__ */ __toESM(require_memoizerific(), 1);
	init_addons$1();
	init_ArgsStore();
	init_GlobalsStore();
	init_StoryIndexStore();
	init_csf();
	init_reporter_api();
	CSF_CACHE_SIZE = 1e3;
	STORY_CACHE_SIZE = 1e4;
	StoryStore = class {
		constructor(storyIndex, importFn, projectAnnotations) {
			this.importFn = importFn;
			this.storyIndex = new StoryIndexStore(storyIndex);
			this.projectAnnotations = composeProjectAnnotations(projectAnnotations);
			const { initialGlobals, globalTypes } = this.projectAnnotations;
			this.args = new ArgsStore();
			this.userGlobals = new GlobalsStore({
				globals: initialGlobals,
				globalTypes
			});
			this.hooks = {};
			this.cleanupCallbacks = {};
			this.processCSFFileWithCache = (0, import_memoizerific.default)(CSF_CACHE_SIZE)(processCSFFile);
			this.prepareMetaWithCache = (0, import_memoizerific.default)(CSF_CACHE_SIZE)(prepareMeta);
			this.prepareStoryWithCache = (0, import_memoizerific.default)(STORY_CACHE_SIZE)(prepareStory);
		}
		setProjectAnnotations(projectAnnotations) {
			this.projectAnnotations = normalizeProjectAnnotations(projectAnnotations);
			const { initialGlobals, globalTypes } = projectAnnotations;
			this.userGlobals.set({
				globals: initialGlobals,
				globalTypes
			});
		}
		async onStoriesChanged({ importFn, storyIndex }) {
			if (importFn) this.importFn = importFn;
			if (storyIndex) this.storyIndex.entries = storyIndex.entries;
			if (this.cachedCSFFiles) await this.cacheAllCSFFiles();
		}
		async storyIdToEntry(storyId) {
			return this.storyIndex.storyIdToEntry(storyId);
		}
		async loadCSFFileByStoryId(storyId) {
			const { importPath, title } = this.storyIndex.storyIdToEntry(storyId);
			const moduleExports = await this.importFn(importPath);
			return this.processCSFFileWithCache(moduleExports, importPath, title);
		}
		async loadAllCSFFiles() {
			const importPaths = {};
			Object.entries(this.storyIndex.entries).forEach(([storyId, { importPath }]) => {
				importPaths[importPath] = storyId;
			});
			return (await Promise.all(Object.entries(importPaths).map(async ([importPath, storyId]) => ({
				importPath,
				csfFile: await this.loadCSFFileByStoryId(storyId)
			})))).reduce((acc, { importPath, csfFile }) => {
				acc[importPath] = csfFile;
				return acc;
			}, {});
		}
		async cacheAllCSFFiles() {
			this.cachedCSFFiles = await this.loadAllCSFFiles();
		}
		preparedMetaFromCSFFile({ csfFile }) {
			const componentAnnotations = csfFile.meta;
			return this.prepareMetaWithCache(componentAnnotations, this.projectAnnotations, csfFile.moduleExports.default);
		}
		async loadStory({ storyId }) {
			const csfFile = await this.loadCSFFileByStoryId(storyId);
			return this.storyFromCSFFile({
				storyId,
				csfFile
			});
		}
		storyFromCSFFile({ storyId, csfFile }) {
			const storyAnnotations = csfFile.stories[storyId];
			if (!storyAnnotations) throw new MissingStoryFromCsfFileError({ storyId });
			const componentAnnotations = csfFile.meta;
			const story = this.prepareStoryWithCache(storyAnnotations, componentAnnotations, csfFile.projectAnnotations ?? this.projectAnnotations);
			this.args.setInitial(story);
			this.hooks[story.id] = this.hooks[story.id] || new HooksContext();
			return story;
		}
		componentStoriesFromCSFFile({ csfFile }) {
			return Object.keys(this.storyIndex.entries).filter((storyId) => !!csfFile.stories[storyId]).map((storyId) => this.storyFromCSFFile({
				storyId,
				csfFile
			}));
		}
		async loadEntry(id) {
			const entry = await this.storyIdToEntry(id);
			const storyImports = entry.type === "docs" ? entry.storiesImports : [];
			const [entryExports, ...csfFiles] = await Promise.all([this.importFn(entry.importPath), ...storyImports.map((storyImportPath) => {
				const firstStoryEntry = this.storyIndex.importPathToEntry(storyImportPath);
				return this.loadCSFFileByStoryId(firstStoryEntry.id);
			})]);
			return {
				entryExports,
				csfFiles
			};
		}
		getStoryContext(story, { forceInitialArgs = false } = {}) {
			const userGlobals = this.userGlobals.get();
			const { initialGlobals } = this.userGlobals;
			const reporting = new ReporterAPI();
			return prepareContext({
				...story,
				args: forceInitialArgs ? story.initialArgs : this.args.get(story.id),
				initialGlobals,
				globalTypes: this.projectAnnotations.globalTypes,
				userGlobals,
				reporting,
				globals: {
					...userGlobals,
					...story.storyGlobals
				},
				hooks: this.hooks[story.id]
			});
		}
		addCleanupCallbacks(story, ...callbacks) {
			this.cleanupCallbacks[story.id] = (this.cleanupCallbacks[story.id] || []).concat(callbacks);
		}
		async cleanupStory(story) {
			this.hooks[story.id].clean();
			const callbacks = this.cleanupCallbacks[story.id];
			if (callbacks) for (const callback of [...callbacks].reverse()) await callback();
			delete this.cleanupCallbacks[story.id];
		}
		extract(options = { includeDocsOnly: false }) {
			const { cachedCSFFiles } = this;
			console.log("extract: extracting stories", cachedCSFFiles);
			if (!cachedCSFFiles) throw new CalledExtractOnStoreError();
			const stories = Object.entries(this.storyIndex.entries).reduce((acc, [storyId, entry]) => {
				if (entry.type === "docs") return acc;
				const csfFile = cachedCSFFiles[entry.importPath];
				const story = this.storyFromCSFFile({
					storyId,
					csfFile
				});
				if (!options.includeDocsOnly && story.parameters.docsOnly) return acc;
				acc[storyId] = Object.entries(story).reduce((storyAcc, [key, value]) => {
					if (key === "moduleExport") return storyAcc;
					if (typeof value === "function") return storyAcc;
					if (Array.isArray(value)) return Object.assign(storyAcc, { [key]: value.slice().sort() });
					return Object.assign(storyAcc, { [key]: value });
				}, {
					args: story.initialArgs,
					globals: {
						...this.userGlobals.initialGlobals,
						...this.userGlobals.globals,
						...story.storyGlobals
					},
					storyId: entry.parent ? entry.parent : storyId,
					kind: story.title,
					story: entry.subtype === "test" ? entry.parentName : story.name
				});
				return acc;
			}, {});
			console.log("extract: stories", stories);
			return stories;
		}
	};
}));
//#endregion
//#region src/preview-api/modules/store/hooks.ts
var init_hooks = __esmMin((() => {}));
//#endregion
//#region src/preview-api/modules/store/index.ts
var init_store$1 = __esmMin((() => {
	init_StoryStore();
	init_parameters();
	init_filterArgTypes();
	init_inferControls();
	init_csf();
	init_hooks();
	init_decorators();
	init_args();
	init_autoTitle();
	init_sortStories();
	init_reporter_api();
}));
//#endregion
//#region src/preview-api/store.ts
var init_store = __esmMin((() => {
	init_store$1();
}));
//#endregion
//#region src/preview-api/modules/preview-web/render/Render.ts
var PREPARE_ABORTED;
var init_Render = __esmMin((() => {
	PREPARE_ABORTED = /* @__PURE__ */ new Error("prepareAborted");
}));
//#endregion
//#region src/preview-api/modules/preview-web/render/StoryRender.ts
function serializeError(error) {
	try {
		const { name = "Error", message = String(error), stack } = error;
		return {
			name,
			message,
			stack
		};
	} catch (e) {
		return {
			name: "Error",
			message: String(error)
		};
	}
}
var AbortController$1, StoryRender;
var init_StoryRender = __esmMin((() => {
	init_core_events();
	init_preview_errors();
	init_store$1();
	init_Render();
	init_animation_utils();
	({AbortController: AbortController$1} = globalThis);
	StoryRender = class {
		constructor(channel, store, renderToScreen, callbacks, id, viewMode, renderOptions = {
			autoplay: true,
			forceInitialArgs: false
		}, story) {
			this.channel = channel;
			this.store = store;
			this.renderToScreen = renderToScreen;
			this.callbacks = callbacks;
			this.id = id;
			this.viewMode = viewMode;
			this.renderOptions = renderOptions;
			this.type = "story";
			this.notYetRendered = true;
			this.rerenderEnqueued = false;
			this.disableKeyListeners = false;
			this.teardownRender = () => {};
			this.torndown = false;
			this.abortController = new AbortController$1();
			this.renderId = Date.now();
			if (story) {
				this.story = story;
				this.phase = "preparing";
			}
		}
		async runPhase(signal, phase, phaseFn) {
			this.phase = phase;
			this.channel.emit(STORY_RENDER_PHASE_CHANGED, {
				newPhase: this.phase,
				renderId: this.renderId,
				storyId: this.id
			});
			if (phaseFn) {
				await phaseFn();
				this.checkIfAborted(signal);
			}
		}
		checkIfAborted(signal) {
			if (signal.aborted && signal === this.abortController.signal && ![
				"finished",
				"aborted",
				"errored"
			].includes(this.phase)) {
				this.phase = "aborted";
				this.channel.emit(STORY_RENDER_PHASE_CHANGED, {
					newPhase: this.phase,
					renderId: this.renderId,
					storyId: this.id
				});
			}
			return signal.aborted;
		}
		async prepare() {
			await this.runPhase(this.abortController.signal, "preparing", async () => {
				this.story = await this.store.loadStory({ storyId: this.id });
			});
			if (this.abortController.signal.aborted) {
				await this.store.cleanupStory(this.story);
				throw PREPARE_ABORTED;
			}
		}
		isEqual(other) {
			return !!(this.id === other.id && this.story && this.story === other.story);
		}
		isPreparing() {
			return ["preparing"].includes(this.phase);
		}
		isPending() {
			return [
				"loading",
				"beforeEach",
				"rendering",
				"playing",
				"afterEach"
			].includes(this.phase);
		}
		async renderToElement(canvasElement) {
			this.canvasElement = canvasElement;
			return this.render({
				initial: true,
				forceRemount: true
			});
		}
		storyContext() {
			if (!this.story) throw new Error(`Cannot call storyContext before preparing`);
			const { forceInitialArgs } = this.renderOptions;
			return this.store.getStoryContext(this.story, { forceInitialArgs });
		}
		async render({ initial = false, forceRemount = false } = {}) {
			const { canvasElement } = this;
			if (!this.story) throw new Error("cannot render when not prepared");
			const story = this.story;
			if (!canvasElement) throw new Error("cannot render when canvasElement is unset");
			const { id, componentId, title, name, tags, applyLoaders, applyBeforeEach, applyAfterEach, unboundStoryFn, playFunction, runStep } = story;
			if (forceRemount && !initial) {
				this.cancelRender();
				this.abortController = new AbortController$1();
			}
			const abortSignal = this.abortController.signal;
			let mounted = false;
			const isMountDestructured = story.usesMount;
			try {
				const context = {
					...this.storyContext(),
					viewMode: this.viewMode,
					abortSignal,
					canvasElement,
					loaded: {},
					step: (label, play) => runStep(label, play, hookContext),
					context: null,
					canvas: {},
					userEvent: {},
					renderToCanvas: async () => {
						const teardown = await this.renderToScreen(renderContext, canvasElement);
						this.teardownRender = teardown || (() => {});
						mounted = true;
					},
					mount: async (...args) => {
						this.callbacks.showStoryDuringRender?.();
						let mountReturn = null;
						await this.runPhase(abortSignal, "rendering", async () => {
							mountReturn = await story.mount(context)(...args);
						});
						if (isMountDestructured) await this.runPhase(abortSignal, "playing");
						return mountReturn;
					}
				};
				context.context = context;
				const hookContext = hideArgTypes(context);
				const renderContext = {
					componentId,
					title,
					id,
					name,
					tags,
					...this.callbacks,
					showError: (error) => {
						this.phase = "errored";
						return this.callbacks.showError(error);
					},
					showException: (error) => {
						this.phase = "errored";
						return this.callbacks.showException(error);
					},
					forceRemount: forceRemount || this.notYetRendered,
					storyContext: context,
					storyFn: () => unboundStoryFn(context),
					unboundStoryFn
				};
				await this.runPhase(abortSignal, "loading", async () => {
					context.loaded = await applyLoaders(hookContext);
				});
				if (abortSignal.aborted) return;
				const cleanupCallbacks = await applyBeforeEach(hookContext);
				this.store.addCleanupCallbacks(story, ...cleanupCallbacks);
				if (this.checkIfAborted(abortSignal)) return;
				if (!mounted && !isMountDestructured) await context.mount();
				this.notYetRendered = false;
				if (abortSignal.aborted) return;
				const ignoreUnhandledErrors = this.story.parameters?.test?.dangerouslyIgnoreUnhandledErrors === true;
				const unhandledErrors = /* @__PURE__ */ new Set();
				const onError = (event) => {
					if (event.error) unhandledErrors.add(event.error);
				};
				const onUnhandledRejection = (event) => {
					if (event.reason) unhandledErrors.add(event.reason);
				};
				if (this.renderOptions.autoplay && forceRemount && playFunction && this.phase !== "errored") {
					window?.addEventListener?.("error", onError);
					window?.addEventListener?.("unhandledrejection", onUnhandledRejection);
					this.disableKeyListeners = true;
					try {
						if (!isMountDestructured) {
							context.mount = async () => {
								throw new MountMustBeDestructuredError({ playFunction: playFunction.toString() });
							};
							await this.runPhase(abortSignal, "playing", async () => playFunction(hookContext));
						} else await playFunction(hookContext);
						if (!mounted) throw new NoStoryMountedError();
						this.checkIfAborted(abortSignal);
						if (!ignoreUnhandledErrors && unhandledErrors.size > 0) await this.runPhase(abortSignal, "errored");
						else await this.runPhase(abortSignal, "played");
					} catch (error) {
						this.callbacks.showStoryDuringRender?.();
						await this.runPhase(abortSignal, "errored", async () => {
							this.channel.emit(PLAY_FUNCTION_THREW_EXCEPTION, serializeError(error));
						});
						if (this.story.parameters.throwPlayFunctionExceptions !== false) throw error;
						console.error(error);
					}
					if (!ignoreUnhandledErrors && unhandledErrors.size > 0) this.channel.emit(UNHANDLED_ERRORS_WHILE_PLAYING, Array.from(unhandledErrors).map(serializeError));
					this.disableKeyListeners = false;
					window?.removeEventListener?.("unhandledrejection", onUnhandledRejection);
					window?.removeEventListener?.("error", onError);
					if (abortSignal.aborted) return;
				}
				await this.runPhase(abortSignal, "completing", async () => {
					if (isTestEnvironment()) this.store.addCleanupCallbacks(story, pauseAnimations());
					else await waitForAnimations(abortSignal);
				});
				if (abortSignal.aborted) return;
				await this.runPhase(abortSignal, "completed", async () => {
					this.channel.emit(STORY_RENDERED, id);
				});
				if (this.phase !== "errored") await this.runPhase(abortSignal, "afterEach", async () => {
					await applyAfterEach(hookContext);
				});
				const hasUnhandledErrors = !ignoreUnhandledErrors && unhandledErrors.size > 0;
				const hasSomeReportsFailed = context.reporting.reports.some((report) => report.status === "failed");
				const hasStoryErrored = hasUnhandledErrors || hasSomeReportsFailed;
				await this.runPhase(abortSignal, "finished", async () => this.channel.emit(STORY_FINISHED, {
					storyId: id,
					status: hasStoryErrored ? "error" : "success",
					reporters: context.reporting.reports
				}));
			} catch (err) {
				this.phase = "errored";
				this.callbacks.showException(err);
				await this.runPhase(abortSignal, "finished", async () => this.channel.emit(STORY_FINISHED, {
					storyId: id,
					status: "error",
					reporters: []
				}));
			}
			if (this.rerenderEnqueued) {
				this.rerenderEnqueued = false;
				this.render();
			}
		}
		/**
		* Rerender the story. If the story is currently pending (loading/rendering), the rerender will be
		* enqueued, and will be executed after the current render is completed. Rerendering while playing
		* will not be enqueued, and will be executed immediately, to support rendering args changes while
		* playing.
		*/
		async rerender() {
			if (this.isPending() && this.phase !== "playing") this.rerenderEnqueued = true;
			else return this.render();
		}
		async remount() {
			await this.teardown();
			return this.render({ forceRemount: true });
		}
		cancelRender() {
			this.abortController.abort();
		}
		cancelPlayFunction() {
			if (this.phase === "playing") {
				this.abortController.abort();
				this.runPhase(this.abortController.signal, "aborted");
			}
		}
		async teardown({ keepRenderedDom = false } = {}) {
			this.torndown = true;
			this.cancelRender();
			if (this.story) await this.store.cleanupStory(this.story);
			for (let i = 0; i < 3; i += 1) {
				if (!this.isPending()) {
					if (!keepRenderedDom) await this.teardownRender();
					return;
				}
				await new Promise((resolve) => setTimeout(resolve, 0));
			}
			window?.location?.reload?.();
			await new Promise(() => {});
		}
	};
}));
//#endregion
//#region src/preview-api/modules/preview-web/Preview.tsx
var STORY_INDEX_PATH, fetch$1, Preview;
var init_Preview = __esmMin((() => {
	init_client_logger();
	init_core_events();
	init_preview_errors();
	init_store();
	init_addons$1();
	init_StoryRender();
	STORY_INDEX_PATH = "./index.json";
	({fetch: fetch$1} = globalThis);
	Preview = class {
		constructor(importFn, getProjectAnnotations, channel = addons.getChannel(), shouldInitialize = true) {
			this.importFn = importFn;
			this.getProjectAnnotations = getProjectAnnotations;
			this.channel = channel;
			this.storyRenders = [];
			this.storeInitializationPromise = new Promise((resolve, reject) => {
				this.resolveStoreInitializationPromise = resolve;
				this.rejectStoreInitializationPromise = reject;
			});
			if (shouldInitialize) this.initialize();
		}
		get storyStore() {
			return new Proxy({}, { get: (_, method) => {
				if (this.storyStoreValue) {
					deprecate("Accessing the Story Store is deprecated and will be removed in 9.0");
					return this.storyStoreValue[method];
				}
				throw new StoryStoreAccessedBeforeInitializationError();
			} });
		}
		async initialize() {
			this.setupListeners();
			try {
				const projectAnnotations = await this.getProjectAnnotationsOrRenderError();
				await this.runBeforeAllHook(projectAnnotations);
				await this.initializeWithProjectAnnotations(projectAnnotations);
				const userAgent = globalThis?.navigator?.userAgent;
				await this.channel.emit(PREVIEW_INITIALIZED, { userAgent });
			} catch (err) {
				this.rejectStoreInitializationPromise(err);
			}
		}
		ready() {
			return this.storeInitializationPromise;
		}
		setupListeners() {
			this.channel.on(STORY_INDEX_INVALIDATED, this.onStoryIndexChanged.bind(this));
			this.channel.on(UPDATE_GLOBALS, this.onUpdateGlobals.bind(this));
			this.channel.on(UPDATE_STORY_ARGS, this.onUpdateArgs.bind(this));
			this.channel.on(ARGTYPES_INFO_REQUEST, this.onRequestArgTypesInfo.bind(this));
			this.channel.on(RESET_STORY_ARGS, this.onResetArgs.bind(this));
			this.channel.on(FORCE_RE_RENDER, this.onForceReRender.bind(this));
			this.channel.on(FORCE_REMOUNT, this.onForceRemount.bind(this));
			this.channel.on(STORY_HOT_UPDATED, this.onStoryHotUpdated.bind(this));
		}
		async getProjectAnnotationsOrRenderError() {
			try {
				const projectAnnotations = composeProjectAnnotationsWithCore([await this.getProjectAnnotations()]);
				this.renderToCanvas = projectAnnotations.renderToCanvas;
				if (!this.renderToCanvas) throw new MissingRenderToCanvasError();
				return projectAnnotations;
			} catch (err) {
				this.renderPreviewEntryError("Error reading preview.js:", err);
				throw err;
			}
		}
		async initializeWithProjectAnnotations(projectAnnotations) {
			this.projectAnnotationsBeforeInitialization = projectAnnotations;
			try {
				const storyIndex = await this.getStoryIndexFromServer();
				return this.initializeWithStoryIndex(storyIndex);
			} catch (err) {
				this.renderPreviewEntryError("Error loading story index:", err);
				throw err;
			}
		}
		async runBeforeAllHook(projectAnnotations) {
			try {
				await this.beforeAllCleanup?.();
				this.beforeAllCleanup = await projectAnnotations.beforeAll?.();
			} catch (err) {
				this.renderPreviewEntryError("Error in beforeAll hook:", err);
				throw err;
			}
		}
		async getStoryIndexFromServer() {
			const result = await fetch$1(STORY_INDEX_PATH);
			if (result.status === 200) return result.json();
			throw new StoryIndexFetchError({ text: await result.text() });
		}
		initializeWithStoryIndex(storyIndex) {
			if (!this.projectAnnotationsBeforeInitialization) throw new Error("Cannot call initializeWithStoryIndex until project annotations resolve");
			this.storyStoreValue = new StoryStore(storyIndex, this.importFn, this.projectAnnotationsBeforeInitialization);
			delete this.projectAnnotationsBeforeInitialization;
			this.setInitialGlobals();
			this.resolveStoreInitializationPromise();
		}
		async setInitialGlobals() {
			this.emitGlobals();
		}
		emitGlobals() {
			if (!this.storyStoreValue) throw new CalledPreviewMethodBeforeInitializationError({ methodName: "emitGlobals" });
			const payload = {
				globals: this.storyStoreValue.userGlobals.get() || {},
				globalTypes: this.storyStoreValue.projectAnnotations.globalTypes || {}
			};
			this.channel.emit(SET_GLOBALS, payload);
		}
		async onGetProjectAnnotationsChanged({ getProjectAnnotations }) {
			delete this.previewEntryError;
			this.getProjectAnnotations = getProjectAnnotations;
			const projectAnnotations = await this.getProjectAnnotationsOrRenderError();
			await this.runBeforeAllHook(projectAnnotations);
			if (!this.storyStoreValue) {
				await this.initializeWithProjectAnnotations(projectAnnotations);
				return;
			}
			this.storyStoreValue.setProjectAnnotations(projectAnnotations);
			this.emitGlobals();
		}
		async onStoryIndexChanged() {
			delete this.previewEntryError;
			if (!this.storyStoreValue && !this.projectAnnotationsBeforeInitialization) return;
			try {
				const storyIndex = await this.getStoryIndexFromServer();
				if (this.projectAnnotationsBeforeInitialization) {
					this.initializeWithStoryIndex(storyIndex);
					return;
				}
				await this.onStoriesChanged({ storyIndex });
			} catch (err) {
				this.renderPreviewEntryError("Error loading story index:", err);
				throw err;
			}
		}
		async onStoriesChanged({ importFn, storyIndex }) {
			if (!this.storyStoreValue) throw new CalledPreviewMethodBeforeInitializationError({ methodName: "onStoriesChanged" });
			await this.storyStoreValue.onStoriesChanged({
				importFn,
				storyIndex
			});
		}
		async onUpdateGlobals({ globals: updatedGlobals, currentStory }) {
			if (!this.storyStoreValue) await this.storeInitializationPromise;
			if (!this.storyStoreValue) throw new CalledPreviewMethodBeforeInitializationError({ methodName: "onUpdateGlobals" });
			this.storyStoreValue.userGlobals.update(updatedGlobals);
			if (currentStory) {
				const { initialGlobals, storyGlobals, userGlobals, globals } = this.storyStoreValue.getStoryContext(currentStory);
				this.channel.emit(GLOBALS_UPDATED, {
					initialGlobals,
					userGlobals,
					storyGlobals,
					globals
				});
			} else {
				const { initialGlobals, globals } = this.storyStoreValue.userGlobals;
				this.channel.emit(GLOBALS_UPDATED, {
					initialGlobals,
					userGlobals: globals,
					storyGlobals: {},
					globals
				});
			}
			await Promise.all(this.storyRenders.map((r) => r.rerender()));
		}
		async onUpdateArgs({ storyId, updatedArgs }) {
			if (!this.storyStoreValue) throw new CalledPreviewMethodBeforeInitializationError({ methodName: "onUpdateArgs" });
			this.storyStoreValue.args.update(storyId, updatedArgs);
			await Promise.all(this.storyRenders.filter((r) => r.id === storyId && !r.renderOptions.forceInitialArgs).map((r) => r.story && r.story.usesMount ? r.remount() : r.rerender()));
			this.channel.emit(STORY_ARGS_UPDATED, {
				storyId,
				args: this.storyStoreValue.args.get(storyId)
			});
		}
		async onRequestArgTypesInfo({ id, payload }) {
			try {
				await this.storeInitializationPromise;
				const story = await this.storyStoreValue?.loadStory(payload);
				this.channel.emit(ARGTYPES_INFO_RESPONSE, {
					id,
					success: true,
					payload: { argTypes: story?.argTypes || {} },
					error: null
				});
			} catch (e) {
				this.channel.emit(ARGTYPES_INFO_RESPONSE, {
					id,
					success: false,
					error: e?.message
				});
			}
		}
		async onResetArgs({ storyId, argNames }) {
			if (!this.storyStoreValue) throw new CalledPreviewMethodBeforeInitializationError({ methodName: "onResetArgs" });
			const story = this.storyRenders.find((r) => r.id === storyId)?.story || await this.storyStoreValue.loadStory({ storyId });
			const updatedArgs = (argNames || [.../* @__PURE__ */ new Set([...Object.keys(story.initialArgs), ...Object.keys(this.storyStoreValue.args.get(storyId))])]).reduce((acc, argName) => {
				acc[argName] = story.initialArgs[argName];
				return acc;
			}, {});
			await this.onUpdateArgs({
				storyId,
				updatedArgs
			});
		}
		async onForceReRender() {
			await Promise.all(this.storyRenders.map((r) => r.rerender()));
		}
		async onForceRemount({ storyId }) {
			await Promise.all(this.storyRenders.filter((r) => r.id === storyId).map((r) => r.remount()));
		}
		async onStoryHotUpdated() {
			await Promise.all(this.storyRenders.map((r) => r.cancelPlayFunction()));
		}
		renderStoryToElement(story, element, callbacks, options) {
			if (!this.renderToCanvas || !this.storyStoreValue) throw new CalledPreviewMethodBeforeInitializationError({ methodName: "renderStoryToElement" });
			const render = new StoryRender(this.channel, this.storyStoreValue, this.renderToCanvas, callbacks, story.id, "docs", options, story);
			render.renderToElement(element);
			this.storyRenders.push(render);
			return async () => {
				await this.teardownRender(render);
			};
		}
		async teardownRender(render, { viewModeChanged } = {}) {
			this.storyRenders = this.storyRenders.filter((r) => r !== render);
			await render?.teardown?.({ viewModeChanged });
		}
		async loadStory({ storyId }) {
			if (!this.storyStoreValue) throw new CalledPreviewMethodBeforeInitializationError({ methodName: "loadStory" });
			return this.storyStoreValue.loadStory({ storyId });
		}
		getStoryContext(story, { forceInitialArgs = false } = {}) {
			if (!this.storyStoreValue) throw new CalledPreviewMethodBeforeInitializationError({ methodName: "getStoryContext" });
			return this.storyStoreValue.getStoryContext(story, { forceInitialArgs });
		}
		async extract(options) {
			if (!this.storyStoreValue) throw new CalledPreviewMethodBeforeInitializationError({ methodName: "extract" });
			if (this.previewEntryError) throw this.previewEntryError;
			await this.storyStoreValue.cacheAllCSFFiles();
			return this.storyStoreValue.extract(options);
		}
		renderPreviewEntryError(reason, err) {
			this.previewEntryError = err;
			logger.error(reason);
			logger.error(err);
			this.channel.emit(CONFIG_ERROR, err);
		}
	};
}));
//#endregion
//#region src/preview-api/modules/preview-web/embedMode.ts
var shouldEmbed, shouldAutoplay;
var init_embedMode = __esmMin((() => {
	shouldEmbed = ({ search }) => {
		return new URLSearchParams(search).get("embed") === "true";
	};
	shouldAutoplay = ({ search }) => !shouldEmbed({ search });
}));
//#endregion
//#region src/preview-api/modules/preview-web/getEmbedResizeViewport.ts
var getEmbedResizeViewport;
var init_getEmbedResizeViewport = __esmMin((() => {
	init_constants();
	init_defaults();
	init_resolveViewport();
	getEmbedResizeViewport = (storyStore, render, reference) => {
		if (!storyStore || !render?.story) return;
		const { globals, storyGlobals, userGlobals, parameters } = storyStore.getStoryContext(render.story);
		const viewportParameters = parameters[PARAM_KEY];
		return toResolvedViewportDimensions(resolveViewport({
			globals,
			storyGlobals,
			userGlobals,
			options: viewportParameters?.options ?? MINIMAL_VIEWPORTS,
			disable: viewportParameters?.disable ?? false,
			viewMode: "story"
		}), reference);
	};
}));
//#endregion
//#region src/preview-api/modules/preview-web/docs-context/DocsContext.ts
var DocsContext;
var init_DocsContext = __esmMin((() => {
	init_csf$1();
	init_esm();
	DocsContext = class {
		constructor(channel, store, renderStoryToElement, csfFiles) {
			this.channel = channel;
			this.store = store;
			this.renderStoryToElement = renderStoryToElement;
			this.storyIdByName = (storyName) => {
				const storyId = this.nameToStoryId.get(storyName);
				if (storyId) return storyId;
				throw new Error(`No story found with that name: ${storyName}`);
			};
			this.componentStories = () => {
				return this.componentStoriesValue;
			};
			this.getComponentId = (component) => {
				for (const csfFile of new Set(this.exportsToCSFFile.values())) if (csfFile.meta.component === component) return csfFile.meta.id;
			};
			this.componentStoriesFromCSFFile = (csfFile) => {
				return this.store.componentStoriesFromCSFFile({ csfFile });
			};
			this.storyById = (storyId) => {
				if (!storyId) {
					if (!this.primaryStory) throw new Error(`No primary story defined for docs entry. Did you forget to use \`<Meta>\`?`);
					return this.primaryStory;
				}
				const csfFile = this.storyIdToCSFFile.get(storyId);
				if (!csfFile) throw new Error(`Called \`storyById\` for story that was never loaded: ${storyId}`);
				return this.store.storyFromCSFFile({
					storyId,
					csfFile
				});
			};
			this.getStoryContext = (story) => {
				return {
					...this.store.getStoryContext(story),
					loaded: {},
					viewMode: "docs"
				};
			};
			this.loadStory = (id) => {
				return this.store.loadStory({ storyId: id });
			};
			this.componentStoriesValue = [];
			this.storyIdToCSFFile = /* @__PURE__ */ new Map();
			this.exportToStory = /* @__PURE__ */ new Map();
			this.exportsToCSFFile = /* @__PURE__ */ new Map();
			this.nameToStoryId = /* @__PURE__ */ new Map();
			this.attachedCSFFiles = /* @__PURE__ */ new Set();
			csfFiles.forEach((csfFile, index) => {
				this.referenceCSFFile(csfFile);
			});
		}
		referenceCSFFile(csfFile) {
			this.exportsToCSFFile.set(csfFile.moduleExports, csfFile);
			if ("default" in csfFile.moduleExports) this.exportsToCSFFile.set(csfFile.moduleExports.default, csfFile);
			this.store.componentStoriesFromCSFFile({ csfFile }).forEach((story) => {
				const annotation = csfFile.stories[story.id];
				this.storyIdToCSFFile.set(annotation.id, csfFile);
				this.exportToStory.set(annotation.moduleExport, story);
			});
		}
		attachCSFFile(csfFile) {
			if (!this.exportsToCSFFile.has(csfFile.moduleExports)) throw new Error("Cannot attach a CSF file that has not been referenced");
			if (this.attachedCSFFiles.has(csfFile)) return;
			this.attachedCSFFiles.add(csfFile);
			this.store.componentStoriesFromCSFFile({ csfFile }).forEach((story) => {
				this.nameToStoryId.set(story.name, story.id);
				this.componentStoriesValue.push(story);
				if (!this.primaryStory) this.primaryStory = story;
			});
		}
		referenceMeta(metaExports, attach) {
			const resolved = this.resolveModuleExport(metaExports);
			if (resolved.type !== "meta") throw new Error("<Meta of={} /> must reference a CSF file module export or meta export. Did you mistakenly reference your component instead of your CSF file?");
			if (attach) this.attachCSFFile(resolved.csfFile);
		}
		get projectAnnotations() {
			const { projectAnnotations } = this.store;
			if (!projectAnnotations) throw new Error("Can't get projectAnnotations from DocsContext before they are initialized");
			return projectAnnotations;
		}
		resolveAttachedModuleExportType(moduleExportType) {
			if (moduleExportType === "story") {
				if (!this.primaryStory) throw new Error(`No primary story attached to this docs file, did you forget to use <Meta of={} />?`);
				return {
					type: "story",
					story: this.primaryStory
				};
			}
			if (this.attachedCSFFiles.size === 0) throw new Error(`No CSF file attached to this docs file, did you forget to use <Meta of={} />?`);
			const firstAttachedCSFFile = Array.from(this.attachedCSFFiles)[0];
			if (moduleExportType === "meta") return {
				type: "meta",
				csfFile: firstAttachedCSFFile
			};
			const { component } = firstAttachedCSFFile.meta;
			if (!component) throw new Error(`Attached CSF file does not defined a component, did you forget to export one?`);
			return {
				type: "component",
				component
			};
		}
		resolveModuleExport(moduleExportOrType) {
			let csfFile = this.exportsToCSFFile.get(moduleExportOrType);
			if (!csfFile && moduleExportOrType && typeof moduleExportOrType === "object" && "default" in moduleExportOrType) csfFile = this.exportsToCSFFile.get(moduleExportOrType.default);
			if (!csfFile && moduleExportOrType && typeof moduleExportOrType === "object" && !isStory(moduleExportOrType)) {
				let matchedCSFFile;
				for (const exportValue of Object.values(moduleExportOrType)) {
					const story = this.exportToStory.get(isStory(exportValue) ? exportValue.input : exportValue);
					if (!story) continue;
					const storyCSFFile = this.storyIdToCSFFile.get(story.id);
					if (!storyCSFFile) continue;
					if (!matchedCSFFile) matchedCSFFile = storyCSFFile;
					else if (matchedCSFFile !== storyCSFFile) {
						matchedCSFFile = void 0;
						break;
					}
				}
				csfFile = matchedCSFFile;
			}
			if (csfFile) return {
				type: "meta",
				csfFile
			};
			const story = this.exportToStory.get(isStory(moduleExportOrType) ? moduleExportOrType.input : moduleExportOrType);
			if (story) return {
				type: "story",
				story
			};
			return {
				type: "component",
				component: moduleExportOrType
			};
		}
		resolveOf(moduleExportOrType, validTypes = []) {
			let resolved;
			if ([
				"component",
				"meta",
				"story"
			].includes(moduleExportOrType)) {
				const type = moduleExportOrType;
				resolved = this.resolveAttachedModuleExportType(type);
			} else resolved = this.resolveModuleExport(moduleExportOrType);
			if (validTypes.length && !validTypes.includes(resolved.type)) {
				const prettyType = resolved.type === "component" ? "component or unknown" : resolved.type;
				throw new Error(dedent`Invalid value passed to the 'of' prop. The value was resolved to a '${prettyType}' type but the only types for this block are: ${validTypes.join(", ")}.
        - Did you pass a component to the 'of' prop when the block only supports a story or a meta?
        - ... or vice versa?
        - Did you pass a story, CSF file or meta to the 'of' prop that is not indexed, ie. is not targeted by the 'stories' globs in the main configuration?`);
			}
			switch (resolved.type) {
				case "component": return {
					...resolved,
					projectAnnotations: this.projectAnnotations
				};
				case "meta": return {
					...resolved,
					preparedMeta: this.store.preparedMetaFromCSFFile({ csfFile: resolved.csfFile })
				};
				default: return resolved;
			}
		}
	};
}));
//#endregion
//#region src/preview-api/modules/preview-web/render/CsfDocsRender.ts
var CsfDocsRender;
var init_CsfDocsRender = __esmMin((() => {
	init_core_events();
	init_story_index_filters();
	init_DocsContext();
	init_Render();
	CsfDocsRender = class {
		constructor(channel, store, entry, callbacks) {
			this.channel = channel;
			this.store = store;
			this.entry = entry;
			this.callbacks = callbacks;
			this.type = "docs";
			this.subtype = "csf";
			this.torndown = false;
			this.disableKeyListeners = false;
			this.preparing = false;
			this.id = entry.id;
			this.renderId = Date.now();
		}
		isPreparing() {
			return this.preparing;
		}
		async prepare() {
			this.preparing = true;
			const { entryExports, csfFiles = [] } = await this.store.loadEntry(this.id);
			if (this.torndown) throw PREPARE_ABORTED;
			const { importPath, title } = this.entry;
			const primaryCsfFile = this.store.processCSFFileWithCache(entryExports, importPath, title);
			const primaryStoryId = Object.keys(primaryCsfFile.stories)[0];
			this.story = this.store.storyFromCSFFile({
				storyId: primaryStoryId,
				csfFile: primaryCsfFile
			});
			this.csfFiles = [primaryCsfFile, ...csfFiles];
			this.preparing = false;
		}
		isEqual(other) {
			return !!(this.id === other.id && this.story && this.story === other.story);
		}
		docsContext(renderStoryToElement) {
			if (!this.csfFiles) throw new Error("Cannot render docs before preparing");
			const docsContext = new DocsContext(this.channel, this.store, renderStoryToElement, this.csfFiles);
			this.csfFiles.forEach((csfFile) => docsContext.attachCSFFile(csfFile));
			docsContext.filterByAutodocs = !isMdxEntry(this.entry);
			return docsContext;
		}
		async renderToElement(canvasElement, renderStoryToElement) {
			if (!this.story || !this.csfFiles) throw new Error("Cannot render docs before preparing");
			const docsContext = this.docsContext(renderStoryToElement);
			const { docs: docsParameter } = this.story.parameters || {};
			if (!docsParameter) throw new Error(`Cannot render a story in viewMode=docs if \`@storybook/addon-docs\` is not installed`);
			const renderer = await docsParameter.renderer();
			const { render } = renderer;
			const renderDocs = async () => {
				try {
					await render(docsContext, docsParameter, canvasElement);
					this.channel.emit(DOCS_RENDERED, this.id);
				} catch (err) {
					this.callbacks.showException(err);
				}
			};
			this.rerender = async () => renderDocs();
			this.teardownRender = async ({ viewModeChanged }) => {
				if (!viewModeChanged || !canvasElement) return;
				renderer.unmount(canvasElement);
			};
			return renderDocs();
		}
		async teardown({ viewModeChanged } = {}) {
			this.teardownRender?.({ viewModeChanged });
			this.torndown = true;
		}
	};
}));
//#endregion
//#region src/preview-api/modules/preview-web/render/MdxDocsRender.ts
var MdxDocsRender;
var init_MdxDocsRender = __esmMin((() => {
	init_core_events();
	init_tags();
	init_story_index_filters();
	init_DocsContext();
	init_Render();
	MdxDocsRender = class {
		constructor(channel, store, entry, callbacks) {
			this.channel = channel;
			this.store = store;
			this.entry = entry;
			this.callbacks = callbacks;
			this.type = "docs";
			this.subtype = "mdx";
			this.torndown = false;
			this.disableKeyListeners = false;
			this.preparing = false;
			this.id = entry.id;
			this.renderId = Date.now();
		}
		isPreparing() {
			return this.preparing;
		}
		async prepare() {
			this.preparing = true;
			const { entryExports, csfFiles = [] } = await this.store.loadEntry(this.id);
			if (this.torndown) throw PREPARE_ABORTED;
			this.csfFiles = csfFiles;
			this.exports = entryExports;
			this.attachedCsfFile = void 0;
			this.attachedStory = void 0;
			if (this.entry.tags?.includes(Tag.ATTACHED_MDX)) {
				this.attachedCsfFile = csfFiles[0];
				const primaryStoryId = this.attachedCsfFile && Object.keys(this.attachedCsfFile.stories)[0];
				if (this.attachedCsfFile && primaryStoryId) this.attachedStory = this.store.storyFromCSFFile({
					storyId: primaryStoryId,
					csfFile: this.attachedCsfFile
				});
			}
			this.preparing = false;
		}
		isEqual(other) {
			return !!(this.id === other.id && this.exports && this.exports === other.exports);
		}
		docsContext(renderStoryToElement) {
			if (!this.csfFiles) throw new Error("Cannot render docs before preparing");
			const docsContext = new DocsContext(this.channel, this.store, renderStoryToElement, this.csfFiles);
			if (this.attachedCsfFile) docsContext.attachCSFFile(this.attachedCsfFile);
			docsContext.filterByAutodocs = !isMdxEntry(this.entry);
			return docsContext;
		}
		async renderToElement(canvasElement, renderStoryToElement) {
			if (!this.exports || !this.csfFiles || !this.store.projectAnnotations) throw new Error("Cannot render docs before preparing");
			const docsContext = this.docsContext(renderStoryToElement);
			const { docs } = this.store.projectAnnotations.parameters ?? {};
			const baseDocsParameter = this.attachedStory?.parameters?.docs ?? docs;
			if (!baseDocsParameter) throw new Error(`Cannot render a story in viewMode=docs if \`@storybook/addon-docs\` is not installed`);
			const docsParameter = {
				...baseDocsParameter,
				page: this.exports.default
			};
			const renderer = await baseDocsParameter.renderer();
			const { render } = renderer;
			const renderDocs = async () => {
				try {
					await render(docsContext, docsParameter, canvasElement);
					this.channel.emit(DOCS_RENDERED, this.id);
				} catch (err) {
					this.callbacks.showException(err);
				}
			};
			this.rerender = async () => renderDocs();
			this.teardownRender = async ({ viewModeChanged } = {}) => {
				if (!viewModeChanged || !canvasElement) return;
				renderer.unmount(canvasElement);
				this.torndown = true;
			};
			return renderDocs();
		}
		async teardown({ viewModeChanged } = {}) {
			this.teardownRender?.({ viewModeChanged });
			this.torndown = true;
		}
	};
}));
//#endregion
//#region src/preview-api/modules/preview-web/setupStoryFreezer.ts
var FREEZE_STYLE_ID, PRE_FREEZE_STYLE_ID, tryReplaceProperty, getQueryParam, shouldFreeze, stripScriptElements, stripInlineEventHandlers, addFreezeStyles, addPreFreezeStyles, finishAndPauseAnimations, blockInteractions, createStoryFreezer, setupStoryFreezer;
var init_setupStoryFreezer = __esmMin((() => {
	init_core_events();
	FREEZE_STYLE_ID = "storybook-freeze-after-finished";
	PRE_FREEZE_STYLE_ID = "storybook-freeze-end-frame-preload";
	tryReplaceProperty = (target, key, value) => {
		try {
			const descriptor = Object.getOwnPropertyDescriptor(target, key);
			if (descriptor?.configurable === false) {
				if (descriptor.writable) Reflect.set(target, key, value);
				return;
			}
			Object.defineProperty(target, key, {
				configurable: true,
				writable: true,
				value
			});
		} catch {}
	};
	getQueryParam = (search, key) => {
		return new URLSearchParams(search).get(key);
	};
	shouldFreeze = ({ search }) => {
		const freeze = getQueryParam(search, "freeze");
		const viewMode = getQueryParam(search, "viewMode") ?? "story";
		return freeze === "finished" && viewMode === "story";
	};
	stripScriptElements = (documentRef) => {
		Array.from(documentRef.querySelectorAll("script")).forEach((script) => {
			script.remove();
		});
	};
	stripInlineEventHandlers = (documentRef) => {
		Array.from(documentRef.querySelectorAll("*")).forEach((element) => {
			Array.from(element.attributes).filter((attr) => attr.name.toLowerCase().startsWith("on")).forEach((attr) => {
				element.removeAttribute(attr.name);
			});
		});
	};
	addFreezeStyles = (documentRef) => {
		if (documentRef.getElementById(FREEZE_STYLE_ID)) return;
		const style = documentRef.createElement("style");
		style.id = FREEZE_STYLE_ID;
		style.textContent = `
    *, *::before, *::after {
      animation-play-state: paused !important;
      transition: none !important;
      caret-color: transparent !important;
    }
  `;
		documentRef.head?.appendChild(style);
	};
	addPreFreezeStyles = (documentRef) => {
		if (documentRef.getElementById(PRE_FREEZE_STYLE_ID)) return;
		const style = documentRef.createElement("style");
		style.id = PRE_FREEZE_STYLE_ID;
		style.textContent = `
    *, *::before, *::after {
      animation-delay: 0s !important;
      animation-direction: reverse !important;
      animation-play-state: paused !important;
      transition: none !important;
      caret-color: transparent !important;
    }
  `;
		documentRef.head?.appendChild(style);
	};
	finishAndPauseAnimations = (documentRef) => {
		if (typeof documentRef.getAnimations !== "function") return;
		documentRef.getAnimations().forEach((animation) => {
			try {
				animation.finish();
			} catch {}
			try {
				animation.pause();
			} catch {}
		});
	};
	blockInteractions = (documentRef) => {
		const blockedEvents = [
			"click",
			"dblclick",
			"mousedown",
			"mouseup",
			"pointerdown",
			"pointerup",
			"touchstart",
			"touchend",
			"keydown",
			"keyup",
			"keypress",
			"input",
			"change",
			"submit"
		];
		const stopEvent = (event) => {
			event.stopImmediatePropagation();
			event.stopPropagation();
			if (event.cancelable) event.preventDefault();
		};
		blockedEvents.forEach((eventName) => {
			documentRef.addEventListener(eventName, stopEvent, { capture: true });
		});
	};
	createStoryFreezer = (windowRef, documentRef) => {
		let frozen = false;
		let freezing = false;
		const trackedTimeouts = /* @__PURE__ */ new Set();
		const trackedIntervals = /* @__PURE__ */ new Set();
		const trackedRafs = /* @__PURE__ */ new Set();
		const originalSetTimeout = windowRef.setTimeout.bind(windowRef);
		const originalClearTimeout = windowRef.clearTimeout.bind(windowRef);
		const originalSetInterval = windowRef.setInterval.bind(windowRef);
		const originalClearInterval = windowRef.clearInterval.bind(windowRef);
		const originalRequestAnimationFrame = windowRef.requestAnimationFrame.bind(windowRef);
		const originalCancelAnimationFrame = windowRef.cancelAnimationFrame.bind(windowRef);
		const originalQueueMicrotask = typeof windowRef.queueMicrotask === "function" ? windowRef.queueMicrotask.bind(windowRef) : (callback) => {
			originalSetTimeout(callback, 0);
		};
		const setTimeoutWrapper = ((handler, timeout, ...args) => {
			if (frozen || freezing) return -1;
			const timerId = originalSetTimeout(handler, timeout, ...args);
			trackedTimeouts.add(timerId);
			return timerId;
		});
		const clearTimeoutWrapper = ((id) => {
			if (id !== void 0) trackedTimeouts.delete(id);
			return originalClearTimeout(id);
		});
		const setIntervalWrapper = ((handler, timeout, ...args) => {
			if (frozen || freezing) return -1;
			const timerId = originalSetInterval(handler, timeout, ...args);
			trackedIntervals.add(timerId);
			return timerId;
		});
		const clearIntervalWrapper = ((id) => {
			if (id !== void 0) trackedIntervals.delete(id);
			return originalClearInterval(id);
		});
		const requestAnimationFrameWrapper = ((callback) => {
			if (frozen || freezing) return -1;
			const rafId = originalRequestAnimationFrame(callback);
			trackedRafs.add(rafId);
			return rafId;
		});
		const cancelAnimationFrameWrapper = ((id) => {
			trackedRafs.delete(id);
			return originalCancelAnimationFrame(id);
		});
		const queueMicrotaskWrapper = ((callback) => {
			if (frozen || freezing) return;
			originalQueueMicrotask(callback);
		});
		tryReplaceProperty(windowRef, "setTimeout", setTimeoutWrapper);
		tryReplaceProperty(windowRef, "clearTimeout", clearTimeoutWrapper);
		tryReplaceProperty(windowRef, "setInterval", setIntervalWrapper);
		tryReplaceProperty(windowRef, "clearInterval", clearIntervalWrapper);
		tryReplaceProperty(windowRef, "requestAnimationFrame", requestAnimationFrameWrapper);
		tryReplaceProperty(windowRef, "cancelAnimationFrame", cancelAnimationFrameWrapper);
		tryReplaceProperty(windowRef, "queueMicrotask", queueMicrotaskWrapper);
		const freeze = () => {
			if (frozen || freezing) return;
			freezing = true;
			try {
				trackedTimeouts.forEach((timerId) => {
					originalClearTimeout(timerId);
				});
				trackedIntervals.forEach((intervalId) => {
					originalClearInterval(intervalId);
				});
				trackedRafs.forEach((rafId) => {
					originalCancelAnimationFrame(rafId);
				});
				trackedTimeouts.clear();
				trackedIntervals.clear();
				trackedRafs.clear();
				finishAndPauseAnimations(documentRef);
				stripScriptElements(documentRef);
				addFreezeStyles(documentRef);
				stripInlineEventHandlers(documentRef);
				blockInteractions(documentRef);
			} finally {
				frozen = true;
			}
		};
		return { freeze };
	};
	setupStoryFreezer = (channel, options = {}) => {
		const windowRef = globalThis.window;
		const documentRef = globalThis.document;
		if (!windowRef || !documentRef) return false;
		if (!shouldFreeze({ search: documentRef.location.search })) return false;
		addPreFreezeStyles(documentRef);
		const freezer = createStoryFreezer(windowRef, documentRef);
		let notifiedFrozen = false;
		channel.on(STORY_RENDER_PHASE_CHANGED, ({ newPhase }) => {
			if (newPhase === "finished") {
				const runFreeze = () => {
					if (notifiedFrozen) return;
					freezer.freeze();
					notifiedFrozen = true;
					options.onFrozen?.();
				};
				if (typeof windowRef.queueMicrotask === "function") windowRef.queueMicrotask(runFreeze);
				else windowRef.setTimeout(runFreeze, 0);
			}
		});
		channel.on(STORY_HOT_UPDATED, () => {
			windowRef.location.reload();
		});
		return true;
	};
}));
//#endregion
//#region src/preview-api/modules/preview-web/setupContentResizeBroadcast.ts
var EMBED_STYLE_ID, EMBED_UI_STYLE_ID, IGNORE_TAGS, REPLACED_OR_CONTROL_TAGS, BLOCK_LEVEL_TAGS, descendantSelector, isTransparentColor, hasVisibleDecoration, isReplacedOrControl, hasDirectText, isStretchedToParent, hasExplicitWidth, coversViewport, isViewportOverlayUnderlay, isPassThroughContainer, shouldExcludeFromMeasurement, getMeasurableElements, getBodyPadding, getDimensions, getTrackedElements, injectEmbedSizingStyles, removeEmbedSizingStyles, injectEmbedUiStyles, lastDimensions, sendResizeMessage, debounce, setupContentResizeBroadcast;
var init_setupContentResizeBroadcast = __esmMin((() => {
	init_iframe_resize();
	init_embedMode();
	init_setupStoryFreezer();
	EMBED_STYLE_ID = "storybook-embed-sizing";
	EMBED_UI_STYLE_ID = "storybook-embed-ui";
	IGNORE_TAGS = /* @__PURE__ */ new Set([
		"area",
		"base",
		"body",
		"head",
		"link",
		"map",
		"meta",
		"nobr",
		"optgroup",
		"option",
		"script",
		"style",
		"template",
		"title",
		"track",
		"wbr"
	]);
	REPLACED_OR_CONTROL_TAGS = /* @__PURE__ */ new Set([
		"button",
		"canvas",
		"embed",
		"iframe",
		"img",
		"input",
		"object",
		"select",
		"svg",
		"textarea",
		"video"
	]);
	BLOCK_LEVEL_TAGS = [
		"address",
		"article",
		"aside",
		"blockquote",
		"details",
		"dialog",
		"div",
		"dl",
		"fieldset",
		"figcaption",
		"figure",
		"footer",
		"form",
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6",
		"header",
		"hr",
		"li",
		"main",
		"nav",
		"ol",
		"p",
		"pre",
		"section",
		"table",
		"ul"
	];
	descendantSelector = `* ${Array.from(IGNORE_TAGS).map((tag) => `:not(${tag})`).join("")}`;
	isTransparentColor = (color) => {
		if (!color || color === "transparent") return true;
		const match = color.match(/rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*(?:,\s*([\d.]+)\s*)?\)/);
		if (match) return (match[1] !== void 0 ? parseFloat(match[1]) : 1) === 0;
		return false;
	};
	hasVisibleDecoration = (style) => {
		if (style.backgroundImage && style.backgroundImage !== "none") return true;
		if (!isTransparentColor(style.backgroundColor)) return true;
		for (const property of [
			"borderTopWidth",
			"borderRightWidth",
			"borderBottomWidth",
			"borderLeftWidth"
		]) if (parseFloat(style[property]) > 0) return true;
		for (const property of [
			"paddingTop",
			"paddingRight",
			"paddingBottom",
			"paddingLeft"
		]) if (parseFloat(style[property]) > 0) return true;
		if (style.boxShadow && style.boxShadow !== "none") return true;
		return parseFloat(style.outlineWidth) > 0;
	};
	isReplacedOrControl = (element) => {
		return REPLACED_OR_CONTROL_TAGS.has(element.tagName.toLowerCase());
	};
	hasDirectText = (element) => {
		for (const node of element.childNodes) if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) return true;
		return false;
	};
	isStretchedToParent = (element) => {
		const parent = element.parentElement;
		if (!parent) return false;
		const elementRect = element.getBoundingClientRect();
		const parentRect = parent.getBoundingClientRect();
		return elementRect.width > 0 && Math.abs(elementRect.width - parentRect.width) < 1;
	};
	hasExplicitWidth = (style) => {
		const { width } = style;
		if (!width || width === "auto") return false;
		return width !== "fit-content" && width !== "max-content" && width !== "min-content";
	};
	coversViewport = (element) => {
		const rect = element.getBoundingClientRect();
		return rect.width >= window.innerWidth - 1 && rect.height >= window.innerHeight - 1 && rect.top <= 1 && rect.left <= 1;
	};
	isViewportOverlayUnderlay = (element) => {
		const style = window.getComputedStyle(element);
		if (style.position !== "fixed" && style.position !== "absolute") return false;
		if (hasVisibleDecoration(style) || isReplacedOrControl(element) || hasDirectText(element)) return false;
		return coversViewport(element);
	};
	isPassThroughContainer = (element) => {
		const style = window.getComputedStyle(element);
		if (style.display === "contents") return true;
		if (hasVisibleDecoration(style) || isReplacedOrControl(element) || hasDirectText(element)) return false;
		if (hasExplicitWidth(style)) return false;
		return isStretchedToParent(element);
	};
	shouldExcludeFromMeasurement = (element) => {
		return isPassThroughContainer(element) || isViewportOverlayUnderlay(element);
	};
	getMeasurableElements = (elements) => {
		const all = [...elements];
		const measurable = all.filter((element) => !shouldExcludeFromMeasurement(element));
		return measurable.length > 0 ? measurable : all;
	};
	getBodyPadding = (documentRef) => {
		const style = window.getComputedStyle(documentRef.body);
		return {
			top: parseFloat(style.paddingTop) || 0,
			right: parseFloat(style.paddingRight) || 0,
			bottom: parseFloat(style.paddingBottom) || 0,
			left: parseFloat(style.paddingLeft) || 0
		};
	};
	getDimensions = (elements, documentRef) => {
		let minTop = Infinity;
		let minLeft = Infinity;
		let maxBottom = 0;
		let maxRight = 0;
		for (const element of getMeasurableElements(elements)) {
			const rect = element.getBoundingClientRect();
			const computedStyle = window.getComputedStyle(element);
			const marginTop = parseFloat(computedStyle.marginTop) || 0;
			const marginLeft = parseFloat(computedStyle.marginLeft) || 0;
			const marginBottom = parseFloat(computedStyle.marginBottom) || 0;
			const marginRight = parseFloat(computedStyle.marginRight) || 0;
			minTop = Math.min(minTop, rect.top - marginTop);
			minLeft = Math.min(minLeft, rect.left - marginLeft);
			maxBottom = Math.max(maxBottom, rect.bottom + marginBottom);
			maxRight = Math.max(maxRight, rect.right + marginRight);
		}
		const padding = getBodyPadding(documentRef);
		const contentWidth = maxRight - minLeft;
		const contentHeight = maxBottom - minTop;
		return {
			width: Math.ceil(contentWidth + padding.left + padding.right),
			height: Math.ceil(contentHeight + padding.top + padding.bottom)
		};
	};
	getTrackedElements = () => {
		const elements = /* @__PURE__ */ new Set();
		const nodes = [...Array.from(document.getElementById("storybook-root")?.children || []), ...Array.from(document.body.children).filter((child) => !child.id.startsWith("storybook-"))];
		for (const node of nodes) if (node instanceof Element && !IGNORE_TAGS.has(node.tagName.toLowerCase())) {
			elements.add(node);
			for (const descendant of Array.from(node.querySelectorAll(descendantSelector))) elements.add(descendant);
		}
		return elements;
	};
	injectEmbedSizingStyles = (documentRef) => {
		if (documentRef.getElementById(EMBED_STYLE_ID)) return;
		const style = documentRef.createElement("style");
		style.id = EMBED_STYLE_ID;
		style.textContent = `${`:where(#storybook-root > :is(${BLOCK_LEVEL_TAGS.join(", ")}))`} {
    width: fit-content;
    max-width: 100%;
  }`;
		documentRef.head.appendChild(style);
	};
	removeEmbedSizingStyles = (documentRef) => {
		documentRef.getElementById(EMBED_STYLE_ID)?.remove();
	};
	injectEmbedUiStyles = (documentRef) => {
		if (documentRef.getElementById(EMBED_UI_STYLE_ID)) return;
		const style = documentRef.createElement("style");
		style.id = EMBED_UI_STYLE_ID;
		style.textContent = `
    .sb-preparing-story,
    .sb-preparing-docs {
      display: none !important;
    }
  `;
		documentRef.head.appendChild(style);
	};
	lastDimensions = null;
	sendResizeMessage = (elements, windowRef, documentRef, getViewport) => {
		if (!elements.size) return;
		injectEmbedSizingStyles(documentRef);
		const dimensions = getDimensions(elements, documentRef);
		removeEmbedSizingStyles(documentRef);
		const viewport = getViewport?.();
		if (dimensions.width === lastDimensions?.width && dimensions.height === lastDimensions?.height && iframeResizeViewportsEqual(viewport, lastDimensions?.viewport)) return;
		const message = JSON.stringify({
			src: windowRef.location.toString(),
			context: IFRAME_RESIZE_CONTEXT,
			width: dimensions.width,
			height: dimensions.height,
			...viewport ? { viewport } : {}
		});
		lastDimensions = {
			...dimensions,
			viewport
		};
		try {
			if (windowRef.parent !== windowRef) windowRef.parent.postMessage(message, "*");
		} catch {}
	};
	debounce = (callback) => {
		let rafId = null;
		const debounced = () => {
			if (rafId !== null) cancelAnimationFrame(rafId);
			rafId = requestAnimationFrame(() => {
				callback();
				rafId = null;
			});
		};
		debounced.cancel = () => {
			if (rafId !== null) {
				cancelAnimationFrame(rafId);
				rafId = null;
			}
		};
		return debounced;
	};
	setupContentResizeBroadcast = (options = {}) => {
		const { getViewport } = options;
		const windowRef = globalThis.window;
		const documentRef = globalThis.document;
		if (!windowRef || !documentRef) return {};
		if (!shouldEmbed({ search: documentRef.location.search })) return {};
		lastDimensions = null;
		const freezing = shouldFreeze({ search: documentRef.location.search });
		if (freezing) injectEmbedUiStyles(documentRef);
		let contentFrozen = false;
		const measureAndSend = () => {
			const elements = getTrackedElements();
			sendResizeMessage(elements, windowRef, documentRef, getViewport);
		};
		const onParentMessage = (event) => {
			if (event.source !== windowRef.parent) return;
			try {
				if ((typeof event.data === "string" ? JSON.parse(event.data) : event.data)?.context === "iframe.resize.request") {
					if (freezing && !contentFrozen) return;
					lastDimensions = null;
					measureAndSend();
				}
			} catch {}
		};
		windowRef.addEventListener("message", onParentMessage);
		const cleanups = [() => windowRef.removeEventListener("message", onParentMessage)];
		if (freezing) return {
			onContentFrozen: () => {
				contentFrozen = true;
				measureAndSend();
			},
			cleanup: () => cleanups.forEach((fn) => fn())
		};
		const trackedElements = getTrackedElements();
		const update = () => sendResizeMessage(trackedElements, windowRef, documentRef, getViewport);
		const debouncedUpdate = debounce(update);
		const resizeObserver = new ResizeObserver(debouncedUpdate);
		for (const element of trackedElements) resizeObserver.observe(element);
		const mutationObserver = new MutationObserver(() => {
			debouncedUpdate();
			const updatedElements = getTrackedElements();
			for (const element of updatedElements) if (!trackedElements.has(element)) {
				resizeObserver.observe(element);
				trackedElements.add(element);
			}
			for (const element of trackedElements) if (!updatedElements.has(element)) {
				resizeObserver.unobserve(element);
				trackedElements.delete(element);
			}
		});
		mutationObserver.observe(documentRef.body, {
			childList: true,
			subtree: true
		});
		windowRef.addEventListener("resize", debouncedUpdate);
		cleanups.push(() => debouncedUpdate.cancel(), () => resizeObserver.disconnect(), () => mutationObserver.disconnect(), () => windowRef.removeEventListener("resize", debouncedUpdate));
		measureAndSend();
		return { cleanup: () => cleanups.forEach((fn) => fn()) };
	};
}));
//#endregion
//#region src/preview-api/modules/preview-web/PreviewWithSelection.tsx
/** Whether the preview runs inside a frame of the manager, which navigates landmarks on F6. */
function isEmbedded() {
	return !!globalWindow.parent && globalWindow.parent !== globalWindow.self;
}
function focusInInput(event) {
	const target = event.composedPath && event.composedPath()[0] || event.target;
	return /input|textarea/i.test(target.tagName) || target.getAttribute("contenteditable") !== null;
}
function isStoryRender(r) {
	return r.type === "story";
}
function isDocsRender(r) {
	return r.type === "docs";
}
function isCsfDocsRender(r) {
	return isDocsRender(r) && r.subtype === "csf";
}
var globalWindow, PreviewWithSelection;
var init_PreviewWithSelection = __esmMin((() => {
	init_client_logger();
	init_core_events();
	init_preview_errors();
	init_tiny_invariant();
	init_tags();
	init_story_index_filters();
	init_Preview();
	init_embedMode();
	init_getEmbedResizeViewport();
	init_CsfDocsRender();
	init_MdxDocsRender();
	init_Render();
	init_StoryRender();
	init_setupContentResizeBroadcast();
	init_setupStoryFreezer();
	globalWindow = globalThis;
	PreviewWithSelection = class extends Preview {
		constructor(importFn, getProjectAnnotations, selectionStore, view) {
			super(importFn, getProjectAnnotations, void 0, false);
			this.importFn = importFn;
			this.getProjectAnnotations = getProjectAnnotations;
			this.selectionStore = selectionStore;
			this.view = view;
			this.pendingPreloads = /* @__PURE__ */ new Map();
			this.preloadsDrained = null;
			this.initialize();
		}
		setupListeners() {
			super.setupListeners();
			globalWindow.onkeydown = this.onKeydown.bind(this);
			globalWindow.addEventListener?.("react-aria-landmark-navigation", (event) => {
				if (isEmbedded()) event.preventDefault();
			});
			const { onContentFrozen } = setupContentResizeBroadcast({ getViewport: () => {
				const render = this.currentRender;
				if (!render || !isStoryRender(render)) return;
				return getEmbedResizeViewport(this.storyStoreValue, render, {
					width: globalWindow.innerWidth,
					height: globalWindow.innerHeight
				});
			} });
			setupStoryFreezer(this.channel, { onFrozen: onContentFrozen });
			this.channel.on(SET_CURRENT_STORY, this.onSetCurrentStory.bind(this));
			this.channel.on(UPDATE_QUERY_PARAMS, this.onUpdateQueryParams.bind(this));
			this.channel.on(PRELOAD_ENTRIES, this.onPreloadStories.bind(this));
			this.channel.on(NAVIGATE_URL, this.onNavigateUrl.bind(this));
		}
		onNavigateUrl(url) {
			if (url.startsWith("#")) this.view.scrollToAnchor?.(url);
		}
		async setInitialGlobals() {
			if (!this.storyStoreValue) throw new CalledPreviewMethodBeforeInitializationError({ methodName: "setInitialGlobals" });
			const { globals } = this.selectionStore.selectionSpecifier || {};
			if (globals) this.storyStoreValue.userGlobals.updateFromPersisted(globals);
			this.emitGlobals();
		}
		async initializeWithStoryIndex(storyIndex) {
			await super.initializeWithStoryIndex(storyIndex);
			return this.selectSpecifiedStory();
		}
		async selectSpecifiedStory() {
			if (!this.storyStoreValue) throw new CalledPreviewMethodBeforeInitializationError({ methodName: "selectSpecifiedStory" });
			if (this.selectionStore.selection) {
				await this.renderSelection();
				return;
			}
			if (!this.selectionStore.selectionSpecifier) {
				this.renderMissingStory();
				return;
			}
			const { storySpecifier, args } = this.selectionStore.selectionSpecifier;
			const entry = this.storyStoreValue.storyIndex.entryFromSpecifier(storySpecifier);
			if (!entry) {
				if (storySpecifier === "*") this.renderStoryLoadingException(storySpecifier, new EmptyIndexError());
				else this.renderStoryLoadingException(storySpecifier, new NoStoryMatchError({ storySpecifier: storySpecifier.toString() }));
				return;
			}
			const { id: storyId, type: viewMode } = entry;
			this.selectionStore.setSelection({
				storyId,
				viewMode
			});
			this.channel.emit(STORY_SPECIFIED, this.selectionStore.selection);
			this.channel.emit(CURRENT_STORY_WAS_SET, this.selectionStore.selection);
			await this.renderSelection({ persistedArgs: args });
		}
		async onGetProjectAnnotationsChanged({ getProjectAnnotations }) {
			await super.onGetProjectAnnotationsChanged({ getProjectAnnotations });
			if (this.selectionStore.selection) this.renderSelection();
		}
		async onStoriesChanged({ importFn, storyIndex }) {
			await super.onStoriesChanged({
				importFn,
				storyIndex
			});
			if (this.selectionStore.selection) await this.renderSelection();
			else await this.selectSpecifiedStory();
		}
		onKeydown(event) {
			if (this.storyRenders.find((r) => r.disableKeyListeners)) return;
			const isLandmarkNavigation = event.key === "F6" && isEmbedded();
			if (isLandmarkNavigation) event.preventDefault();
			if (!isLandmarkNavigation && focusInInput(event)) return;
			const { altKey, ctrlKey, metaKey, shiftKey, key, code, keyCode } = event;
			this.channel.emit(PREVIEW_KEYDOWN, { event: {
				altKey,
				ctrlKey,
				metaKey,
				shiftKey,
				key,
				code,
				keyCode
			} });
		}
		async onSetCurrentStory(selection) {
			/**
			* At the end of the initialization promise we will read the current story from the selection
			* store, so make sure we've updated it with the new selection or we'll lose track of it at the
			* end of init.
			*/
			this.selectionStore.setSelection({
				viewMode: "story",
				...selection
			});
			await this.storeInitializationPromise;
			this.channel.emit(CURRENT_STORY_WAS_SET, this.selectionStore.selection);
			this.renderSelection();
		}
		onUpdateQueryParams(queryParams) {
			this.selectionStore.setQueryParams(queryParams);
		}
		async onUpdateGlobals({ globals }) {
			const currentStory = this.currentRender instanceof StoryRender && this.currentRender.story || void 0;
			await super.onUpdateGlobals({
				globals,
				currentStory
			});
			if (this.currentRender instanceof MdxDocsRender || this.currentRender instanceof CsfDocsRender) await this.currentRender.rerender?.();
		}
		async onUpdateArgs({ storyId, updatedArgs }) {
			super.onUpdateArgs({
				storyId,
				updatedArgs
			});
		}
		async onPreloadStories(request) {
			this.pendingPreloads.set(request.source, request);
			this.preloadsDrained ??= this.drainPreloads();
			await this.preloadsDrained;
		}
		async drainPreloads() {
			await this.storeInitializationPromise;
			while (this.pendingPreloads.size > 0) {
				const request = this.takePreload();
				await Promise.allSettled(request.ids.map((id) => this.storyStoreValue?.loadEntry(id)));
			}
			this.preloadsDrained = null;
		}
		takePreload() {
			const waiting = [...this.pendingPreloads];
			const [source, request] = waiting.find(([key]) => key !== "sibling") ?? waiting[0] ?? [];
			this.pendingPreloads.delete(source);
			return request;
		}
		async renderSelection({ persistedArgs } = {}) {
			const { renderToCanvas } = this;
			if (!this.storyStoreValue || !renderToCanvas) throw new CalledPreviewMethodBeforeInitializationError({ methodName: "renderSelection" });
			const { selection } = this.selectionStore;
			if (!selection) throw new Error("Cannot call renderSelection as no selection was made");
			const { storyId } = selection;
			let entry;
			try {
				entry = await this.storyStoreValue.storyIdToEntry(storyId);
			} catch (err) {
				if (this.currentRender) await this.teardownRender(this.currentRender);
				this.renderStoryLoadingException(storyId, err);
				return;
			}
			const storyIdChanged = this.currentSelection?.storyId !== storyId;
			const viewModeChanged = this.currentRender?.type !== entry.type;
			if (storyIdChanged || viewModeChanged) if (entry.type === "story") this.view.showPreparingStory({ immediate: viewModeChanged });
			else this.view.showPreparingDocs({ immediate: viewModeChanged });
			if (this.currentRender?.isPreparing()) await this.teardownRender(this.currentRender);
			let render;
			if (entry.type === "story") render = new StoryRender(this.channel, this.storyStoreValue, renderToCanvas, this.mainStoryCallbacks(storyId), storyId, "story", { autoplay: shouldAutoplay({ search: globalWindow.location?.search ?? "" }) });
			else if (isMdxEntry(entry)) render = new MdxDocsRender(this.channel, this.storyStoreValue, entry, this.mainStoryCallbacks(storyId));
			else render = new CsfDocsRender(this.channel, this.storyStoreValue, entry, this.mainStoryCallbacks(storyId));
			const lastSelection = this.currentSelection;
			this.currentSelection = selection;
			const lastRender = this.currentRender;
			this.currentRender = render;
			try {
				await render.prepare();
			} catch (err) {
				if (lastRender) await this.teardownRender(lastRender);
				if (err !== PREPARE_ABORTED) this.renderStoryLoadingException(storyId, err);
				return;
			}
			const implementationChanged = !storyIdChanged && lastRender && !render.isEqual(lastRender);
			if (persistedArgs && isStoryRender(render)) {
				invariant(!!render.story);
				this.storyStoreValue.args.updateFromPersisted(render.story, persistedArgs);
			}
			if (lastRender && !lastRender.torndown && !storyIdChanged && !implementationChanged && !viewModeChanged) {
				this.currentRender = lastRender;
				this.channel.emit(STORY_UNCHANGED, storyId);
				this.view.showMain();
				return;
			}
			if (lastRender) await this.teardownRender(lastRender, {
				viewModeChanged,
				keepRenderedDom: !storyIdChanged && !viewModeChanged
			});
			if (this.currentRender !== render) {
				if (!render.torndown) await this.teardownRender(render);
				return;
			}
			if (lastSelection && (storyIdChanged || viewModeChanged)) this.channel.emit(STORY_CHANGED, storyId);
			if (isStoryRender(render)) {
				invariant(!!render.story);
				const { parameters, initialArgs, argTypes, unmappedArgs, initialGlobals, userGlobals, storyGlobals, globals } = this.storyStoreValue.getStoryContext(render.story);
				this.channel.emit(STORY_PREPARED, {
					id: storyId,
					parameters,
					initialArgs,
					argTypes,
					args: unmappedArgs
				});
				this.channel.emit(GLOBALS_UPDATED, {
					userGlobals,
					storyGlobals,
					globals,
					initialGlobals
				});
			} else {
				let { parameters } = this.storyStoreValue.projectAnnotations;
				const { initialGlobals, globals } = this.storyStoreValue.userGlobals;
				this.channel.emit(GLOBALS_UPDATED, {
					globals,
					initialGlobals,
					storyGlobals: {},
					userGlobals: globals
				});
				if (isCsfDocsRender(render) || render.entry.tags?.includes(Tag.ATTACHED_MDX)) {
					if (!render.csfFiles) throw new MdxFileWithNoCsfReferencesError({ storyId });
					({parameters} = this.storyStoreValue.preparedMetaFromCSFFile({ csfFile: render.csfFiles[0] }));
				}
				this.channel.emit(DOCS_PREPARED, {
					id: storyId,
					parameters
				});
			}
			if (isStoryRender(render)) {
				invariant(!!render.story);
				this.storyRenders.push(render);
				render.renderToElement(this.view.prepareForStory(render.story, { scrollReset: storyIdChanged || viewModeChanged }));
			} else render.renderToElement(this.view.prepareForDocs({ scrollReset: storyIdChanged || viewModeChanged }), this.renderStoryToElement.bind(this));
		}
		async teardownRender(render, { viewModeChanged = false, keepRenderedDom = false } = {}) {
			this.storyRenders = this.storyRenders.filter((r) => r !== render);
			await render?.teardown?.({
				viewModeChanged,
				keepRenderedDom
			});
		}
		mainStoryCallbacks(storyId) {
			return {
				showStoryDuringRender: () => this.view.showStoryDuringRender(),
				showMain: () => this.view.showMain(),
				showError: (err) => this.renderError(storyId, err),
				showException: (err) => this.renderException(storyId, err)
			};
		}
		renderPreviewEntryError(reason, err) {
			super.renderPreviewEntryError(reason, err);
			this.view.showErrorDisplay(err);
		}
		renderMissingStory() {
			this.view.showNoPreview();
			this.channel.emit(STORY_MISSING);
		}
		renderStoryLoadingException(storySpecifier, err) {
			logger.error(err);
			this.view.showErrorDisplay(err);
			this.channel.emit(STORY_MISSING, storySpecifier);
		}
		renderException(storyId, error) {
			const { name = "Error", message = String(error), stack } = error;
			const renderId = this.currentRender?.renderId;
			this.channel.emit(STORY_THREW_EXCEPTION, {
				name,
				message,
				stack
			});
			this.channel.emit(STORY_RENDER_PHASE_CHANGED, {
				newPhase: "errored",
				renderId,
				storyId
			});
			this.view.showErrorDisplay(error);
			logger.error(`Error rendering story '${storyId}':`);
			logger.error(error);
		}
		renderError(storyId, { title, description }) {
			const renderId = this.currentRender?.renderId;
			this.channel.emit(STORY_ERRORED, {
				title,
				description
			});
			this.channel.emit(STORY_RENDER_PHASE_CHANGED, {
				newPhase: "errored",
				renderId,
				storyId
			});
			this.view.showErrorDisplay({
				message: title,
				stack: description
			});
			logger.error(`Error rendering story ${title}: ${description}`);
		}
	};
}));
//#endregion
//#region src/preview-api/modules/preview-web/parseArgsParam.ts
var VALIDATION_REGEXP, NUMBER_REGEXP, HEX_REGEXP, COLOR_REGEXP, validateArgs, QUERY_OPTIONS, parseArgsParam;
var init_parseArgsParam = __esmMin((() => {
	init_client_logger();
	init_predicate();
	init_main$1();
	init_esm();
	VALIDATION_REGEXP = /^[a-zA-Z0-9 _-]*$/;
	NUMBER_REGEXP = /^-?[0-9]+(\.[0-9]+)?$/;
	HEX_REGEXP = /^#([a-f0-9]{3,4}|[a-f0-9]{6}|[a-f0-9]{8})$/i;
	COLOR_REGEXP = /^(rgba?|hsla?)\(([0-9]{1,3}),\s?([0-9]{1,3})%?,\s?([0-9]{1,3})%?,?\s?([0-9](\.[0-9]{1,2})?)?\)$/i;
	validateArgs = (key = "", value) => {
		if (key === null) return false;
		if (key === "" || !VALIDATION_REGEXP.test(key)) return false;
		if (value === null || value === void 0) return true;
		if (value instanceof Date) return true;
		if (typeof value === "number" || typeof value === "boolean") return true;
		if (typeof value === "string") return VALIDATION_REGEXP.test(value) || NUMBER_REGEXP.test(value) || HEX_REGEXP.test(value) || COLOR_REGEXP.test(value);
		if (Array.isArray(value)) return value.every((v) => validateArgs(key, v));
		if (isPlainObject(value)) return Object.entries(value).every(([k, v]) => validateArgs(k, v));
		return false;
	};
	QUERY_OPTIONS = {
		delimiter: ";",
		nesting: true,
		arrayRepeat: true,
		arrayRepeatSyntax: "bracket",
		nestingSyntax: "js",
		valueDeserializer(str) {
			if (str.startsWith("!")) {
				if (str === "!undefined") return;
				if (str === "!null") return null;
				if (str === "!true") return true;
				if (str === "!false") return false;
				if (str.startsWith("!date(") && str.endsWith(")")) return new Date(str.replaceAll(" ", "+").slice(6, -1));
				if (str.startsWith("!hex(") && str.endsWith(")")) return `#${str.slice(5, -1)}`;
				const color = str.slice(1).match(COLOR_REGEXP);
				if (color) {
					const [, space, first, second, third, alpha] = color;
					const unit = space.toLowerCase().startsWith("hsl") ? "%" : "";
					const channels = `${first}, ${second}${unit}, ${third}${unit}`;
					return alpha === void 0 ? `${space}(${channels})` : `${space}(${channels}, ${alpha})`;
				}
			}
			if (NUMBER_REGEXP.test(str)) {
				const number = Number(str);
				return String(number) === str ? number : str;
			}
			return str;
		}
	};
	parseArgsParam = (argsString) => {
		const parts = argsString.split(";").map((part) => part.replace("=", "~").replace(":", "="));
		return Object.entries(parse(parts.join(";"), QUERY_OPTIONS)).reduce((acc, [key, value]) => {
			if (validateArgs(key, value)) return Object.assign(acc, { [key]: value });
			once.warn(dedent`
      Omitted potentially unsafe URL args.

      More info: https://storybook.js.org/docs/writing-stories/args?ref=error#setting-args-through-the-url
    `);
			return acc;
		}, {});
	};
}));
//#endregion
//#region src/preview-api/modules/preview-web/UrlStore.ts
function pathToId(path) {
	const match = (path || "").match(PATH_REGEX);
	if (!match) throw new Error(`Invalid path '${path}',  must start with '/story/' or '/docs/'`);
	return match[2];
}
function pathToViewMode(path) {
	return (path || "").match(PATH_REGEX)?.[1];
}
var PATH_REGEX, getQueryString, setPath, isObject, getFirstString, getSelectionSpecifierFromPath, UrlStore;
var init_UrlStore = __esmMin((() => {
	init_main$1();
	init_parseArgsParam();
	PATH_REGEX = /^\/(story|docs)\/(.+)/;
	getQueryString = ({ selection, extraParams }) => {
		const search = globalThis.location?.search.slice(1);
		const { path, selectedKind, selectedStory, ...rest } = parse(search);
		return `?${stringify({
			...rest,
			...extraParams,
			...selection && {
				id: selection.storyId,
				viewMode: selection.viewMode
			}
		})}`;
	};
	setPath = (selection) => {
		if (!selection) return;
		const query = getQueryString({ selection });
		const { hash = "" } = globalThis.location;
		globalThis.document.title = selection.storyId;
		globalThis.history.replaceState({}, "", `${globalThis.location.pathname}${query}${hash}`);
	};
	isObject = (val) => val != null && typeof val === "object" && Array.isArray(val) === false;
	getFirstString = (v) => {
		if (v === void 0) return;
		if (typeof v === "string") return v;
		if (Array.isArray(v)) return getFirstString(v[0]);
		if (isObject(v)) return getFirstString(Object.values(v).filter(Boolean));
	};
	getSelectionSpecifierFromPath = () => {
		if (typeof globalThis.location !== "undefined") {
			const query = parse(globalThis.location.search.slice(1));
			const args = typeof query.args === "string" ? parseArgsParam(query.args) : void 0;
			const globals = typeof query.globals === "string" ? parseArgsParam(query.globals) : void 0;
			const path = getFirstString(query.path);
			let viewMode = getFirstString(query.viewMode);
			if (typeof viewMode !== "string" || !viewMode) viewMode = path && pathToViewMode(path) || "story";
			else if (!viewMode.match(/docs|story/)) return null;
			const storyId = path ? pathToId(path) : getFirstString(query.id);
			if (storyId) return {
				storySpecifier: storyId,
				args,
				globals,
				viewMode
			};
		}
		return null;
	};
	UrlStore = class {
		constructor() {
			this.selectionSpecifier = getSelectionSpecifierFromPath();
		}
		setSelection(selection) {
			this.selection = selection;
			setPath(this.selection);
		}
		setQueryParams(queryParams) {
			const query = getQueryString({ extraParams: queryParams });
			const { hash = "" } = globalThis.location;
			globalThis.history.replaceState({}, "", `${globalThis.location.pathname}${query}${hash}`);
		}
	};
}));
//#endregion
//#region src/preview-api/modules/preview-web/WebView.ts
var import_ansi_to_html, document$1, PREPARING_DELAY, Mode, classes, layoutClassMap, ansiConverter, WebView;
var init_WebView = __esmMin((() => {
	init_client_logger();
	import_ansi_to_html = /* @__PURE__ */ __toESM(require_ansi_to_html(), 1);
	init_main$1();
	init_esm();
	init_is_reduced_motion_enabled();
	({document: document$1} = globalThis);
	PREPARING_DELAY = 100;
	Mode = /* @__PURE__ */ function(Mode) {
		Mode["MAIN"] = "MAIN";
		Mode["NOPREVIEW"] = "NOPREVIEW";
		Mode["PREPARING_STORY"] = "PREPARING_STORY";
		Mode["PREPARING_DOCS"] = "PREPARING_DOCS";
		Mode["ERROR"] = "ERROR";
		return Mode;
	}(Mode || {});
	classes = {
		PREPARING_STORY: "sb-show-preparing-story",
		PREPARING_DOCS: "sb-show-preparing-docs",
		MAIN: "sb-show-main",
		NOPREVIEW: "sb-show-nopreview",
		ERROR: "sb-show-errordisplay"
	};
	layoutClassMap = {
		centered: "sb-main-centered",
		fullscreen: "sb-main-fullscreen",
		padded: "sb-main-padded"
	};
	ansiConverter = new import_ansi_to_html.default({ escapeXML: true });
	WebView = class {
		constructor() {
			this.testing = false;
			if (typeof document$1 !== "undefined") {
				const { __SPECIAL_TEST_PARAMETER__ } = parse(document$1.location.search.slice(1));
				switch (__SPECIAL_TEST_PARAMETER__) {
					case "preparing-story":
						this.showPreparingStory();
						this.testing = true;
						break;
					case "preparing-docs":
						this.showPreparingDocs();
						this.testing = true;
						break;
					default:
				}
			}
		}
		prepareForStory(story, { scrollReset = true } = {}) {
			this.showStory();
			this.applyLayout(story.parameters.layout);
			if (scrollReset) {
				document$1.documentElement.scrollTop = 0;
				document$1.documentElement.scrollLeft = 0;
			}
			const storyRoot = this.storyRoot();
			this.applyHtmlLang(storyRoot, story.parameters.htmlLang);
			return storyRoot;
		}
		storyRoot() {
			return document$1.getElementById("storybook-root");
		}
		prepareForDocs({ scrollReset = true } = {}) {
			this.showMain();
			this.showDocs();
			this.applyLayout("fullscreen");
			if (scrollReset) {
				document$1.documentElement.scrollTop = 0;
				document$1.documentElement.scrollLeft = 0;
			}
			return this.docsRoot();
		}
		docsRoot() {
			return document$1.getElementById("storybook-docs");
		}
		scrollToAnchor(hash) {
			document$1.getElementById(decodeURIComponent(hash.substring(1)))?.scrollIntoView({ behavior: isReduceMotionEnabled() ? "instant" : "smooth" });
		}
		applyLayout(layout = "padded") {
			if (layout === "none") {
				document$1.body.classList.remove(this.currentLayoutClass);
				this.currentLayoutClass = null;
				return;
			}
			this.checkIfLayoutExists(layout);
			const layoutClass = layoutClassMap[layout];
			document$1.body.classList.remove(this.currentLayoutClass);
			document$1.body.classList.add(layoutClass);
			this.currentLayoutClass = layoutClass;
		}
		/**
		* Injects a BCP-47 lang attribute to the story root, or removes it if `lang` is null.
		*/
		applyHtmlLang(element, lang) {
			if (lang) element.setAttribute("lang", lang);
			else element.removeAttribute("lang");
		}
		checkIfLayoutExists(layout) {
			if (!layoutClassMap[layout]) logger.warn(dedent`
          The desired layout: ${layout} is not a valid option.
          The possible options are: ${Object.keys(layoutClassMap).join(", ")}, none.
        `);
		}
		showMode(mode) {
			clearTimeout(this.preparingTimeout);
			Object.keys(Mode).forEach((otherMode) => {
				if (otherMode === mode) document$1.body.classList.add(classes[otherMode]);
				else document$1.body.classList.remove(classes[otherMode]);
			});
		}
		showErrorDisplay({ message = "", stack = "" }) {
			let header = message;
			let detail = stack;
			const parts = message.split("\n");
			if (parts.length > 1) {
				[header] = parts;
				detail = parts.slice(1).join("\n").replace(/^\n/, "");
			}
			document$1.getElementById("error-message").innerHTML = ansiConverter.toHtml(header);
			document$1.getElementById("error-stack").innerHTML = ansiConverter.toHtml(detail);
			this.showMode("ERROR");
		}
		showNoPreview() {
			if (this.testing) return;
			this.showMode("NOPREVIEW");
			this.storyRoot()?.setAttribute("hidden", "true");
			this.docsRoot()?.setAttribute("hidden", "true");
		}
		showPreparingStory({ immediate = false } = {}) {
			clearTimeout(this.preparingTimeout);
			if (immediate) this.showMode("PREPARING_STORY");
			else this.preparingTimeout = setTimeout(() => this.showMode("PREPARING_STORY"), PREPARING_DELAY);
		}
		showPreparingDocs({ immediate = false } = {}) {
			clearTimeout(this.preparingTimeout);
			if (immediate) this.showMode("PREPARING_DOCS");
			else this.preparingTimeout = setTimeout(() => this.showMode("PREPARING_DOCS"), PREPARING_DELAY);
		}
		showMain() {
			this.showMode("MAIN");
		}
		showDocs() {
			this.storyRoot().setAttribute("hidden", "true");
			this.docsRoot().removeAttribute("hidden");
		}
		showStory() {
			this.docsRoot().setAttribute("hidden", "true");
			this.storyRoot().removeAttribute("hidden");
		}
		showStoryDuringRender() {
			document$1.body.classList.add(classes.MAIN);
		}
	};
}));
//#endregion
//#region src/preview-api/modules/preview-web/PreviewWeb.tsx
var PreviewWeb;
var init_PreviewWeb = __esmMin((() => {
	init_PreviewWithSelection();
	init_UrlStore();
	init_WebView();
	PreviewWeb = class extends PreviewWithSelection {
		constructor(importFn, getProjectAnnotations) {
			super(importFn, getProjectAnnotations, new UrlStore(), new WebView());
			this.importFn = importFn;
			this.getProjectAnnotations = getProjectAnnotations;
			globalThis.__STORYBOOK_PREVIEW__ = this;
		}
	};
}));
//#endregion
//#region src/preview-api/modules/preview-web/simulate-pageload.ts
function simulateDOMContentLoaded() {
	const DOMContentLoadedEvent = globalThis.document.createEvent("Event");
	DOMContentLoadedEvent.initEvent("DOMContentLoaded", true, true);
	globalThis.document.dispatchEvent(DOMContentLoadedEvent);
}
function insertScript($script, callback, $scriptRoot) {
	const scriptEl = globalThis.document.createElement("script");
	scriptEl.type = $script.type === "module" ? "module" : "text/javascript";
	if ($script.src) {
		scriptEl.onload = callback;
		scriptEl.onerror = callback;
		scriptEl.src = $script.src;
	} else scriptEl.textContent = $script.innerText;
	if ($scriptRoot) $scriptRoot.appendChild(scriptEl);
	else globalThis.document.head.appendChild(scriptEl);
	$script.parentNode.removeChild($script);
	if (!$script.src) callback();
}
function insertScriptsSequentially(scriptsToExecute, callback, index = 0) {
	scriptsToExecute[index](() => {
		index++;
		if (index === scriptsToExecute.length) callback();
		else insertScriptsSequentially(scriptsToExecute, callback, index);
	});
}
function simulatePageLoad($container) {
	let $scriptsRoot = globalThis.document.getElementById(SCRIPTS_ROOT_ID);
	if (!$scriptsRoot) {
		$scriptsRoot = globalThis.document.createElement("div");
		$scriptsRoot.id = SCRIPTS_ROOT_ID;
		globalThis.document.body.appendChild($scriptsRoot);
	} else $scriptsRoot.innerHTML = "";
	const $scripts = Array.from($container.querySelectorAll(SCRIPT));
	if ($scripts.length) {
		const scriptsToExecute = [];
		$scripts.forEach(($script) => {
			const typeAttr = $script.getAttribute("type");
			if (!typeAttr || runScriptTypes.includes(typeAttr)) scriptsToExecute.push((callback) => insertScript($script, callback, $scriptsRoot));
		});
		if (scriptsToExecute.length) insertScriptsSequentially(scriptsToExecute, simulateDOMContentLoaded, void 0);
	} else simulateDOMContentLoaded();
}
var runScriptTypes, SCRIPT, SCRIPTS_ROOT_ID;
var init_simulate_pageload = __esmMin((() => {
	runScriptTypes = [
		"application/javascript",
		"application/ecmascript",
		"application/x-ecmascript",
		"application/x-javascript",
		"text/ecmascript",
		"text/javascript",
		"text/javascript1.0",
		"text/javascript1.1",
		"text/javascript1.2",
		"text/javascript1.3",
		"text/javascript1.4",
		"text/javascript1.5",
		"text/jscript",
		"text/livescript",
		"text/x-ecmascript",
		"text/x-javascript",
		"module"
	];
	SCRIPT = "script";
	SCRIPTS_ROOT_ID = "scripts-root";
}));
//#endregion
//#region src/preview-api/modules/preview-web/emitTransformCode.ts
async function emitTransformCode(source, context, warning, previewOnly = false) {
	const transform = context.parameters?.docs?.source?.transform;
	const { id, unmappedArgs } = context;
	const transformed = transform && source ? transform?.(source, context) : source;
	const result = transformed ? await transformed : void 0;
	addons.getChannel().emit(SNIPPET_RENDERED, {
		id,
		source: result,
		args: unmappedArgs,
		warning,
		previewOnly: previewOnly || Boolean(transform)
	});
}
var init_emitTransformCode = __esmMin((() => {
	init_docs_tools();
	init_addons$1();
}));
//#endregion
//#region src/preview-api/modules/preview-web/index.ts
var init_preview_web$1 = __esmMin((() => {
	init_store();
	init_Preview();
	init_PreviewWeb();
	init_PreviewWithSelection();
	init_UrlStore();
	init_WebView();
	init_simulate_pageload();
	init_DocsContext();
	init_emitTransformCode();
	init_animation_utils();
}));
//#endregion
//#region src/preview-api/preview-web.ts
var init_preview_web = __esmMin((() => {
	init_preview_web$1();
}));
//#endregion
//#region src/preview-api/index.ts
var preview_api_exports = /* @__PURE__ */ __exportAll({
	DocsContext: () => DocsContext,
	HooksContext: () => HooksContext,
	Preview: () => Preview,
	PreviewWeb: () => PreviewWeb,
	PreviewWithSelection: () => PreviewWithSelection,
	ReporterAPI: () => ReporterAPI,
	StoryStore: () => StoryStore,
	Tag: () => Tag,
	UrlStore: () => UrlStore,
	WebView: () => WebView,
	addons: () => addons,
	applyHooks: () => applyHooks,
	clearChannel: () => clearChannel,
	combineArgs: () => combineArgs,
	combineParameters: () => combineParameters,
	composeConfigs: () => composeConfigs,
	composeStepRunners: () => composeStepRunners,
	composeStories: () => composeStories,
	composeStory: () => composeStory,
	decorateStory: () => decorateStory,
	defaultDecorateStory: () => defaultDecorateStory,
	emitTransformCode: () => emitTransformCode,
	ensureChannel: () => ensureChannel,
	filterArgTypes: () => filterArgTypes,
	getChannel: () => getChannel,
	getCsfFactoryAnnotations: () => getCsfFactoryAnnotations,
	getService: () => getService,
	inferControls: () => inferControls,
	installNoopChannel: () => installNoopChannel,
	makeDecorator: () => makeDecorator,
	normalizeArrays: () => normalizeArrays,
	normalizeProjectAnnotations: () => normalizeProjectAnnotations,
	normalizeStory: () => normalizeStory,
	pauseAnimations: () => pauseAnimations,
	prepareMeta: () => prepareMeta,
	prepareStory: () => prepareStory,
	registerService: () => registerService,
	sanitizeStoryContextUpdate: () => sanitizeStoryContextUpdate,
	setChannel: () => setChannel,
	setDefaultProjectAnnotations: () => setDefaultProjectAnnotations,
	setProjectAnnotations: () => setProjectAnnotations,
	simulateDOMContentLoaded: () => simulateDOMContentLoaded,
	simulatePageLoad: () => simulatePageLoad,
	sortStoriesV7: () => sortStoriesV7,
	useArgs: () => useArgs,
	useCallback: () => useCallback,
	useChannel: () => useChannel,
	useEffect: () => useEffect,
	useGlobals: () => useGlobals,
	useMemo: () => useMemo,
	useParameter: () => useParameter,
	useReducer: () => useReducer,
	useRef: () => useRef,
	useState: () => useState,
	useStoryContext: () => useStoryContext,
	userOrAutoTitle: () => userOrAutoTitle,
	userOrAutoTitleFromSpecifier: () => userOrAutoTitleFromSpecifier,
	waitForAnimations: () => waitForAnimations
});
var init_preview_api = __esmMin((() => {
	init_addons();
	init_preview_web();
	init_store();
	init_csf();
	init_tags();
	init_preview();
	init_channel_slot();
}));
//#endregion
//#region src/preview/globals/runtime.ts
var globalsNameValueMap;
var init_runtime$1 = __esmMin((() => {
	init_channels();
	init_client_logger();
	init_core_events();
	init_preview_errors();
	init_types();
	init_actions();
	init_preview_api();
	init_test();
	globalsNameValueMap = {
		"@storybook/global": { get global() {
			deprecate("`@storybook/global` is deprecated and will be removed in Storybook 12, use `globalThis` instead. See https://github.com/storybookjs/storybook/blob/next/MIGRATION.md#storybookglobal-is-deprecated");
			return globalThis;
		} },
		"storybook/test": test_exports,
		"storybook/actions": actions_exports,
		"storybook/preview-api": preview_api_exports,
		"storybook/internal/channels": channels_exports,
		"storybook/internal/client-logger": client_logger_exports,
		"storybook/internal/core-events": core_events_exports,
		"storybook/internal/types": types_exports,
		"storybook/internal/preview-errors": preview_errors_exports,
		"storybook/internal/preview-api": preview_api_exports
	};
}));
//#endregion
//#region src/preview/preview-navigator.ts
async function maybeSetupPreviewNavigator() {
	const url = new URL(window.location.href);
	if (url.searchParams.get("navigator") !== "true" || globalThis.__STORYBOOK_PREVIEW_NAVIGATOR__) return;
	globalThis.__STORYBOOK_PREVIEW_NAVIGATOR__ = true;
	const index = await (await fetch("./index.json")).json();
	const currentEntryId = url.searchParams.get("id");
	if (!currentEntryId) {
		const firstEntry = Object.values(index.entries)[0];
		if (firstEntry) {
			url.searchParams.set("id", firstEntry.id);
			url.searchParams.set("viewMode", firstEntry.type);
			window.location.href = url.toString();
		}
		return;
	}
	setupPreviewNavigator(index, currentEntryId);
}
var createElementForNode, setupPreviewNavigator;
var init_preview_navigator = __esmMin((() => {
	createElementForNode = (node) => {
		const li = document.createElement("li");
		if ("entries" in node && "title" in node) {
			const branchNode = node;
			li.className = "sb-navigator-branch";
			const details = document.createElement("details");
			if (branchNode.isActive) details.open = true;
			const summary = document.createElement("summary");
			summary.className = "sb-navigator-title";
			summary.textContent = branchNode.title;
			const ul = document.createElement("ul");
			ul.className = "sb-navigator-entries";
			ul.setAttribute("aria-label", branchNode.title);
			for (const child of Object.values(branchNode.entries)) ul.appendChild(createElementForNode(child));
			details.appendChild(summary);
			details.appendChild(ul);
			li.appendChild(details);
		} else {
			const leafNode = node;
			li.className = "sb-navigator-story-item";
			const a = document.createElement("a");
			a.href = leafNode.href;
			a.className = `sb-navigator-story-link${leafNode.isActive ? " active" : ""}`;
			if (leafNode.isActive) a.setAttribute("aria-current", "location");
			a.textContent = leafNode.name;
			li.appendChild(a);
		}
		return li;
	};
	setupPreviewNavigator = async (index, currentEntryId) => {
		const tree = {
			title: "",
			entries: {},
			isActive: true
		};
		for (const entry of Object.values(index.entries)) {
			const titleParts = entry.title.split("/");
			let currentNode = tree;
			for (const titlePart of titleParts) {
				if (!currentNode.entries) currentNode.entries = {};
				if (!currentNode.entries[titlePart]) currentNode.entries[titlePart] = {
					title: titlePart,
					isActive: currentEntryId === entry.id,
					entries: {}
				};
				else if (currentEntryId === entry.id) currentNode.entries[titlePart].isActive = true;
				currentNode = currentNode.entries[titlePart];
			}
			if (!currentNode.entries) currentNode.entries = {};
			currentNode.entries[entry.name] = {
				id: entry.id,
				name: entry.name,
				href: `?id=${entry.id}&viewMode=${entry.type}&navigator=true`,
				isActive: currentEntryId === entry.id
			};
		}
		const navList = document.createElement("ul");
		navList.className = "sb-navigator-list";
		for (const entry of Object.values(tree.entries)) navList.appendChild(createElementForNode(entry));
		const nav = document.createElement("nav");
		nav.id = "sb-navigator-container";
		nav.setAttribute("role", "navigation");
		nav.setAttribute("aria-label", "Story navigation");
		nav.appendChild(navList);
		document.body.insertBefore(nav, document.body.firstChild);
		const style = document.createElement("style");
		style.id = "sb-navigator-style";
		style.textContent = `
    body {
      display: grid !important;
      grid-template-columns: 300px 1fr;
      font-family: 'Nunito', sans-serif;
      height: 100vh;
      margin: 0;

      --text-color: rgb(46, 52, 56);
      --bg-color: rgb(246, 249, 252);

      @media (prefers-color-scheme: dark) {
        --text-color: rgb(201, 205, 207);
        --bg-color: rgb(34, 36, 37);
      }
    }
    #storybook-root, #storybook-docs {
      overflow-y: auto;
      max-height: 100vh;
      max-width: 100%;
    }
    #sb-navigator-container, #sb-navigator-container * {
      box-sizing: border-box;
    }
    #sb-navigator-container {
        height: 100vh;
        overflow-y: auto;
        border-right: 1px solid #eee;
        padding: 1rem;
        font-size: 14px;
        color: var(--text-color);
        background-color: var(--bg-color);
        align-self: start;
        z-index: 1000;
    }
    .sb-main-padded #sb-navigator-container {
      margin: -1rem 1rem -1rem -1rem;
    }
    .sb-navigator-list {
      list-style-type: none;
      padding: 0;
      margin: 0;
    }
    .sb-navigator-branch {
      list-style-type: none;
    }
    .sb-navigator-item {
      margin-bottom: 15px;
    }
    .sb-navigator-title {
      color: var(--text-color);
      text-decoration: none;
      padding-block: 5px;
      cursor: pointer;
    }
    .sb-navigator-entries {
      padding-left: 15px;
    }
    .sb-navigator-story-item {
      margin-bottom: 8px;
      margin-left: 8px;
    }
    .sb-navigator-story-link {
      color: var(--text-color);
    }
    .sb-navigator-story-link.active {
      font-weight: bold;
      color: hsl(212 100 46);
    }
  `;
		document.head.appendChild(style);
		nav.querySelector(".sb-navigator-story-link.active")?.closest("details")?.scrollIntoView({ block: "center" });
	};
}));
//#endregion
//#region src/preview/utils.ts
function getBrowserInfo() {
	if (!browserInfo) browserInfo = new import_browser_dtector_umd_min.default(globalThis.navigator?.userAgent).getBrowserInfo();
	return browserInfo;
}
function prepareForTelemetry(error) {
	error.browserInfo = getBrowserInfo();
	return error;
}
var import_browser_dtector_umd_min, browserInfo;
var init_utils = __esmMin((() => {
	import_browser_dtector_umd_min = /* @__PURE__ */ __toESM(require_browser_dtector_umd_min(), 1);
}));
//#endregion
//#region src/preview/runtime.ts
function setInert(inert) {
	if (inert) document.body?.setAttribute("inert", "true");
	else document.body?.removeAttribute("inert");
}
function errorListener(args) {
	const error = args.error || args;
	if (error.fromStorybook) globalThis.sendTelemetryError(error);
}
function unhandledRejectionListener({ reason }) {
	if (reason.fromStorybook) globalThis.sendTelemetryError(reason);
}
function setup() {
	globalPackages.forEach((key) => {
		globalThis[globalsNameReferenceMap[key]] = globalsNameValueMap[key];
	});
	globalThis.sendTelemetryError = (error) => {
		const channel = getChannel();
		if (!channel) return;
		channel.emit(TELEMETRY_ERROR, prepareForTelemetry(error));
	};
	const freeze = new URLSearchParams(globalThis.location?.search ?? "").get("freeze") === "finished";
	if (freeze) setInert(true);
	/**
	* Ensure we synchronise the preview runtime's inert state with the manager's. The inert attribute
	* used to be propagated into iframes, but this has changed, breaking focus trap implementations
	* that rely on inert on the document root. We synchronise inert to ensure end user components
	* don't programmatically focus when a focus trap is active in the manager UI. Otherwise, the UI
	* could reach a deadlock state and be unusable.
	*/
	document.addEventListener("DOMContentLoaded", () => {
		if (freeze) setInert(true);
		const channel = getChannel();
		if (!channel) return;
		channel.on(MANAGER_INERT_ATTRIBUTE_CHANGED, (isInert) => {
			setInert(freeze || isInert);
		});
	});
	globalThis.addEventListener("error", errorListener);
	globalThis.addEventListener("unhandledrejection", unhandledRejectionListener);
	maybeSetupPreviewNavigator();
}
var init_runtime = __esmMin((() => {
	init_channels();
	init_core_events();
	init_globals();
	init_runtime$1();
	init_preview_navigator();
	init_utils();
	setup();
}));
//#endregion
export { init_emitTransformCode as a, useMemo as c, ImplicitActionsDuringRendering as d, InvalidChannelPageError as f, emitTransformCode as i, addons as l, setup as n, init_hooks$1 as o, init_preview_errors as p, init_preview_api as r, useEffect as s, init_runtime as t, init_main as u };
