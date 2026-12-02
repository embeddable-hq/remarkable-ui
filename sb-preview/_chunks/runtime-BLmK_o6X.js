import { i as __require, n as __esmMin, t as __commonJSMin } from "./runtime-XrdeG17s.js";
import { i as l$1, n as init_signals_core_module, s as y$2, t as g$1 } from "./runtime-C62mQfpX.js";
//#region ../../node_modules/ts-dedent/esm/index.js
function dedent(templ) {
	var values = [];
	for (var _i = 1; _i < arguments.length; _i++) values[_i - 1] = arguments[_i];
	var strings = Array.from(typeof templ === "string" ? [templ] : templ);
	strings[strings.length - 1] = strings[strings.length - 1].replace(/\r?\n([\t ]*)$/, "");
	var indentLengths = strings.reduce(function(arr, str) {
		var matches = str.match(/\n([\t ]+|(?!\s).)/g);
		if (matches) return arr.concat(matches.map(function(match) {
			var _a, _b;
			return (_b = (_a = match.match(/[\t ]/g)) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0;
		}));
		return arr;
	}, []);
	if (indentLengths.length) {
		var pattern_1 = new RegExp("\n[	 ]{" + Math.min.apply(Math, indentLengths) + "}", "g");
		strings = strings.map(function(str) {
			return str.replace(pattern_1, "\n");
		});
	}
	strings[0] = strings[0].replace(/^\r?\n/, "");
	var string = strings[0];
	values.forEach(function(value, i) {
		var endentations = string.match(/(?:^|\n)( *)$/);
		var endentation = endentations ? endentations[1] : "";
		var indentedValue = value;
		if (typeof value === "string" && value.includes("\n")) indentedValue = String(value).split("\n").map(function(str, i) {
			return i === 0 ? str : "" + endentation + str;
		}).join("\n");
		string += indentedValue + strings[i + 1];
	});
	return string;
}
var init_esm = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/telejson/dist/chunk-EAFQLD22.mjs
function extractEventHiddenProperties(event) {
	const rebuildEvent = eventProperties.filter((value) => event[value] !== void 0).reduce((acc, value) => {
		acc[value] = event[value];
		return acc;
	}, {});
	if (event instanceof CustomEvent) for (const value of customEventSpecificProperties.filter((value2) => event[value2] !== void 0)) rebuildEvent[value] = event[value];
	return rebuildEvent;
}
var __create, __defProp, __getOwnPropDesc, __getOwnPropNames, __getProtoOf, __hasOwnProp, __commonJS, __copyProps, __toESM, eventProperties, customEventSpecificProperties;
var init_chunk_EAFQLD22 = __esmMin((() => {
	__create = Object.create;
	__defProp = Object.defineProperty;
	__getOwnPropDesc = Object.getOwnPropertyDescriptor;
	__getOwnPropNames = Object.getOwnPropertyNames;
	__getProtoOf = Object.getPrototypeOf;
	__hasOwnProp = Object.prototype.hasOwnProperty;
	__commonJS = (cb, mod) => function __require() {
		return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
	};
	__copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
				get: () => from[key],
				enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
			});
		}
		return to;
	};
	__toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	eventProperties = [
		"bubbles",
		"cancelBubble",
		"cancelable",
		"composed",
		"currentTarget",
		"defaultPrevented",
		"eventPhase",
		"isTrusted",
		"returnValue",
		"srcElement",
		"target",
		"timeStamp",
		"type"
	];
	customEventSpecificProperties = ["detail"];
}));
//#endregion
//#region ../../node_modules/telejson/dist/index.mjs
function isObject(val) {
	return val != null && typeof val === "object" && Array.isArray(val) === false;
}
function getRawTag(value) {
	var isOwn = hasOwnProperty.call(value, symToStringTag), tag = value[symToStringTag];
	try {
		value[symToStringTag] = void 0;
		var unmasked = true;
	} catch (e) {}
	var result = nativeObjectToString.call(value);
	if (unmasked) if (isOwn) value[symToStringTag] = tag;
	else delete value[symToStringTag];
	return result;
}
function objectToString(value) {
	return nativeObjectToString2.call(value);
}
function baseGetTag(value) {
	if (value == null) return value === void 0 ? undefinedTag : nullTag;
	return symToStringTag2 && symToStringTag2 in Object(value) ? getRawTag_default(value) : objectToString_default(value);
}
function isObjectLike(value) {
	return value != null && typeof value == "object";
}
function isSymbol(value) {
	return typeof value == "symbol" || isObjectLike_default(value) && baseGetTag_default(value) == symbolTag$1;
}
function arrayMap(array, iteratee) {
	var index = -1, length = array == null ? 0 : array.length, result = Array(length);
	while (++index < length) result[index] = iteratee(array[index], index, array);
	return result;
}
function baseToString(value) {
	if (typeof value == "string") return value;
	if (isArray_default(value)) return arrayMap_default(value, baseToString) + "";
	if (isSymbol_default(value)) return symbolToString ? symbolToString.call(value) : "";
	var result = value + "";
	return result == "0" && 1 / value == -INFINITY ? "-0" : result;
}
function isObject2(value) {
	var type = typeof value;
	return value != null && (type == "object" || type == "function");
}
function isFunction(value) {
	if (!isObject_default(value)) return false;
	var tag = baseGetTag_default(value);
	return tag == funcTag || tag == genTag || tag == asyncTag || tag == proxyTag;
}
function isMasked(func) {
	return !!maskSrcKey && maskSrcKey in func;
}
function toSource(func) {
	if (func != null) {
		try {
			return funcToString.call(func);
		} catch (e) {}
		try {
			return func + "";
		} catch (e) {}
	}
	return "";
}
function baseIsNative(value) {
	if (!isObject_default(value) || isMasked_default(value)) return false;
	return (isFunction_default(value) ? reIsNative : reIsHostCtor).test(toSource_default(value));
}
function getValue(object, key) {
	return object == null ? void 0 : object[key];
}
function getNative(object, key) {
	var value = getValue_default(object, key);
	return baseIsNative_default(value) ? value : void 0;
}
function eq$1(value, other) {
	return value === other || value !== value && other !== other;
}
function isKey(value, object) {
	if (isArray_default(value)) return false;
	var type = typeof value;
	if (type == "number" || type == "symbol" || type == "boolean" || value == null || isSymbol_default(value)) return true;
	return reIsPlainProp.test(value) || !reIsDeepProp.test(value) || object != null && value in Object(object);
}
function hashClear() {
	this.__data__ = nativeCreate_default ? nativeCreate_default(null) : {};
	this.size = 0;
}
function hashDelete(key) {
	var result = this.has(key) && delete this.__data__[key];
	this.size -= result ? 1 : 0;
	return result;
}
function hashGet(key) {
	var data = this.__data__;
	if (nativeCreate_default) {
		var result = data[key];
		return result === HASH_UNDEFINED ? void 0 : result;
	}
	return hasOwnProperty3.call(data, key) ? data[key] : void 0;
}
function hashHas(key) {
	var data = this.__data__;
	return nativeCreate_default ? data[key] !== void 0 : hasOwnProperty4.call(data, key);
}
function hashSet(key, value) {
	var data = this.__data__;
	this.size += this.has(key) ? 0 : 1;
	data[key] = nativeCreate_default && value === void 0 ? HASH_UNDEFINED2 : value;
	return this;
}
function Hash(entries) {
	var index = -1, length = entries == null ? 0 : entries.length;
	this.clear();
	while (++index < length) {
		var entry = entries[index];
		this.set(entry[0], entry[1]);
	}
}
function listCacheClear() {
	this.__data__ = [];
	this.size = 0;
}
function assocIndexOf(array, key) {
	var length = array.length;
	while (length--) if (eq_default(array[length][0], key)) return length;
	return -1;
}
function listCacheDelete(key) {
	var data = this.__data__, index = assocIndexOf_default(data, key);
	if (index < 0) return false;
	if (index == data.length - 1) data.pop();
	else splice.call(data, index, 1);
	--this.size;
	return true;
}
function listCacheGet(key) {
	var data = this.__data__, index = assocIndexOf_default(data, key);
	return index < 0 ? void 0 : data[index][1];
}
function listCacheHas(key) {
	return assocIndexOf_default(this.__data__, key) > -1;
}
function listCacheSet(key, value) {
	var data = this.__data__, index = assocIndexOf_default(data, key);
	if (index < 0) {
		++this.size;
		data.push([key, value]);
	} else data[index][1] = value;
	return this;
}
function ListCache(entries) {
	var index = -1, length = entries == null ? 0 : entries.length;
	this.clear();
	while (++index < length) {
		var entry = entries[index];
		this.set(entry[0], entry[1]);
	}
}
function mapCacheClear() {
	this.size = 0;
	this.__data__ = {
		"hash": new Hash_default(),
		"map": new (Map_default || ListCache_default)(),
		"string": new Hash_default()
	};
}
function isKeyable(value) {
	var type = typeof value;
	return type == "string" || type == "number" || type == "symbol" || type == "boolean" ? value !== "__proto__" : value === null;
}
function getMapData(map, key) {
	var data = map.__data__;
	return isKeyable_default(key) ? data[typeof key == "string" ? "string" : "hash"] : data.map;
}
function mapCacheDelete(key) {
	var result = getMapData_default(this, key)["delete"](key);
	this.size -= result ? 1 : 0;
	return result;
}
function mapCacheGet(key) {
	return getMapData_default(this, key).get(key);
}
function mapCacheHas(key) {
	return getMapData_default(this, key).has(key);
}
function mapCacheSet(key, value) {
	var data = getMapData_default(this, key), size = data.size;
	data.set(key, value);
	this.size += data.size == size ? 0 : 1;
	return this;
}
function MapCache(entries) {
	var index = -1, length = entries == null ? 0 : entries.length;
	this.clear();
	while (++index < length) {
		var entry = entries[index];
		this.set(entry[0], entry[1]);
	}
}
function memoize(func, resolver) {
	if (typeof func != "function" || resolver != null && typeof resolver != "function") throw new TypeError(FUNC_ERROR_TEXT);
	var memoized = function() {
		var args = arguments, key = resolver ? resolver.apply(this, args) : args[0], cache = memoized.cache;
		if (cache.has(key)) return cache.get(key);
		var result = func.apply(this, args);
		memoized.cache = cache.set(key, result) || cache;
		return result;
	};
	memoized.cache = new (memoize.Cache || MapCache_default)();
	return memoized;
}
function memoizeCapped(func) {
	var result = memoize_default(func, function(key) {
		if (cache.size === MAX_MEMOIZE_SIZE) cache.clear();
		return key;
	});
	var cache = result.cache;
	return result;
}
function toString(value) {
	return value == null ? "" : baseToString_default(value);
}
function castPath(value, object) {
	if (isArray_default(value)) return value;
	return isKey_default(value, object) ? [value] : stringToPath_default(toString_default(value));
}
function toKey(value) {
	if (typeof value == "string" || isSymbol_default(value)) return value;
	var result = value + "";
	return result == "0" && 1 / value == -INFINITY2 ? "-0" : result;
}
function baseGet(object, path) {
	path = castPath_default(path, object);
	var index = 0, length = path.length;
	while (object != null && index < length) object = object[toKey_default(path[index++])];
	return index && index == length ? object : void 0;
}
function get(object, path, defaultValue) {
	var result = object == null ? void 0 : baseGet_default(object, path);
	return result === void 0 ? defaultValue : result;
}
function convertUnconventionalData(data) {
	if (!isObject3(data)) return data;
	let result = data;
	let wasMutated = false;
	if (typeof Event !== "undefined" && data instanceof Event) {
		result = extractEventHiddenProperties(result);
		wasMutated = true;
	}
	result = Object.keys(result).reduce((acc, key) => {
		try {
			if (result[key]) result[key].toJSON;
			acc[key] = result[key];
		} catch (_err) {
			wasMutated = true;
		}
		return acc;
	}, {});
	return wasMutated ? result : data;
}
var require_es_object_atoms, require_es_errors, require_eval, require_range, require_ref, require_syntax, require_type, require_uri, require_abs, require_floor, require_max, require_min, require_pow, require_round, require_isNaN, require_sign, require_gOPD, require_gopd, require_es_define_property, require_shams, require_has_symbols, require_Reflect_getPrototypeOf, require_Object_getPrototypeOf, require_implementation, require_function_bind, require_functionCall, require_functionApply, require_reflectApply, require_actualApply, require_call_bind_apply_helpers, require_get, require_get_proto, require_hasown, require_get_intrinsic, require_call_bound, require_shams2, require_is_regex, require_is_function, require_safe_regex_test, require_is_symbol, import_is_regex, import_is_function, import_is_symbol, freeGlobal_default, freeSelf, root_default, Symbol_default, objectProto, hasOwnProperty, nativeObjectToString, symToStringTag, getRawTag_default, nativeObjectToString2, objectToString_default, nullTag, undefinedTag, symToStringTag2, baseGetTag_default, isObjectLike_default, symbolTag$1, isSymbol_default, arrayMap_default, isArray_default, INFINITY, symbolProto, symbolToString, baseToString_default, isObject_default, asyncTag, funcTag, genTag, proxyTag, isFunction_default, coreJsData_default, maskSrcKey, isMasked_default, funcToString, toSource_default, reRegExpChar, reIsHostCtor, funcProto2, objectProto3, funcToString2, hasOwnProperty2, reIsNative, baseIsNative_default, getValue_default, getNative_default, eq_default, reIsDeepProp, reIsPlainProp, isKey_default, nativeCreate_default, hashClear_default, hashDelete_default, HASH_UNDEFINED, hasOwnProperty3, hashGet_default, hasOwnProperty4, hashHas_default, HASH_UNDEFINED2, hashSet_default, Hash_default, listCacheClear_default, assocIndexOf_default, splice, listCacheDelete_default, listCacheGet_default, listCacheHas_default, listCacheSet_default, ListCache_default, Map_default, mapCacheClear_default, isKeyable_default, getMapData_default, mapCacheDelete_default, mapCacheGet_default, mapCacheHas_default, mapCacheSet_default, MapCache_default, FUNC_ERROR_TEXT, memoize_default, MAX_MEMOIZE_SIZE, memoizeCapped_default, rePropName, reEscapeChar, stringToPath_default, toString_default, castPath_default, INFINITY2, toKey_default, baseGet_default, get_default, isObject3, dateFormat, isJSON, replacer, reviver, defaultOptions$1, stringify$2, mutator, parse$1;
var init_dist$3 = __esmMin((() => {
	init_chunk_EAFQLD22();
	require_es_object_atoms = __commonJS({ "node_modules/.pnpm/es-object-atoms@1.1.1/node_modules/es-object-atoms/index.js"(exports, module) {
		"use strict";
		module.exports = Object;
	} });
	require_es_errors = __commonJS({ "node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/index.js"(exports, module) {
		"use strict";
		module.exports = Error;
	} });
	require_eval = __commonJS({ "node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/eval.js"(exports, module) {
		"use strict";
		module.exports = EvalError;
	} });
	require_range = __commonJS({ "node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/range.js"(exports, module) {
		"use strict";
		module.exports = RangeError;
	} });
	require_ref = __commonJS({ "node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/ref.js"(exports, module) {
		"use strict";
		module.exports = ReferenceError;
	} });
	require_syntax = __commonJS({ "node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/syntax.js"(exports, module) {
		"use strict";
		module.exports = SyntaxError;
	} });
	require_type = __commonJS({ "node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/type.js"(exports, module) {
		"use strict";
		module.exports = TypeError;
	} });
	require_uri = __commonJS({ "node_modules/.pnpm/es-errors@1.3.0/node_modules/es-errors/uri.js"(exports, module) {
		"use strict";
		module.exports = URIError;
	} });
	require_abs = __commonJS({ "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/abs.js"(exports, module) {
		"use strict";
		module.exports = Math.abs;
	} });
	require_floor = __commonJS({ "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/floor.js"(exports, module) {
		"use strict";
		module.exports = Math.floor;
	} });
	require_max = __commonJS({ "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/max.js"(exports, module) {
		"use strict";
		module.exports = Math.max;
	} });
	require_min = __commonJS({ "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/min.js"(exports, module) {
		"use strict";
		module.exports = Math.min;
	} });
	require_pow = __commonJS({ "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/pow.js"(exports, module) {
		"use strict";
		module.exports = Math.pow;
	} });
	require_round = __commonJS({ "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/round.js"(exports, module) {
		"use strict";
		module.exports = Math.round;
	} });
	require_isNaN = __commonJS({ "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/isNaN.js"(exports, module) {
		"use strict";
		module.exports = Number.isNaN || function isNaN2(a) {
			return a !== a;
		};
	} });
	require_sign = __commonJS({ "node_modules/.pnpm/math-intrinsics@1.1.0/node_modules/math-intrinsics/sign.js"(exports, module) {
		"use strict";
		var $isNaN = require_isNaN();
		module.exports = function sign(number) {
			if ($isNaN(number) || number === 0) return number;
			return number < 0 ? -1 : 1;
		};
	} });
	require_gOPD = __commonJS({ "node_modules/.pnpm/gopd@1.2.0/node_modules/gopd/gOPD.js"(exports, module) {
		"use strict";
		module.exports = Object.getOwnPropertyDescriptor;
	} });
	require_gopd = __commonJS({ "node_modules/.pnpm/gopd@1.2.0/node_modules/gopd/index.js"(exports, module) {
		"use strict";
		var $gOPD = require_gOPD();
		if ($gOPD) try {
			$gOPD([], "length");
		} catch (e) {
			$gOPD = null;
		}
		module.exports = $gOPD;
	} });
	require_es_define_property = __commonJS({ "node_modules/.pnpm/es-define-property@1.0.1/node_modules/es-define-property/index.js"(exports, module) {
		"use strict";
		var $defineProperty = Object.defineProperty || false;
		if ($defineProperty) try {
			$defineProperty({}, "a", { value: 1 });
		} catch (e) {
			$defineProperty = false;
		}
		module.exports = $defineProperty;
	} });
	require_shams = __commonJS({ "node_modules/.pnpm/has-symbols@1.1.0/node_modules/has-symbols/shams.js"(exports, module) {
		"use strict";
		module.exports = function hasSymbols() {
			if (typeof Symbol !== "function" || typeof Object.getOwnPropertySymbols !== "function") return false;
			if (typeof Symbol.iterator === "symbol") return true;
			var obj = {};
			var sym = Symbol("test");
			var symObj = Object(sym);
			if (typeof sym === "string") return false;
			if (Object.prototype.toString.call(sym) !== "[object Symbol]") return false;
			if (Object.prototype.toString.call(symObj) !== "[object Symbol]") return false;
			var symVal = 42;
			obj[sym] = symVal;
			for (var _ in obj) return false;
			if (typeof Object.keys === "function" && Object.keys(obj).length !== 0) return false;
			if (typeof Object.getOwnPropertyNames === "function" && Object.getOwnPropertyNames(obj).length !== 0) return false;
			var syms = Object.getOwnPropertySymbols(obj);
			if (syms.length !== 1 || syms[0] !== sym) return false;
			if (!Object.prototype.propertyIsEnumerable.call(obj, sym)) return false;
			if (typeof Object.getOwnPropertyDescriptor === "function") {
				var descriptor = Object.getOwnPropertyDescriptor(obj, sym);
				if (descriptor.value !== symVal || descriptor.enumerable !== true) return false;
			}
			return true;
		};
	} });
	require_has_symbols = __commonJS({ "node_modules/.pnpm/has-symbols@1.1.0/node_modules/has-symbols/index.js"(exports, module) {
		"use strict";
		var origSymbol = typeof Symbol !== "undefined" && Symbol;
		var hasSymbolSham = require_shams();
		module.exports = function hasNativeSymbols() {
			if (typeof origSymbol !== "function") return false;
			if (typeof Symbol !== "function") return false;
			if (typeof origSymbol("foo") !== "symbol") return false;
			if (typeof Symbol("bar") !== "symbol") return false;
			return hasSymbolSham();
		};
	} });
	require_Reflect_getPrototypeOf = __commonJS({ "node_modules/.pnpm/get-proto@1.0.1/node_modules/get-proto/Reflect.getPrototypeOf.js"(exports, module) {
		"use strict";
		module.exports = typeof Reflect !== "undefined" && Reflect.getPrototypeOf || null;
	} });
	require_Object_getPrototypeOf = __commonJS({ "node_modules/.pnpm/get-proto@1.0.1/node_modules/get-proto/Object.getPrototypeOf.js"(exports, module) {
		"use strict";
		module.exports = require_es_object_atoms().getPrototypeOf || null;
	} });
	require_implementation = __commonJS({ "node_modules/.pnpm/function-bind@1.1.2/node_modules/function-bind/implementation.js"(exports, module) {
		"use strict";
		var ERROR_MESSAGE = "Function.prototype.bind called on incompatible ";
		var toStr = Object.prototype.toString;
		var max = Math.max;
		var funcType = "[object Function]";
		var concatty = function concatty2(a, b) {
			var arr = [];
			for (var i = 0; i < a.length; i += 1) arr[i] = a[i];
			for (var j = 0; j < b.length; j += 1) arr[j + a.length] = b[j];
			return arr;
		};
		var slicy = function slicy2(arrLike, offset) {
			var arr = [];
			for (var i = offset || 0, j = 0; i < arrLike.length; i += 1, j += 1) arr[j] = arrLike[i];
			return arr;
		};
		var joiny = function(arr, joiner) {
			var str = "";
			for (var i = 0; i < arr.length; i += 1) {
				str += arr[i];
				if (i + 1 < arr.length) str += joiner;
			}
			return str;
		};
		module.exports = function bind(that) {
			var target = this;
			if (typeof target !== "function" || toStr.apply(target) !== funcType) throw new TypeError(ERROR_MESSAGE + target);
			var args = slicy(arguments, 1);
			var bound;
			var binder = function() {
				if (this instanceof bound) {
					var result = target.apply(this, concatty(args, arguments));
					if (Object(result) === result) return result;
					return this;
				}
				return target.apply(that, concatty(args, arguments));
			};
			var boundLength = max(0, target.length - args.length);
			var boundArgs = [];
			for (var i = 0; i < boundLength; i++) boundArgs[i] = "$" + i;
			bound = Function("binder", "return function (" + joiny(boundArgs, ",") + "){ return binder.apply(this,arguments); }")(binder);
			if (target.prototype) {
				var Empty = function Empty2() {};
				Empty.prototype = target.prototype;
				bound.prototype = new Empty();
				Empty.prototype = null;
			}
			return bound;
		};
	} });
	require_function_bind = __commonJS({ "node_modules/.pnpm/function-bind@1.1.2/node_modules/function-bind/index.js"(exports, module) {
		"use strict";
		var implementation = require_implementation();
		module.exports = Function.prototype.bind || implementation;
	} });
	require_functionCall = __commonJS({ "node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/functionCall.js"(exports, module) {
		"use strict";
		module.exports = Function.prototype.call;
	} });
	require_functionApply = __commonJS({ "node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/functionApply.js"(exports, module) {
		"use strict";
		module.exports = Function.prototype.apply;
	} });
	require_reflectApply = __commonJS({ "node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/reflectApply.js"(exports, module) {
		"use strict";
		module.exports = typeof Reflect !== "undefined" && Reflect && Reflect.apply;
	} });
	require_actualApply = __commonJS({ "node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/actualApply.js"(exports, module) {
		"use strict";
		var bind = require_function_bind();
		var $apply = require_functionApply();
		var $call = require_functionCall();
		module.exports = require_reflectApply() || bind.call($call, $apply);
	} });
	require_call_bind_apply_helpers = __commonJS({ "node_modules/.pnpm/call-bind-apply-helpers@1.0.2/node_modules/call-bind-apply-helpers/index.js"(exports, module) {
		"use strict";
		var bind = require_function_bind();
		var $TypeError = require_type();
		var $call = require_functionCall();
		var $actualApply = require_actualApply();
		module.exports = function callBindBasic(args) {
			if (args.length < 1 || typeof args[0] !== "function") throw new $TypeError("a function is required");
			return $actualApply(bind, $call, args);
		};
	} });
	require_get = __commonJS({ "node_modules/.pnpm/dunder-proto@1.0.1/node_modules/dunder-proto/get.js"(exports, module) {
		"use strict";
		var callBind = require_call_bind_apply_helpers();
		var gOPD = require_gopd();
		var hasProtoAccessor;
		try {
			hasProtoAccessor = [].__proto__ === Array.prototype;
		} catch (e) {
			if (!e || typeof e !== "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") throw e;
		}
		var desc = !!hasProtoAccessor && gOPD && gOPD(
			Object.prototype,
			/** @type {keyof typeof Object.prototype} */
			"__proto__"
		);
		var $Object = Object;
		var $getPrototypeOf = $Object.getPrototypeOf;
		module.exports = desc && typeof desc.get === "function" ? callBind([desc.get]) : typeof $getPrototypeOf === "function" ? (
		/** @type {import('./get')} */
function getDunder(value) {
			return $getPrototypeOf(value == null ? value : $Object(value));
		}) : false;
	} });
	require_get_proto = __commonJS({ "node_modules/.pnpm/get-proto@1.0.1/node_modules/get-proto/index.js"(exports, module) {
		"use strict";
		var reflectGetProto = require_Reflect_getPrototypeOf();
		var originalGetProto = require_Object_getPrototypeOf();
		var getDunderProto = require_get();
		module.exports = reflectGetProto ? function getProto(O) {
			return reflectGetProto(O);
		} : originalGetProto ? function getProto(O) {
			if (!O || typeof O !== "object" && typeof O !== "function") throw new TypeError("getProto: not an object");
			return originalGetProto(O);
		} : getDunderProto ? function getProto(O) {
			return getDunderProto(O);
		} : null;
	} });
	require_hasown = __commonJS({ "node_modules/.pnpm/hasown@2.0.2/node_modules/hasown/index.js"(exports, module) {
		"use strict";
		var call = Function.prototype.call;
		var $hasOwn = Object.prototype.hasOwnProperty;
		module.exports = require_function_bind().call(call, $hasOwn);
	} });
	require_get_intrinsic = __commonJS({ "node_modules/.pnpm/get-intrinsic@1.3.0/node_modules/get-intrinsic/index.js"(exports, module) {
		"use strict";
		var undefined2;
		var $Object = require_es_object_atoms();
		var $Error = require_es_errors();
		var $EvalError = require_eval();
		var $RangeError = require_range();
		var $ReferenceError = require_ref();
		var $SyntaxError = require_syntax();
		var $TypeError = require_type();
		var $URIError = require_uri();
		var abs = require_abs();
		var floor = require_floor();
		var max = require_max();
		var min = require_min();
		var pow = require_pow();
		var round = require_round();
		var sign = require_sign();
		var $Function = Function;
		var getEvalledConstructor = function(expressionSyntax) {
			try {
				return $Function("\"use strict\"; return (" + expressionSyntax + ").constructor;")();
			} catch (e) {}
		};
		var $gOPD = require_gopd();
		var $defineProperty = require_es_define_property();
		var throwTypeError = function() {
			throw new $TypeError();
		};
		var ThrowTypeError = $gOPD ? function() {
			try {
				arguments.callee;
				return throwTypeError;
			} catch (calleeThrows) {
				try {
					return $gOPD(arguments, "callee").get;
				} catch (gOPDthrows) {
					return throwTypeError;
				}
			}
		}() : throwTypeError;
		var hasSymbols = require_has_symbols()();
		var getProto = require_get_proto();
		var $ObjectGPO = require_Object_getPrototypeOf();
		var $ReflectGPO = require_Reflect_getPrototypeOf();
		var $apply = require_functionApply();
		var $call = require_functionCall();
		var needsEval = {};
		var TypedArray = typeof Uint8Array === "undefined" || !getProto ? undefined2 : getProto(Uint8Array);
		var INTRINSICS = {
			__proto__: null,
			"%AggregateError%": typeof AggregateError === "undefined" ? undefined2 : AggregateError,
			"%Array%": Array,
			"%ArrayBuffer%": typeof ArrayBuffer === "undefined" ? undefined2 : ArrayBuffer,
			"%ArrayIteratorPrototype%": hasSymbols && getProto ? getProto([][Symbol.iterator]()) : undefined2,
			"%AsyncFromSyncIteratorPrototype%": undefined2,
			"%AsyncFunction%": needsEval,
			"%AsyncGenerator%": needsEval,
			"%AsyncGeneratorFunction%": needsEval,
			"%AsyncIteratorPrototype%": needsEval,
			"%Atomics%": typeof Atomics === "undefined" ? undefined2 : Atomics,
			"%BigInt%": typeof BigInt === "undefined" ? undefined2 : BigInt,
			"%BigInt64Array%": typeof BigInt64Array === "undefined" ? undefined2 : BigInt64Array,
			"%BigUint64Array%": typeof BigUint64Array === "undefined" ? undefined2 : BigUint64Array,
			"%Boolean%": Boolean,
			"%DataView%": typeof DataView === "undefined" ? undefined2 : DataView,
			"%Date%": Date,
			"%decodeURI%": decodeURI,
			"%decodeURIComponent%": decodeURIComponent,
			"%encodeURI%": encodeURI,
			"%encodeURIComponent%": encodeURIComponent,
			"%Error%": $Error,
			"%eval%": eval,
			"%EvalError%": $EvalError,
			"%Float16Array%": typeof Float16Array === "undefined" ? undefined2 : Float16Array,
			"%Float32Array%": typeof Float32Array === "undefined" ? undefined2 : Float32Array,
			"%Float64Array%": typeof Float64Array === "undefined" ? undefined2 : Float64Array,
			"%FinalizationRegistry%": typeof FinalizationRegistry === "undefined" ? undefined2 : FinalizationRegistry,
			"%Function%": $Function,
			"%GeneratorFunction%": needsEval,
			"%Int8Array%": typeof Int8Array === "undefined" ? undefined2 : Int8Array,
			"%Int16Array%": typeof Int16Array === "undefined" ? undefined2 : Int16Array,
			"%Int32Array%": typeof Int32Array === "undefined" ? undefined2 : Int32Array,
			"%isFinite%": isFinite,
			"%isNaN%": isNaN,
			"%IteratorPrototype%": hasSymbols && getProto ? getProto(getProto([][Symbol.iterator]())) : undefined2,
			"%JSON%": typeof JSON === "object" ? JSON : undefined2,
			"%Map%": typeof Map === "undefined" ? undefined2 : Map,
			"%MapIteratorPrototype%": typeof Map === "undefined" || !hasSymbols || !getProto ? undefined2 : getProto((/* @__PURE__ */ new Map())[Symbol.iterator]()),
			"%Math%": Math,
			"%Number%": Number,
			"%Object%": $Object,
			"%Object.getOwnPropertyDescriptor%": $gOPD,
			"%parseFloat%": parseFloat,
			"%parseInt%": parseInt,
			"%Promise%": typeof Promise === "undefined" ? undefined2 : Promise,
			"%Proxy%": typeof Proxy === "undefined" ? undefined2 : Proxy,
			"%RangeError%": $RangeError,
			"%ReferenceError%": $ReferenceError,
			"%Reflect%": typeof Reflect === "undefined" ? undefined2 : Reflect,
			"%RegExp%": RegExp,
			"%Set%": typeof Set === "undefined" ? undefined2 : Set,
			"%SetIteratorPrototype%": typeof Set === "undefined" || !hasSymbols || !getProto ? undefined2 : getProto((/* @__PURE__ */ new Set())[Symbol.iterator]()),
			"%SharedArrayBuffer%": typeof SharedArrayBuffer === "undefined" ? undefined2 : SharedArrayBuffer,
			"%String%": String,
			"%StringIteratorPrototype%": hasSymbols && getProto ? getProto(""[Symbol.iterator]()) : undefined2,
			"%Symbol%": hasSymbols ? Symbol : undefined2,
			"%SyntaxError%": $SyntaxError,
			"%ThrowTypeError%": ThrowTypeError,
			"%TypedArray%": TypedArray,
			"%TypeError%": $TypeError,
			"%Uint8Array%": typeof Uint8Array === "undefined" ? undefined2 : Uint8Array,
			"%Uint8ClampedArray%": typeof Uint8ClampedArray === "undefined" ? undefined2 : Uint8ClampedArray,
			"%Uint16Array%": typeof Uint16Array === "undefined" ? undefined2 : Uint16Array,
			"%Uint32Array%": typeof Uint32Array === "undefined" ? undefined2 : Uint32Array,
			"%URIError%": $URIError,
			"%WeakMap%": typeof WeakMap === "undefined" ? undefined2 : WeakMap,
			"%WeakRef%": typeof WeakRef === "undefined" ? undefined2 : WeakRef,
			"%WeakSet%": typeof WeakSet === "undefined" ? undefined2 : WeakSet,
			"%Function.prototype.call%": $call,
			"%Function.prototype.apply%": $apply,
			"%Object.defineProperty%": $defineProperty,
			"%Object.getPrototypeOf%": $ObjectGPO,
			"%Math.abs%": abs,
			"%Math.floor%": floor,
			"%Math.max%": max,
			"%Math.min%": min,
			"%Math.pow%": pow,
			"%Math.round%": round,
			"%Math.sign%": sign,
			"%Reflect.getPrototypeOf%": $ReflectGPO
		};
		if (getProto) try {
			null.error;
		} catch (e) {
			errorProto = getProto(getProto(e));
			INTRINSICS["%Error.prototype%"] = errorProto;
		}
		var errorProto;
		var doEval = function doEval2(name) {
			var value;
			if (name === "%AsyncFunction%") value = getEvalledConstructor("async function () {}");
			else if (name === "%GeneratorFunction%") value = getEvalledConstructor("function* () {}");
			else if (name === "%AsyncGeneratorFunction%") value = getEvalledConstructor("async function* () {}");
			else if (name === "%AsyncGenerator%") {
				var fn = doEval2("%AsyncGeneratorFunction%");
				if (fn) value = fn.prototype;
			} else if (name === "%AsyncIteratorPrototype%") {
				var gen = doEval2("%AsyncGenerator%");
				if (gen && getProto) value = getProto(gen.prototype);
			}
			INTRINSICS[name] = value;
			return value;
		};
		var LEGACY_ALIASES = {
			__proto__: null,
			"%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
			"%ArrayPrototype%": ["Array", "prototype"],
			"%ArrayProto_entries%": [
				"Array",
				"prototype",
				"entries"
			],
			"%ArrayProto_forEach%": [
				"Array",
				"prototype",
				"forEach"
			],
			"%ArrayProto_keys%": [
				"Array",
				"prototype",
				"keys"
			],
			"%ArrayProto_values%": [
				"Array",
				"prototype",
				"values"
			],
			"%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
			"%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
			"%AsyncGeneratorPrototype%": [
				"AsyncGeneratorFunction",
				"prototype",
				"prototype"
			],
			"%BooleanPrototype%": ["Boolean", "prototype"],
			"%DataViewPrototype%": ["DataView", "prototype"],
			"%DatePrototype%": ["Date", "prototype"],
			"%ErrorPrototype%": ["Error", "prototype"],
			"%EvalErrorPrototype%": ["EvalError", "prototype"],
			"%Float32ArrayPrototype%": ["Float32Array", "prototype"],
			"%Float64ArrayPrototype%": ["Float64Array", "prototype"],
			"%FunctionPrototype%": ["Function", "prototype"],
			"%Generator%": ["GeneratorFunction", "prototype"],
			"%GeneratorPrototype%": [
				"GeneratorFunction",
				"prototype",
				"prototype"
			],
			"%Int8ArrayPrototype%": ["Int8Array", "prototype"],
			"%Int16ArrayPrototype%": ["Int16Array", "prototype"],
			"%Int32ArrayPrototype%": ["Int32Array", "prototype"],
			"%JSONParse%": ["JSON", "parse"],
			"%JSONStringify%": ["JSON", "stringify"],
			"%MapPrototype%": ["Map", "prototype"],
			"%NumberPrototype%": ["Number", "prototype"],
			"%ObjectPrototype%": ["Object", "prototype"],
			"%ObjProto_toString%": [
				"Object",
				"prototype",
				"toString"
			],
			"%ObjProto_valueOf%": [
				"Object",
				"prototype",
				"valueOf"
			],
			"%PromisePrototype%": ["Promise", "prototype"],
			"%PromiseProto_then%": [
				"Promise",
				"prototype",
				"then"
			],
			"%Promise_all%": ["Promise", "all"],
			"%Promise_reject%": ["Promise", "reject"],
			"%Promise_resolve%": ["Promise", "resolve"],
			"%RangeErrorPrototype%": ["RangeError", "prototype"],
			"%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
			"%RegExpPrototype%": ["RegExp", "prototype"],
			"%SetPrototype%": ["Set", "prototype"],
			"%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
			"%StringPrototype%": ["String", "prototype"],
			"%SymbolPrototype%": ["Symbol", "prototype"],
			"%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
			"%TypedArrayPrototype%": ["TypedArray", "prototype"],
			"%TypeErrorPrototype%": ["TypeError", "prototype"],
			"%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
			"%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
			"%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
			"%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
			"%URIErrorPrototype%": ["URIError", "prototype"],
			"%WeakMapPrototype%": ["WeakMap", "prototype"],
			"%WeakSetPrototype%": ["WeakSet", "prototype"]
		};
		var bind = require_function_bind();
		var hasOwn = require_hasown();
		var $concat = bind.call($call, Array.prototype.concat);
		var $spliceApply = bind.call($apply, Array.prototype.splice);
		var $replace = bind.call($call, String.prototype.replace);
		var $strSlice = bind.call($call, String.prototype.slice);
		var $exec = bind.call($call, RegExp.prototype.exec);
		var rePropName2 = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g;
		var reEscapeChar2 = /\\(\\)?/g;
		var stringToPath2 = function stringToPath3(string) {
			var first = $strSlice(string, 0, 1);
			var last = $strSlice(string, -1);
			if (first === "%" && last !== "%") throw new $SyntaxError("invalid intrinsic syntax, expected closing `%`");
			else if (last === "%" && first !== "%") throw new $SyntaxError("invalid intrinsic syntax, expected opening `%`");
			var result = [];
			$replace(string, rePropName2, function(match, number, quote, subString) {
				result[result.length] = quote ? $replace(subString, reEscapeChar2, "$1") : number || match;
			});
			return result;
		};
		var getBaseIntrinsic = function getBaseIntrinsic2(name, allowMissing) {
			var intrinsicName = name;
			var alias;
			if (hasOwn(LEGACY_ALIASES, intrinsicName)) {
				alias = LEGACY_ALIASES[intrinsicName];
				intrinsicName = "%" + alias[0] + "%";
			}
			if (hasOwn(INTRINSICS, intrinsicName)) {
				var value = INTRINSICS[intrinsicName];
				if (value === needsEval) value = doEval(intrinsicName);
				if (typeof value === "undefined" && !allowMissing) throw new $TypeError("intrinsic " + name + " exists, but is not available. Please file an issue!");
				return {
					alias,
					name: intrinsicName,
					value
				};
			}
			throw new $SyntaxError("intrinsic " + name + " does not exist!");
		};
		module.exports = function GetIntrinsic(name, allowMissing) {
			if (typeof name !== "string" || name.length === 0) throw new $TypeError("intrinsic name must be a non-empty string");
			if (arguments.length > 1 && typeof allowMissing !== "boolean") throw new $TypeError("\"allowMissing\" argument must be a boolean");
			if ($exec(/^%?[^%]*%?$/, name) === null) throw new $SyntaxError("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
			var parts = stringToPath2(name);
			var intrinsicBaseName = parts.length > 0 ? parts[0] : "";
			var intrinsic = getBaseIntrinsic("%" + intrinsicBaseName + "%", allowMissing);
			var intrinsicRealName = intrinsic.name;
			var value = intrinsic.value;
			var skipFurtherCaching = false;
			var alias = intrinsic.alias;
			if (alias) {
				intrinsicBaseName = alias[0];
				$spliceApply(parts, $concat([0, 1], alias));
			}
			for (var i = 1, isOwn = true; i < parts.length; i += 1) {
				var part = parts[i];
				var first = $strSlice(part, 0, 1);
				var last = $strSlice(part, -1);
				if ((first === "\"" || first === "'" || first === "`" || last === "\"" || last === "'" || last === "`") && first !== last) throw new $SyntaxError("property names with quotes must have matching quotes");
				if (part === "constructor" || !isOwn) skipFurtherCaching = true;
				intrinsicBaseName += "." + part;
				intrinsicRealName = "%" + intrinsicBaseName + "%";
				if (hasOwn(INTRINSICS, intrinsicRealName)) value = INTRINSICS[intrinsicRealName];
				else if (value != null) {
					if (!(part in value)) {
						if (!allowMissing) throw new $TypeError("base intrinsic for " + name + " exists, but the property is not available.");
						return;
					}
					if ($gOPD && i + 1 >= parts.length) {
						var desc = $gOPD(value, part);
						isOwn = !!desc;
						if (isOwn && "get" in desc && !("originalValue" in desc.get)) value = desc.get;
						else value = value[part];
					} else {
						isOwn = hasOwn(value, part);
						value = value[part];
					}
					if (isOwn && !skipFurtherCaching) INTRINSICS[intrinsicRealName] = value;
				}
			}
			return value;
		};
	} });
	require_call_bound = __commonJS({ "node_modules/.pnpm/call-bound@1.0.4/node_modules/call-bound/index.js"(exports, module) {
		"use strict";
		var GetIntrinsic = require_get_intrinsic();
		var callBindBasic = require_call_bind_apply_helpers();
		var $indexOf = callBindBasic([GetIntrinsic("%String.prototype.indexOf%")]);
		module.exports = function callBoundIntrinsic(name, allowMissing) {
			var intrinsic = GetIntrinsic(name, !!allowMissing);
			if (typeof intrinsic === "function" && $indexOf(name, ".prototype.") > -1) return callBindBasic(
				/** @type {const} */
				[intrinsic]
			);
			return intrinsic;
		};
	} });
	require_shams2 = __commonJS({ "node_modules/.pnpm/has-tostringtag@1.0.2/node_modules/has-tostringtag/shams.js"(exports, module) {
		"use strict";
		var hasSymbols = require_shams();
		module.exports = function hasToStringTagShams() {
			return hasSymbols() && !!Symbol.toStringTag;
		};
	} });
	require_is_regex = __commonJS({ "node_modules/.pnpm/is-regex@1.2.1/node_modules/is-regex/index.js"(exports, module) {
		"use strict";
		var callBound = require_call_bound();
		var hasToStringTag = require_shams2()();
		var hasOwn = require_hasown();
		var gOPD = require_gopd();
		var fn;
		if (hasToStringTag) {
			$exec = callBound("RegExp.prototype.exec");
			isRegexMarker = {};
			throwRegexMarker = function() {
				throw isRegexMarker;
			};
			badStringifier = {
				toString: throwRegexMarker,
				valueOf: throwRegexMarker
			};
			if (typeof Symbol.toPrimitive === "symbol") badStringifier[Symbol.toPrimitive] = throwRegexMarker;
			fn = function isRegex(value) {
				if (!value || typeof value !== "object") return false;
				var descriptor = gOPD(
					/** @type {{ lastIndex?: unknown }} */
					value,
					"lastIndex"
				);
				if (!(descriptor && hasOwn(descriptor, "value"))) return false;
				try {
					$exec(
						value,
						/** @type {string} */
						/** @type {unknown} */
						badStringifier
					);
				} catch (e) {
					return e === isRegexMarker;
				}
			};
		} else {
			$toString = callBound("Object.prototype.toString");
			regexClass = "[object RegExp]";
			fn = function isRegex(value) {
				if (!value || typeof value !== "object" && typeof value !== "function") return false;
				return $toString(value) === regexClass;
			};
		}
		var $exec;
		var isRegexMarker;
		var throwRegexMarker;
		var badStringifier;
		var $toString;
		var regexClass;
		module.exports = fn;
	} });
	require_is_function = __commonJS({ "node_modules/.pnpm/is-function@1.0.2/node_modules/is-function/index.js"(exports, module) {
		module.exports = isFunction3;
		var toString2 = Object.prototype.toString;
		function isFunction3(fn) {
			if (!fn) return false;
			var string = toString2.call(fn);
			return string === "[object Function]" || typeof fn === "function" && string !== "[object RegExp]" || typeof window !== "undefined" && (fn === window.setTimeout || fn === window.alert || fn === window.confirm || fn === window.prompt);
		}
	} });
	require_safe_regex_test = __commonJS({ "node_modules/.pnpm/safe-regex-test@1.1.0/node_modules/safe-regex-test/index.js"(exports, module) {
		"use strict";
		var callBound = require_call_bound();
		var isRegex = require_is_regex();
		var $exec = callBound("RegExp.prototype.exec");
		var $TypeError = require_type();
		module.exports = function regexTester(regex) {
			if (!isRegex(regex)) throw new $TypeError("`regex` must be a RegExp");
			return function test(s) {
				return $exec(regex, s) !== null;
			};
		};
	} });
	require_is_symbol = __commonJS({ "node_modules/.pnpm/is-symbol@1.1.1/node_modules/is-symbol/index.js"(exports, module) {
		"use strict";
		var callBound = require_call_bound();
		var $toString = callBound("Object.prototype.toString");
		var hasSymbols = require_has_symbols()();
		var safeRegexTest = require_safe_regex_test();
		if (hasSymbols) {
			$symToStr = callBound("Symbol.prototype.toString");
			isSymString = safeRegexTest(/^Symbol\(.*\)$/);
			isSymbolObject = function isRealSymbolObject(value) {
				if (typeof value.valueOf() !== "symbol") return false;
				return isSymString($symToStr(value));
			};
			module.exports = function isSymbol3(value) {
				if (typeof value === "symbol") return true;
				if (!value || typeof value !== "object" || $toString(value) !== "[object Symbol]") return false;
				try {
					return isSymbolObject(value);
				} catch (e) {
					return false;
				}
			};
		} else module.exports = function isSymbol3(value) {
			return false;
		};
		var $symToStr;
		var isSymString;
		var isSymbolObject;
	} });
	import_is_regex = __toESM(require_is_regex());
	import_is_function = __toESM(require_is_function());
	import_is_symbol = __toESM(require_is_symbol());
	freeGlobal_default = typeof global == "object" && global && global.Object === Object && global;
	freeSelf = typeof self == "object" && self && self.Object === Object && self;
	root_default = freeGlobal_default || freeSelf || Function("return this")();
	Symbol_default = root_default.Symbol;
	objectProto = Object.prototype;
	hasOwnProperty = objectProto.hasOwnProperty;
	nativeObjectToString = objectProto.toString;
	symToStringTag = Symbol_default ? Symbol_default.toStringTag : void 0;
	getRawTag_default = getRawTag;
	nativeObjectToString2 = Object.prototype.toString;
	objectToString_default = objectToString;
	nullTag = "[object Null]";
	undefinedTag = "[object Undefined]";
	symToStringTag2 = Symbol_default ? Symbol_default.toStringTag : void 0;
	baseGetTag_default = baseGetTag;
	isObjectLike_default = isObjectLike;
	symbolTag$1 = "[object Symbol]";
	isSymbol_default = isSymbol;
	arrayMap_default = arrayMap;
	isArray_default = Array.isArray;
	INFINITY = Infinity;
	symbolProto = Symbol_default ? Symbol_default.prototype : void 0;
	symbolToString = symbolProto ? symbolProto.toString : void 0;
	baseToString_default = baseToString;
	isObject_default = isObject2;
	asyncTag = "[object AsyncFunction]";
	funcTag = "[object Function]";
	genTag = "[object GeneratorFunction]";
	proxyTag = "[object Proxy]";
	isFunction_default = isFunction;
	coreJsData_default = root_default["__core-js_shared__"];
	maskSrcKey = function() {
		var uid = /[^.]+$/.exec(coreJsData_default && coreJsData_default.keys && coreJsData_default.keys.IE_PROTO || "");
		return uid ? "Symbol(src)_1." + uid : "";
	}();
	isMasked_default = isMasked;
	funcToString = Function.prototype.toString;
	toSource_default = toSource;
	reRegExpChar = /[\\^$.*+?()[\]{}|]/g;
	reIsHostCtor = /^\[object .+?Constructor\]$/;
	funcProto2 = Function.prototype;
	objectProto3 = Object.prototype;
	funcToString2 = funcProto2.toString;
	hasOwnProperty2 = objectProto3.hasOwnProperty;
	reIsNative = RegExp("^" + funcToString2.call(hasOwnProperty2).replace(reRegExpChar, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
	baseIsNative_default = baseIsNative;
	getValue_default = getValue;
	getNative_default = getNative;
	eq_default = eq$1;
	reIsDeepProp = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/;
	reIsPlainProp = /^\w*$/;
	isKey_default = isKey;
	nativeCreate_default = getNative_default(Object, "create");
	hashClear_default = hashClear;
	hashDelete_default = hashDelete;
	HASH_UNDEFINED = "__lodash_hash_undefined__";
	hasOwnProperty3 = Object.prototype.hasOwnProperty;
	hashGet_default = hashGet;
	hasOwnProperty4 = Object.prototype.hasOwnProperty;
	hashHas_default = hashHas;
	HASH_UNDEFINED2 = "__lodash_hash_undefined__";
	hashSet_default = hashSet;
	Hash.prototype.clear = hashClear_default;
	Hash.prototype["delete"] = hashDelete_default;
	Hash.prototype.get = hashGet_default;
	Hash.prototype.has = hashHas_default;
	Hash.prototype.set = hashSet_default;
	Hash_default = Hash;
	listCacheClear_default = listCacheClear;
	assocIndexOf_default = assocIndexOf;
	splice = Array.prototype.splice;
	listCacheDelete_default = listCacheDelete;
	listCacheGet_default = listCacheGet;
	listCacheHas_default = listCacheHas;
	listCacheSet_default = listCacheSet;
	ListCache.prototype.clear = listCacheClear_default;
	ListCache.prototype["delete"] = listCacheDelete_default;
	ListCache.prototype.get = listCacheGet_default;
	ListCache.prototype.has = listCacheHas_default;
	ListCache.prototype.set = listCacheSet_default;
	ListCache_default = ListCache;
	Map_default = getNative_default(root_default, "Map");
	mapCacheClear_default = mapCacheClear;
	isKeyable_default = isKeyable;
	getMapData_default = getMapData;
	mapCacheDelete_default = mapCacheDelete;
	mapCacheGet_default = mapCacheGet;
	mapCacheHas_default = mapCacheHas;
	mapCacheSet_default = mapCacheSet;
	MapCache.prototype.clear = mapCacheClear_default;
	MapCache.prototype["delete"] = mapCacheDelete_default;
	MapCache.prototype.get = mapCacheGet_default;
	MapCache.prototype.has = mapCacheHas_default;
	MapCache.prototype.set = mapCacheSet_default;
	MapCache_default = MapCache;
	FUNC_ERROR_TEXT = "Expected a function";
	memoize.Cache = MapCache_default;
	memoize_default = memoize;
	MAX_MEMOIZE_SIZE = 500;
	memoizeCapped_default = memoizeCapped;
	rePropName = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g;
	reEscapeChar = /\\(\\)?/g;
	stringToPath_default = memoizeCapped_default(function(string) {
		var result = [];
		if (string.charCodeAt(0) === 46) result.push("");
		string.replace(rePropName, function(match, number, quote, subString) {
			result.push(quote ? subString.replace(reEscapeChar, "$1") : number || match);
		});
		return result;
	});
	toString_default = toString;
	castPath_default = castPath;
	INFINITY2 = Infinity;
	toKey_default = toKey;
	baseGet_default = baseGet;
	get_default = get;
	isObject3 = isObject;
	dateFormat = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/;
	isJSON = (input) => input.match(/^[\[\{\"\}].*[\]\}\"]$/);
	replacer = function replacer2(options) {
		let objects;
		let map;
		let stack;
		let keys;
		return function replace(key, value) {
			try {
				if (key === "") {
					keys = [];
					objects = /* @__PURE__ */ new Map([[value, "[]"]]);
					map = /* @__PURE__ */ new Map();
					stack = [];
					return value;
				}
				const origin = map.get(this) || this;
				while (stack.length && origin !== stack[0]) {
					stack.shift();
					keys.pop();
				}
				if (typeof value === "boolean") return value;
				if (value === void 0) {
					if (!options.allowUndefined) return;
					return "_undefined_";
				}
				if (value === null) return null;
				if (typeof value === "number") {
					if (value === Number.NEGATIVE_INFINITY) return "_-Infinity_";
					if (value === Number.POSITIVE_INFINITY) return "_Infinity_";
					if (Number.isNaN(value)) return "_NaN_";
					return value;
				}
				if (typeof value === "bigint") return `_bigint_${value.toString()}`;
				if (typeof value === "string") {
					if (dateFormat.test(value)) {
						if (!options.allowDate) return;
						return `_date_${value}`;
					}
					return value;
				}
				if ((0, import_is_regex.default)(value)) {
					if (!options.allowRegExp) return;
					return `_regexp_${value.flags}|${value.source}`;
				}
				if ((0, import_is_function.default)(value)) return;
				if ((0, import_is_symbol.default)(value)) {
					if (!options.allowSymbol) return;
					const globalRegistryKey = Symbol.keyFor(value);
					if (globalRegistryKey !== void 0) return `_gsymbol_${globalRegistryKey}`;
					return `_symbol_${value.toString().slice(7, -1)}`;
				}
				if (stack.length >= options.maxDepth) {
					if (Array.isArray(value)) return `[Array(${value.length})]`;
					return "[Object]";
				}
				if (value === this) return `_duplicate_${JSON.stringify(keys)}`;
				if (value instanceof Error && options.allowError) return {
					__isConvertedError__: true,
					errorProperties: {
						...value.cause ? { cause: value.cause } : {},
						...value,
						name: value.name,
						message: value.message,
						stack: value.stack,
						"_constructor-name_": value.constructor.name
					}
				};
				if (value?.constructor?.name && value.constructor.name !== "Object" && !Array.isArray(value)) {
					const found2 = objects.get(value);
					if (!found2) {
						const plainObject = {
							__isClassInstance__: true,
							__className__: value.constructor.name,
							...Object.getOwnPropertyNames(value).reduce((acc, prop) => {
								try {
									acc[prop] = value[prop];
								} catch (_err) {}
								return acc;
							}, {})
						};
						keys.push(key);
						stack.unshift(plainObject);
						objects.set(value, JSON.stringify(keys));
						if (value !== plainObject) map.set(value, plainObject);
						return plainObject;
					}
					return `_duplicate_${found2}`;
				}
				const found = objects.get(value);
				if (!found) {
					const converted = Array.isArray(value) ? value : convertUnconventionalData(value);
					keys.push(key);
					stack.unshift(converted);
					objects.set(value, JSON.stringify(keys));
					if (value !== converted) map.set(value, converted);
					return converted;
				}
				return `_duplicate_${found}`;
			} catch (_e) {
				return;
			}
		};
	};
	reviver = function reviver2(options) {
		const refs = [];
		let root2;
		return function revive(key, value) {
			if (key === "") {
				root2 = value;
				refs.forEach(({ target, container, replacement }) => {
					const replacementArr = isJSON(replacement) ? JSON.parse(replacement) : replacement.split(".");
					if (replacementArr.length === 0) container[target] = root2;
					else container[target] = get_default(root2, replacementArr);
				});
			}
			if (key === "_constructor-name_") return value;
			if (isObject3(value) && value.__isConvertedError__) {
				const { message, ...properties } = value.errorProperties;
				const error = new Error(message);
				Object.assign(error, properties);
				return error;
			}
			if (typeof value === "string" && value.startsWith("_regexp_") && options.allowRegExp) {
				const [, flags, source] = value.match(/_regexp_([^|]*)\|(.*)/) || [];
				return new RegExp(source, flags);
			}
			if (typeof value === "string" && value.startsWith("_date_") && options.allowDate) return new Date(value.replace("_date_", ""));
			if (typeof value === "string" && value.startsWith("_duplicate_")) {
				refs.push({
					target: key,
					container: this,
					replacement: value.replace(/^_duplicate_/, "")
				});
				return null;
			}
			if (typeof value === "string" && value.startsWith("_symbol_") && options.allowSymbol) return Symbol(value.replace("_symbol_", ""));
			if (typeof value === "string" && value.startsWith("_gsymbol_") && options.allowSymbol) return Symbol.for(value.replace("_gsymbol_", ""));
			if (typeof value === "string" && value === "_-Infinity_") return Number.NEGATIVE_INFINITY;
			if (typeof value === "string" && value === "_Infinity_") return Number.POSITIVE_INFINITY;
			if (typeof value === "string" && value === "_NaN_") return NaN;
			if (typeof value === "string" && value.startsWith("_bigint_") && typeof BigInt === "function") return BigInt(value.replace("_bigint_", ""));
			return value;
		};
	};
	defaultOptions$1 = {
		maxDepth: 10,
		space: void 0,
		allowRegExp: true,
		allowDate: true,
		allowError: true,
		allowUndefined: true,
		allowSymbol: true
	};
	stringify$2 = (data, options = {}) => {
		const mergedOptions = {
			...defaultOptions$1,
			...options
		};
		return JSON.stringify(convertUnconventionalData(data), replacer(mergedOptions), options.space);
	};
	mutator = () => {
		const mutated = /* @__PURE__ */ new Map();
		return function mutateUndefined(value) {
			if (isObject3(value)) Object.entries(value).forEach(([k, v]) => {
				if (v === "_undefined_") value[k] = void 0;
				else if (!mutated.get(v)) {
					mutated.set(v, true);
					mutateUndefined(v);
				}
			});
			if (Array.isArray(value)) value.forEach((v, index) => {
				if (v === "_undefined_") {
					mutated.set(v, true);
					value[index] = void 0;
				} else if (!mutated.get(v)) {
					mutated.set(v, true);
					mutateUndefined(v);
				}
			});
		};
	};
	parse$1 = (data, options = {}) => {
		const mergedOptions = {
			...defaultOptions$1,
			...options
		};
		const result = JSON.parse(data, reviver(mergedOptions));
		mutator()(result);
		return result;
	};
}));
/*! Bundled license information:

isobject/index.js:
(*!
* isobject <https://github.com/jonschlinkert/isobject>
*
* Copyright (c) 2014-2017, Jon Schlinkert.
* Released under the MIT License.
*)

lodash-es/lodash.js:
(**
* @license
* Lodash (Custom Build) <https://lodash.com/>
* Build: `lodash modularize exports="es" -o ./`
* Copyright OpenJS Foundation and other contributors <https://openjsf.org/>
* Released under MIT license <https://lodash.com/license>
* Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
* Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
*)
*/
//#endregion
//#region ../../node_modules/tiny-invariant/dist/esm/tiny-invariant.js
function invariant(condition, message) {
	if (condition) return;
	throw new Error(prefix);
}
var prefix;
var init_tiny_invariant = __esmMin((() => {
	prefix = "Invariant failed";
}));
//#endregion
//#region ../../node_modules/picocolors/picocolors.browser.js
var require_picocolors_browser = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var x = String;
	var create = function() {
		return {
			isColorSupported: false,
			reset: x,
			bold: x,
			dim: x,
			italic: x,
			underline: x,
			inverse: x,
			hidden: x,
			strikethrough: x,
			black: x,
			red: x,
			green: x,
			yellow: x,
			blue: x,
			magenta: x,
			cyan: x,
			white: x,
			gray: x,
			bgBlack: x,
			bgRed: x,
			bgGreen: x,
			bgYellow: x,
			bgBlue: x,
			bgMagenta: x,
			bgCyan: x,
			bgWhite: x,
			blackBright: x,
			redBright: x,
			greenBright: x,
			yellowBright: x,
			blueBright: x,
			magentaBright: x,
			cyanBright: x,
			whiteBright: x,
			bgBlackBright: x,
			bgRedBright: x,
			bgGreenBright: x,
			bgYellowBright: x,
			bgBlueBright: x,
			bgMagentaBright: x,
			bgCyanBright: x,
			bgWhiteBright: x
		};
	};
	module.exports = create();
	module.exports.createColors = create;
}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/compat/_internal/getSymbols.mjs
function getSymbols(object) {
	return Object.getOwnPropertySymbols(object).filter((symbol) => Object.prototype.propertyIsEnumerable.call(object, symbol));
}
var init_getSymbols = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/compat/_internal/getTag.mjs
/**
* Gets the `toStringTag` of `value`.
*
* @private
* @param {T} value The value to query.
* @returns {string} Returns the `Object.prototype.toString.call` result.
*/
function getTag(value) {
	if (value == null) return value === void 0 ? "[object Undefined]" : "[object Null]";
	return Object.prototype.toString.call(value);
}
var init_getTag = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/compat/_internal/tags.mjs
var regexpTag, stringTag, numberTag, booleanTag, symbolTag, dateTag, mapTag, setTag, arrayTag, functionTag, arrayBufferTag, objectTag, errorTag, dataViewTag, uint8ArrayTag, uint8ClampedArrayTag, uint16ArrayTag, uint32ArrayTag, bigUint64ArrayTag, int8ArrayTag, int16ArrayTag, int32ArrayTag, bigInt64ArrayTag, float32ArrayTag, float64ArrayTag;
var init_tags = __esmMin((() => {
	regexpTag = "[object RegExp]";
	stringTag = "[object String]";
	numberTag = "[object Number]";
	booleanTag = "[object Boolean]";
	symbolTag = "[object Symbol]";
	dateTag = "[object Date]";
	mapTag = "[object Map]";
	setTag = "[object Set]";
	arrayTag = "[object Array]";
	functionTag = "[object Function]";
	arrayBufferTag = "[object ArrayBuffer]";
	objectTag = "[object Object]";
	errorTag = "[object Error]";
	dataViewTag = "[object DataView]";
	uint8ArrayTag = "[object Uint8Array]";
	uint8ClampedArrayTag = "[object Uint8ClampedArray]";
	uint16ArrayTag = "[object Uint16Array]";
	uint32ArrayTag = "[object Uint32Array]";
	bigUint64ArrayTag = "[object BigUint64Array]";
	int8ArrayTag = "[object Int8Array]";
	int16ArrayTag = "[object Int16Array]";
	int32ArrayTag = "[object Int32Array]";
	bigInt64ArrayTag = "[object BigInt64Array]";
	float32ArrayTag = "[object Float32Array]";
	float64ArrayTag = "[object Float64Array]";
}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/_internal/globalThis.mjs
var globalThis_;
var init_globalThis = __esmMin((() => {
	globalThis_ = typeof globalThis === "object" && globalThis || typeof window === "object" && window || typeof self === "object" && self || typeof global === "object" && global || (function() {
		return this;
	})();
}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/predicate/isBuffer.mjs
/**
* Checks if the given value is a Buffer instance.
*
* This function tests whether the provided value is an instance of Buffer.
* It returns `true` if the value is a Buffer, and `false` otherwise.
*
* This function can also serve as a type predicate in TypeScript, narrowing the type of the argument to `Buffer`.
*
* @param x - The value to check if it is a Buffer.
* @returns Returns `true` if `x` is a Buffer, else `false`.
*
* @example
* const buffer = Buffer.from("test");
* console.log(isBuffer(buffer)); // true
*
* const notBuffer = "not a buffer";
* console.log(isBuffer(notBuffer)); // false
*/
function isBuffer(x) {
	return typeof globalThis_.Buffer !== "undefined" && globalThis_.Buffer.isBuffer(x);
}
var init_isBuffer = __esmMin((() => {
	init_globalThis();
}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/predicate/isPlainObject.mjs
/**
* Checks if a given value is a plain object.
*
* @param value - The value to check.
* @returns True if the value is a plain object, otherwise false.
*
* @example
* ```typescript
* // ✅👇 True
*
* isPlainObject({ });                       // ✅
* isPlainObject({ key: 'value' });          // ✅
* isPlainObject({ key: new Date() });       // ✅
* isPlainObject(new Object());              // ✅
* isPlainObject(Object.create(null));       // ✅
* isPlainObject({ nested: { key: true} });  // ✅
* isPlainObject(new Proxy({}, {}));         // ✅
* isPlainObject({ [Symbol('tag')]: 'A' });  // ✅
*
* // ✅👇 (cross-realms, node context, workers, ...)
* const runInNewContext = await import('node:vm').then(
*     (mod) => mod.runInNewContext
* );
* isPlainObject(runInNewContext('({})'));   // ✅
*
* // ❌👇 False
*
* class Test { };
* isPlainObject(new Test())           // ❌
* isPlainObject(10);                  // ❌
* isPlainObject(null);                // ❌
* isPlainObject('hello');             // ❌
* isPlainObject([]);                  // ❌
* isPlainObject(new Date());          // ❌
* isPlainObject(new Uint8Array([1])); // ❌
* isPlainObject(Buffer.from('ABC'));  // ❌
* isPlainObject(Promise.resolve({})); // ❌
* isPlainObject(Object.create({}));   // ❌
* isPlainObject(new (class Cls {}));  // ❌
* isPlainObject(globalThis);          // ❌,
* ```
*/
function isPlainObject(value) {
	if (!value || typeof value !== "object") return false;
	const proto = Object.getPrototypeOf(value);
	if (!(proto === null || proto === Object.prototype || Object.getPrototypeOf(proto) === null)) return false;
	return Object.prototype.toString.call(value) === "[object Object]";
}
var init_isPlainObject = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/object/mapValues.mjs
/**
* Creates a new object with the same keys as the given object, but with values generated
* by running each own enumerable property of the object through the iteratee function.
*
* @template T - The type of the object.
* @template K - The type of the keys in the object.
* @template V - The type of the new values generated by the iteratee function.
*
* @param object - The object to iterate over.
* @param getNewValue - The function invoked per own enumerable property.
* @returns Returns the new mapped object.
*
* @example
* // Example usage:
* const obj = { a: 1, b: 2 };
* const result = mapValues(obj, (value) => value * 2);
* console.log(result); // { a: 2, b: 4 }
*/
function mapValues(object, getNewValue) {
	const result = {};
	const keys = Object.keys(object);
	for (let i = 0; i < keys.length; i++) {
		const key = keys[i];
		const value = object[key];
		result[key] = getNewValue(value, key, object);
	}
	return result;
}
var init_mapValues = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/object/pickBy.mjs
/**
* Creates a new object composed of the properties that satisfy the predicate function.
*
* This function takes an object and a predicate function, and returns a new object that
* includes only the properties for which the predicate function returns true.
*
* @template T - The type of object.
* @param obj - The object to pick properties from.
* @param shouldPick - A predicate function that determines
* whether a property should be picked. It takes the property's key and value as arguments and returns `true`
* if the property should be picked, and `false` otherwise. Numeric keys are passed as strings.
* @returns A new object with the properties that satisfy the predicate function.
*
* @example
* const obj = { a: 1, b: 'pick', c: 3 };
* const shouldPick = (value) => typeof value === 'string';
* const result = pickBy(obj, shouldPick);
* // result will be { b: 'pick' }
*/
function pickBy(obj, shouldPick) {
	const result = {};
	const keys = Object.keys(obj);
	for (let i = 0; i < keys.length; i++) {
		const key = keys[i];
		const objectKey = key;
		const value = obj[objectKey];
		if (shouldPick(value, key)) result[objectKey] = value;
	}
	return result;
}
var init_pickBy = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/object/index.mjs
var init_object = __esmMin((() => {
	init_mapValues();
	init_pickBy();
}));
//#endregion
//#region ../../node_modules/memoizerific/memoizerific.js
var require_memoizerific = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	(function(f) {
		if (typeof exports === "object" && typeof module !== "undefined") module.exports = f();
		else if (typeof define === "function" && define.amd) define([], f);
		else {
			var g;
			if (typeof window !== "undefined") g = window;
			else if (typeof global !== "undefined") g = global;
			else if (typeof self !== "undefined") g = self;
			else g = this;
			g.memoizerific = f();
		}
	})(function() {
		return (function e(t, n, r) {
			function s(o, u) {
				if (!n[o]) {
					if (!t[o]) {
						var a = typeof __require == "function" && __require;
						if (!u && a) return a(o, !0);
						if (i) return i(o, !0);
						var f = /* @__PURE__ */ new Error("Cannot find module '" + o + "'");
						throw f.code = "MODULE_NOT_FOUND", f;
					}
					var l = n[o] = { exports: {} };
					t[o][0].call(l.exports, function(e) {
						var n = t[o][1][e];
						return s(n ? n : e);
					}, l, l.exports, e, t, n, r);
				}
				return n[o].exports;
			}
			var i = typeof __require == "function" && __require;
			for (var o = 0; o < r.length; o++) s(r[o]);
			return s;
		})({
			1: [function(_dereq_, module$1, exports$2) {
				module$1.exports = function(forceSimilar) {
					if (typeof Map !== "function" || forceSimilar) return new (_dereq_("./similar"))();
					else return /* @__PURE__ */ new Map();
				};
			}, { "./similar": 2 }],
			2: [function(_dereq_, module$2, exports$3) {
				function Similar() {
					this.list = [];
					this.lastItem = void 0;
					this.size = 0;
					return this;
				}
				Similar.prototype.get = function(key) {
					var index;
					if (this.lastItem && this.isEqual(this.lastItem.key, key)) return this.lastItem.val;
					index = this.indexOf(key);
					if (index >= 0) {
						this.lastItem = this.list[index];
						return this.list[index].val;
					}
				};
				Similar.prototype.set = function(key, val) {
					var index;
					if (this.lastItem && this.isEqual(this.lastItem.key, key)) {
						this.lastItem.val = val;
						return this;
					}
					index = this.indexOf(key);
					if (index >= 0) {
						this.lastItem = this.list[index];
						this.list[index].val = val;
						return this;
					}
					this.lastItem = {
						key,
						val
					};
					this.list.push(this.lastItem);
					this.size++;
					return this;
				};
				Similar.prototype.delete = function(key) {
					var index;
					if (this.lastItem && this.isEqual(this.lastItem.key, key)) this.lastItem = void 0;
					index = this.indexOf(key);
					if (index >= 0) {
						this.size--;
						return this.list.splice(index, 1)[0];
					}
				};
				Similar.prototype.has = function(key) {
					var index;
					if (this.lastItem && this.isEqual(this.lastItem.key, key)) return true;
					index = this.indexOf(key);
					if (index >= 0) {
						this.lastItem = this.list[index];
						return true;
					}
					return false;
				};
				Similar.prototype.forEach = function(callback, thisArg) {
					var i;
					for (i = 0; i < this.size; i++) callback.call(thisArg || this, this.list[i].val, this.list[i].key, this);
				};
				Similar.prototype.indexOf = function(key) {
					var i;
					for (i = 0; i < this.size; i++) if (this.isEqual(this.list[i].key, key)) return i;
					return -1;
				};
				Similar.prototype.isEqual = function(val1, val2) {
					return val1 === val2 || val1 !== val1 && val2 !== val2;
				};
				module$2.exports = Similar;
			}, {}],
			3: [function(_dereq_, module$3, exports$4) {
				var MapOrSimilar = _dereq_("map-or-similar");
				module$3.exports = function(limit) {
					var cache = new MapOrSimilar(false), lru = [];
					return function(fn) {
						var memoizerific = function() {
							var currentCache = cache, newMap, fnResult, argsLengthMinusOne = arguments.length - 1, lruPath = Array(argsLengthMinusOne + 1), isMemoized = true, i;
							if ((memoizerific.numArgs || memoizerific.numArgs === 0) && memoizerific.numArgs !== argsLengthMinusOne + 1) throw new Error("Memoizerific functions should always be called with the same number of arguments");
							for (i = 0; i < argsLengthMinusOne; i++) {
								lruPath[i] = {
									cacheItem: currentCache,
									arg: arguments[i]
								};
								if (currentCache.has(arguments[i])) {
									currentCache = currentCache.get(arguments[i]);
									continue;
								}
								isMemoized = false;
								newMap = new MapOrSimilar(false);
								currentCache.set(arguments[i], newMap);
								currentCache = newMap;
							}
							if (isMemoized) if (currentCache.has(arguments[argsLengthMinusOne])) fnResult = currentCache.get(arguments[argsLengthMinusOne]);
							else isMemoized = false;
							if (!isMemoized) {
								fnResult = fn.apply(null, arguments);
								currentCache.set(arguments[argsLengthMinusOne], fnResult);
							}
							if (limit > 0) {
								lruPath[argsLengthMinusOne] = {
									cacheItem: currentCache,
									arg: arguments[argsLengthMinusOne]
								};
								if (isMemoized) moveToMostRecentLru(lru, lruPath);
								else lru.push(lruPath);
								if (lru.length > limit) removeCachedResult(lru.shift());
							}
							memoizerific.wasMemoized = isMemoized;
							memoizerific.numArgs = argsLengthMinusOne + 1;
							return fnResult;
						};
						memoizerific.limit = limit;
						memoizerific.wasMemoized = false;
						memoizerific.cache = cache;
						memoizerific.lru = lru;
						return memoizerific;
					};
				};
				function moveToMostRecentLru(lru, lruPath) {
					var lruLen = lru.length, lruPathLen = lruPath.length, isMatch, i, ii;
					for (i = 0; i < lruLen; i++) {
						isMatch = true;
						for (ii = 0; ii < lruPathLen; ii++) if (!isEqual(lru[i][ii].arg, lruPath[ii].arg)) {
							isMatch = false;
							break;
						}
						if (isMatch) break;
					}
					lru.push(lru.splice(i, 1)[0]);
				}
				function removeCachedResult(removedLru) {
					var removedLruLen = removedLru.length, currentLru = removedLru[removedLruLen - 1], tmp, i;
					currentLru.cacheItem.delete(currentLru.arg);
					for (i = removedLruLen - 2; i >= 0; i--) {
						currentLru = removedLru[i];
						tmp = currentLru.cacheItem.get(currentLru.arg);
						if (!tmp || !tmp.size) currentLru.cacheItem.delete(currentLru.arg);
						else break;
					}
				}
				function isEqual(val1, val2) {
					return val1 === val2 || val1 !== val1 && val2 !== val2;
				}
			}, { "map-or-similar": 1 }]
		}, {}, [3])(3);
	});
}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/compat/util/eq.mjs
/**
* Performs a `SameValueZero` comparison between two values to determine if they are equivalent.
*
* @param value The value to compare.
* @param other The other value to compare.
* @returns Returns `true` if the values are equivalent, else `false`.
*
* @example
* eq(1, 1); // true
* eq(0, -0); // true
* eq(NaN, NaN); // true
* eq('a', Object('a')); // false
*/
function eq(value, other) {
	return value === other || Number.isNaN(value) && Number.isNaN(other);
}
var init_eq = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/predicate/isEqualWith.mjs
/**
* Compares two values for equality using a custom comparison function.
*
* The custom function allows for fine-tuned control over the comparison process. If it returns a boolean, that result determines the equality. If it returns undefined, the function falls back to the default equality comparison.
*
* This function also uses the custom equality function to compare values inside objects,
* arrays, maps, sets, and other complex structures, ensuring a deep comparison.
*
* This approach provides flexibility in handling complex comparisons while maintaining efficient default behavior for simpler cases.
*
* The custom comparison function can take up to six parameters:
* - `x`: The value from the first object `a`.
* - `y`: The value from the second object `b`.
* - `property`: The property key used to get `x` and `y`.
* - `xParent`: The parent of the first value `x`.
* - `yParent`: The parent of the second value `y`.
* - `stack`: An internal stack (Map) to handle circular references.
*
* @param a - The first value to compare.
* @param b - The second value to compare.
* @param areValuesEqual - A function to customize the comparison.
*   If it returns a boolean, that result will be used. If it returns undefined,
*   the default equality comparison will be used.
* @returns `true` if the values are equal according to the customizer, otherwise `false`.
*
* @example
* const customizer = (a, b) => {
*   if (typeof a === 'string' && typeof b === 'string') {
*     return a.toLowerCase() === b.toLowerCase();
*   }
* };
* isEqualWith('Hello', 'hello', customizer); // true
* isEqualWith({ a: 'Hello' }, { a: 'hello' }, customizer); // true
* isEqualWith([1, 2, 3], [1, 2, 3], customizer); // true
*/
function isEqualWith(a, b, areValuesEqual) {
	return isEqualWithImpl(a, b, void 0, void 0, void 0, void 0, areValuesEqual);
}
function isEqualWithImpl(a, b, property, aParent, bParent, stack, areValuesEqual) {
	const result = areValuesEqual(a, b, property, aParent, bParent, stack);
	if (result !== void 0) return result;
	if (typeof a === typeof b) switch (typeof a) {
		case "bigint":
		case "string":
		case "boolean":
		case "symbol":
		case "undefined": return a === b;
		case "number": return a === b || Object.is(a, b);
		case "function": return a === b;
		case "object": return areObjectsEqual(a, b, stack, areValuesEqual);
	}
	return areObjectsEqual(a, b, stack, areValuesEqual);
}
function areObjectsEqual(a, b, stack, areValuesEqual) {
	if (Object.is(a, b)) return true;
	let aTag = getTag(a);
	let bTag = getTag(b);
	if (aTag === "[object Arguments]") aTag = objectTag;
	if (bTag === "[object Arguments]") bTag = objectTag;
	if (aTag !== bTag) return false;
	switch (aTag) {
		case stringTag: return a.toString() === b.toString();
		case numberTag: return eq(a.valueOf(), b.valueOf());
		case booleanTag:
		case dateTag:
		case symbolTag: return Object.is(a.valueOf(), b.valueOf());
		case regexpTag: return a.source === b.source && a.flags === b.flags;
		case functionTag: return a === b;
	}
	stack = stack ?? /* @__PURE__ */ new Map();
	const aStack = stack.get(a);
	const bStack = stack.get(b);
	if (aStack != null && bStack != null) return aStack === b;
	stack.set(a, b);
	stack.set(b, a);
	try {
		switch (aTag) {
			case mapTag:
				if (a.size !== b.size) return false;
				for (const [key, value] of a.entries()) if (!b.has(key) || !isEqualWithImpl(value, b.get(key), key, a, b, stack, areValuesEqual)) return false;
				return true;
			case setTag: {
				if (a.size !== b.size) return false;
				const aValues = Array.from(a.values());
				const bValues = Array.from(b.values());
				for (let i = 0; i < aValues.length; i++) {
					const aValue = aValues[i];
					const index = bValues.findIndex((bValue) => {
						return isEqualWithImpl(aValue, bValue, void 0, a, b, stack, areValuesEqual);
					});
					if (index === -1) return false;
					bValues.splice(index, 1);
				}
				return true;
			}
			case arrayTag:
			case uint8ArrayTag:
			case uint8ClampedArrayTag:
			case uint16ArrayTag:
			case uint32ArrayTag:
			case bigUint64ArrayTag:
			case int8ArrayTag:
			case int16ArrayTag:
			case int32ArrayTag:
			case bigInt64ArrayTag:
			case float32ArrayTag:
			case float64ArrayTag:
				if (isBuffer(a) !== isBuffer(b)) return false;
				if (a.length !== b.length) return false;
				for (let i = 0; i < a.length; i++) if (!isEqualWithImpl(a[i], b[i], i, a, b, stack, areValuesEqual)) return false;
				return true;
			case arrayBufferTag:
				if (a.byteLength !== b.byteLength) return false;
				return areObjectsEqual(new Uint8Array(a), new Uint8Array(b), stack, areValuesEqual);
			case dataViewTag:
				if (a.byteLength !== b.byteLength || a.byteOffset !== b.byteOffset) return false;
				return areObjectsEqual(new Uint8Array(a), new Uint8Array(b), stack, areValuesEqual);
			case errorTag: return a.name === b.name && a.message === b.message;
			case objectTag: {
				if (!(areObjectsEqual(a.constructor, b.constructor, stack, areValuesEqual) || isPlainObject(a) && isPlainObject(b))) return false;
				const aKeys = [...Object.keys(a), ...getSymbols(a)];
				const bKeys = [...Object.keys(b), ...getSymbols(b)];
				if (aKeys.length !== bKeys.length) return false;
				for (let i = 0; i < aKeys.length; i++) {
					const propKey = aKeys[i];
					const aProp = a[propKey];
					if (!Object.hasOwn(b, propKey)) return false;
					const bProp = b[propKey];
					if (!isEqualWithImpl(aProp, bProp, propKey, a, b, stack, areValuesEqual)) return false;
				}
				return true;
			}
			default: return false;
		}
	} finally {
		stack.delete(a);
		stack.delete(b);
	}
}
var init_isEqualWith = __esmMin((() => {
	init_getSymbols();
	init_getTag();
	init_tags();
	init_isBuffer();
	init_isPlainObject();
	init_eq();
}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/function/noop.mjs
/**
* A no-operation function that does nothing.
* This can be used as a placeholder or default function.
*
* @example
* noop(); // Does nothing
*
* @returns This function does not return anything.
*/
function noop() {}
var init_noop = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/predicate/isEqual.mjs
/**
* Checks if two values are equal, including support for `Date`, `RegExp`, and deep object comparison.
*
* @param a - The first value to compare.
* @param b - The second value to compare.
* @returns `true` if the values are equal, otherwise `false`.
*
* @example
* isEqual(1, 1); // true
* isEqual({ a: 1 }, { a: 1 }); // true
* isEqual(/abc/g, /abc/g); // true
* isEqual(new Date('2020-01-01'), new Date('2020-01-01')); // true
* isEqual([1, 2, 3], [1, 2, 3]); // true
*/
function isEqual(a, b) {
	return isEqualWith(a, b, noop);
}
var init_isEqual = __esmMin((() => {
	init_noop();
	init_isEqualWith();
}));
//#endregion
//#region ../../node_modules/es-toolkit/dist/predicate/index.mjs
var init_predicate = __esmMin((() => {
	init_isPlainObject();
	init_isEqual();
}));
//#endregion
//#region ../../node_modules/tinyrainbow/dist/index.js
function y$1(e) {
	let r = e ? u$1 : i$1;
	return {
		isColorSupported: e,
		reset: r("\x1B[0m", "\x1B[0m"),
		bold: r("\x1B[1m", "\x1B[22m", "\x1B[22m\x1B[1m"),
		dim: r("\x1B[2m", "\x1B[22m", "\x1B[22m\x1B[2m"),
		italic: r("\x1B[3m", "\x1B[23m"),
		underline: r("\x1B[4m", "\x1B[24m"),
		inverse: r("\x1B[7m", "\x1B[27m"),
		hidden: r("\x1B[8m", "\x1B[28m"),
		strikethrough: r("\x1B[9m", "\x1B[29m"),
		black: r("\x1B[30m", t),
		red: r("\x1B[31m", t),
		green: r("\x1B[32m", t),
		yellow: r("\x1B[33m", t),
		blue: r("\x1B[34m", t),
		magenta: r("\x1B[35m", t),
		cyan: r("\x1B[36m", t),
		white: r("\x1B[37m", t),
		gray: r("\x1B[90m", t),
		bgBlack: r("\x1B[40m", o$1),
		bgRed: r("\x1B[41m", o$1),
		bgGreen: r("\x1B[42m", o$1),
		bgYellow: r("\x1B[43m", o$1),
		bgBlue: r("\x1B[44m", o$1),
		bgMagenta: r("\x1B[45m", o$1),
		bgCyan: r("\x1B[46m", o$1),
		bgWhite: r("\x1B[47m", o$1),
		blackBright: r("\x1B[90m", t),
		redBright: r("\x1B[91m", t),
		greenBright: r("\x1B[92m", t),
		yellowBright: r("\x1B[93m", t),
		blueBright: r("\x1B[94m", t),
		magentaBright: r("\x1B[95m", t),
		cyanBright: r("\x1B[96m", t),
		whiteBright: r("\x1B[97m", t),
		bgBlackBright: r("\x1B[100m", o$1),
		bgRedBright: r("\x1B[101m", o$1),
		bgGreenBright: r("\x1B[102m", o$1),
		bgYellowBright: r("\x1B[103m", o$1),
		bgBlueBright: r("\x1B[104m", o$1),
		bgMagentaBright: r("\x1B[105m", o$1),
		bgCyanBright: r("\x1B[106m", o$1),
		bgWhiteBright: r("\x1B[107m", o$1),
		rgb: e ? (n, l, m) => B(`\x1B[38;2;${n};${l};${m}m`, t) : i$1,
		bgRgb: e ? (n, l, m) => B(`\x1B[48;2;${n};${l};${m}m`, o$1) : i$1,
		hex: e ? (n) => B(`\x1B[38;2;${c$1(n)}m`, t) : i$1,
		bgHex: e ? (n) => B(`\x1B[48;2;${c$1(n)}m`, o$1) : i$1
	};
}
function C() {
	let e = typeof process != "undefined" ? process : void 0, r = (e == null ? void 0 : e.env) || {}, a = r.FORCE_TTY !== "false", n = (e == null ? void 0 : e.argv) || [];
	return !("NO_COLOR" in r || n.includes("--no-color")) && ("FORCE_COLOR" in r || n.includes("--color") || (e == null ? void 0 : e.platform) === "win32" || a && r.TERM !== "dumb" || "CI" in r) || typeof window != "undefined" && !!window.chrome;
}
function h({ force: e } = {}) {
	return y$1(e || C());
}
var d$1, i$1, t, o$1, F, u$1, B, c$1, b$1, $;
var init_dist$2 = __esmMin((() => {
	d$1 = (e) => String(e);
	d$1.open = d$1.close = "";
	i$1 = () => d$1;
	t = "\x1B[39m";
	o$1 = "\x1B[49m";
	F = (e, r, a, n, l) => {
		let m = "", g = 0;
		do
			m += e.substring(g, n) + a, g = n + l, n = e.indexOf(r, g);
		while (~n);
		return m + e.substring(g);
	};
	u$1 = (e, r, a = e, n = e.length) => {
		let l = r.length, m = (g) => {
			let s = g + "", x = s.indexOf(r, n);
			return ~x ? e + F(s, r, a, x, l) + r : e + s + r;
		};
		return m.open = e, m.close = r, m;
	};
	B = (e, r) => u$1(e, r, e, 5);
	c$1 = (e) => {
		let r = e.charCodeAt(0) === 35 ? e.slice(1) : e, a = parseInt(r, 16) || 0;
		return r.length < 6 ? `${(a >> 8 & 15) * 17};${(a >> 4 & 15) * 17};${(a & 15) * 17}` : `${a >> 16 & 255};${a >> 8 & 255};${a & 255}`;
	};
	b$1 = h();
	$ = b$1;
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/polyfills/array.from.mjs
function isCallable(fn) {
	return typeof fn === "function" || toStr.call(fn) === "[object Function]";
}
function toInteger(value) {
	var number = Number(value);
	if (isNaN(number)) return 0;
	if (number === 0 || !isFinite(number)) return number;
	return (number > 0 ? 1 : -1) * Math.floor(Math.abs(number));
}
function toLength(value) {
	var len = toInteger(value);
	return Math.min(Math.max(len, 0), maxSafeInteger);
}
/**
* Creates an array from an iterable object.
* @param iterable An iterable object to convert to an array.
*/
/**
* Creates an array from an iterable object.
* @param iterable An iterable object to convert to an array.
* @param mapfn A mapping function to call on every element of the array.
* @param thisArg Value of 'this' used to invoke the mapfn.
*/
function arrayFrom(arrayLike, mapFn) {
	var C = Array;
	var items = Object(arrayLike);
	if (arrayLike == null) throw new TypeError("Array.from requires an array-like object - not null or undefined");
	if (typeof mapFn !== "undefined") {
		if (!isCallable(mapFn)) throw new TypeError("Array.from: when provided, the second argument must be a function");
	}
	var len = toLength(items.length);
	var A = isCallable(C) ? Object(new C(len)) : new Array(len);
	var k = 0;
	var kValue;
	while (k < len) {
		kValue = items[k];
		if (mapFn) A[k] = mapFn(kValue, k);
		else A[k] = kValue;
		k += 1;
	}
	A.length = len;
	return A;
}
var toStr, maxSafeInteger;
var init_array_from = __esmMin((() => {
	toStr = Object.prototype.toString;
	maxSafeInteger = Math.pow(2, 53) - 1;
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/polyfills/SetLike.mjs
function _typeof$1(o) {
	"@babel/helpers - typeof";
	return _typeof$1 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof$1(o);
}
function _classCallCheck(instance, Constructor) {
	if (!(instance instanceof Constructor)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(target, props) {
	for (var i = 0; i < props.length; i++) {
		var descriptor = props[i];
		descriptor.enumerable = descriptor.enumerable || false;
		descriptor.configurable = true;
		if ("value" in descriptor) descriptor.writable = true;
		Object.defineProperty(target, _toPropertyKey$1(descriptor.key), descriptor);
	}
}
function _createClass(Constructor, protoProps, staticProps) {
	if (protoProps) _defineProperties(Constructor.prototype, protoProps);
	if (staticProps) _defineProperties(Constructor, staticProps);
	Object.defineProperty(Constructor, "prototype", { writable: false });
	return Constructor;
}
function _defineProperty$1(obj, key, value) {
	key = _toPropertyKey$1(key);
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
function _toPropertyKey$1(arg) {
	var key = _toPrimitive$1(arg, "string");
	return _typeof$1(key) === "symbol" ? key : String(key);
}
function _toPrimitive$1(input, hint) {
	if (_typeof$1(input) !== "object" || input === null) return input;
	var prim = input[Symbol.toPrimitive];
	if (prim !== void 0) {
		var res = prim.call(input, hint || "default");
		if (_typeof$1(res) !== "object") return res;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return (hint === "string" ? String : Number)(input);
}
var SetLike, SetLike_default;
var init_SetLike = __esmMin((() => {
	SetLike = /*#__PURE__*/ function() {
		function SetLike() {
			var items = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
			_classCallCheck(this, SetLike);
			_defineProperty$1(this, "items", void 0);
			this.items = items;
		}
		_createClass(SetLike, [
			{
				key: "add",
				value: function add(value) {
					if (this.has(value) === false) this.items.push(value);
					return this;
				}
			},
			{
				key: "clear",
				value: function clear() {
					this.items = [];
				}
			},
			{
				key: "delete",
				value: function _delete(value) {
					var previousLength = this.items.length;
					this.items = this.items.filter(function(item) {
						return item !== value;
					});
					return previousLength !== this.items.length;
				}
			},
			{
				key: "forEach",
				value: function forEach(callbackfn) {
					var _this = this;
					this.items.forEach(function(item) {
						callbackfn(item, item, _this);
					});
				}
			},
			{
				key: "has",
				value: function has(value) {
					return this.items.indexOf(value) !== -1;
				}
			},
			{
				key: "size",
				get: function get() {
					return this.items.length;
				}
			}
		]);
		return SetLike;
	}();
	SetLike_default = typeof Set === "undefined" ? Set : SetLike;
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/getRole.mjs
/**
* Safe Element.localName for all supported environments
* @param element
*/
function getLocalName(element) {
	var _element$localName;
	return (_element$localName = element.localName) !== null && _element$localName !== void 0 ? _element$localName : element.tagName.toLowerCase();
}
/**
*
* @param element
* @param role The role used for this element. This is specified to control whether you want to use the implicit or explicit role.
*/
function hasGlobalAriaAttributes(element, role) {
	return [
		"aria-atomic",
		"aria-busy",
		"aria-controls",
		"aria-current",
		"aria-description",
		"aria-describedby",
		"aria-details",
		"aria-dropeffect",
		"aria-flowto",
		"aria-grabbed",
		"aria-hidden",
		"aria-keyshortcuts",
		"aria-label",
		"aria-labelledby",
		"aria-live",
		"aria-owns",
		"aria-relevant",
		"aria-roledescription"
	].some(function(attributeName) {
		var _prohibitedAttributes;
		return element.hasAttribute(attributeName) && !((_prohibitedAttributes = prohibitedAttributes[role]) !== null && _prohibitedAttributes !== void 0 && _prohibitedAttributes.has(attributeName));
	});
}
function ignorePresentationalRole(element, implicitRole) {
	return hasGlobalAriaAttributes(element, implicitRole);
}
function getRole(element) {
	var explicitRole = getExplicitRole(element);
	if (explicitRole === null || presentationRoles.indexOf(explicitRole) !== -1) {
		var implicitRole = getImplicitRole(element);
		if (presentationRoles.indexOf(explicitRole || "") === -1 || ignorePresentationalRole(element, implicitRole || "")) return implicitRole;
	}
	return explicitRole;
}
function getImplicitRole(element) {
	var mappedByTag = localNameToRoleMappings[getLocalName(element)];
	if (mappedByTag !== void 0) return mappedByTag;
	switch (getLocalName(element)) {
		case "a":
		case "area":
		case "link":
			if (element.hasAttribute("href")) return "link";
			break;
		case "img":
			if (element.getAttribute("alt") === "" && !ignorePresentationalRole(element, "img")) return "presentation";
			return "img";
		case "input":
			var type = element.type;
			switch (type) {
				case "button":
				case "image":
				case "reset":
				case "submit": return "button";
				case "checkbox":
				case "radio": return type;
				case "range": return "slider";
				case "email":
				case "tel":
				case "text":
				case "url":
					if (element.hasAttribute("list")) return "combobox";
					return "textbox";
				case "search":
					if (element.hasAttribute("list")) return "combobox";
					return "searchbox";
				case "number": return "spinbutton";
				default: return null;
			}
		case "select":
			if (element.hasAttribute("multiple") || element.size > 1) return "listbox";
			return "combobox";
	}
	return null;
}
function getExplicitRole(element) {
	var role = element.getAttribute("role");
	if (role !== null) {
		var explicitRole = role.trim().split(" ")[0];
		if (explicitRole.length > 0) return explicitRole;
	}
	return null;
}
var localNameToRoleMappings, prohibitedAttributes;
var init_getRole = __esmMin((() => {
	init_util();
	localNameToRoleMappings = {
		article: "article",
		aside: "complementary",
		button: "button",
		datalist: "listbox",
		dd: "definition",
		details: "group",
		dialog: "dialog",
		dt: "term",
		fieldset: "group",
		figure: "figure",
		form: "form",
		footer: "contentinfo",
		h1: "heading",
		h2: "heading",
		h3: "heading",
		h4: "heading",
		h5: "heading",
		h6: "heading",
		header: "banner",
		hr: "separator",
		html: "document",
		legend: "legend",
		li: "listitem",
		math: "math",
		main: "main",
		menu: "list",
		nav: "navigation",
		ol: "list",
		optgroup: "group",
		option: "option",
		output: "status",
		progress: "progressbar",
		section: "region",
		summary: "button",
		table: "table",
		tbody: "rowgroup",
		textarea: "textbox",
		tfoot: "rowgroup",
		td: "cell",
		th: "columnheader",
		thead: "rowgroup",
		tr: "row",
		ul: "list"
	};
	prohibitedAttributes = {
		caption: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		code: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		deletion: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		emphasis: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		generic: /* @__PURE__ */ new Set([
			"aria-label",
			"aria-labelledby",
			"aria-roledescription"
		]),
		insertion: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		none: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		paragraph: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		presentation: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		strong: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		subscript: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"]),
		superscript: /* @__PURE__ */ new Set(["aria-label", "aria-labelledby"])
	};
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/util.mjs
function isElement(node) {
	return node !== null && node.nodeType === node.ELEMENT_NODE;
}
function isHTMLTableCaptionElement(node) {
	return isElement(node) && getLocalName(node) === "caption";
}
function isHTMLInputElement(node) {
	return isElement(node) && getLocalName(node) === "input";
}
function isHTMLOptGroupElement(node) {
	return isElement(node) && getLocalName(node) === "optgroup";
}
function isHTMLSelectElement(node) {
	return isElement(node) && getLocalName(node) === "select";
}
function isHTMLTableElement(node) {
	return isElement(node) && getLocalName(node) === "table";
}
function isHTMLTextAreaElement(node) {
	return isElement(node) && getLocalName(node) === "textarea";
}
function safeWindow(node) {
	var defaultView = (node.ownerDocument === null ? node : node.ownerDocument).defaultView;
	if (defaultView === null) throw new TypeError("no window available");
	return defaultView;
}
function isHTMLFieldSetElement(node) {
	return isElement(node) && getLocalName(node) === "fieldset";
}
function isHTMLLegendElement(node) {
	return isElement(node) && getLocalName(node) === "legend";
}
function isHTMLSlotElement(node) {
	return isElement(node) && getLocalName(node) === "slot";
}
function isSVGElement(node) {
	return isElement(node) && node.ownerSVGElement !== void 0;
}
function isSVGSVGElement(node) {
	return isElement(node) && getLocalName(node) === "svg";
}
function isSVGTitleElement(node) {
	return isSVGElement(node) && getLocalName(node) === "title";
}
/**
*
* @param {Node} node -
* @param {string} attributeName -
* @returns {Element[]} -
*/
function queryIdRefs(node, attributeName) {
	if (isElement(node) && node.hasAttribute(attributeName)) {
		var ids = node.getAttribute(attributeName).split(" ");
		var root = node.getRootNode ? node.getRootNode() : node.ownerDocument;
		return ids.map(function(id) {
			return root.getElementById(id);
		}).filter(function(element) {
			return element !== null;
		});
	}
	return [];
}
function hasAnyConcreteRoles(node, roles) {
	if (isElement(node)) return roles.indexOf(getRole(node)) !== -1;
	return false;
}
var presentationRoles;
var init_util = __esmMin((() => {
	init_getRole();
	presentationRoles = ["presentation", "none"];
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/accessible-name-and-description.mjs
/**
*  A string of characters where all carriage returns, newlines, tabs, and form-feeds are replaced with a single space, and multiple spaces are reduced to a single space. The string contains only character data; it does not contain any markup.
*/
/**
* interface for an options-bag where `window.getComputedStyle` can be mocked
*/
/**
*
* @param {string} string -
* @returns {FlatString} -
*/
function asFlatString(s) {
	return s.trim().replace(/\s\s+/g, " ");
}
/**
*
* @param node -
* @param options - These are not optional to prevent accidentally calling it without options in `computeAccessibleName`
* @returns {boolean} -
*/
function isHidden(node, getComputedStyleImplementation) {
	if (!isElement(node)) return false;
	if (node.hasAttribute("hidden") || node.getAttribute("aria-hidden") === "true") return true;
	var style = getComputedStyleImplementation(node);
	return style.getPropertyValue("display") === "none" || style.getPropertyValue("visibility") === "hidden";
}
/**
* @param {Node} node -
* @returns {boolean} - As defined in step 2E of https://w3c.github.io/accname/#mapping_additional_nd_te
*/
function isControl(node) {
	return hasAnyConcreteRoles(node, [
		"button",
		"combobox",
		"listbox",
		"textbox"
	]) || hasAbstractRole(node, "range");
}
function hasAbstractRole(node, role) {
	if (!isElement(node)) return false;
	switch (role) {
		case "range": return hasAnyConcreteRoles(node, [
			"meter",
			"progressbar",
			"scrollbar",
			"slider",
			"spinbutton"
		]);
		default: throw new TypeError("No knowledge about abstract role '".concat(role, "'. This is likely a bug :("));
	}
}
/**
* element.querySelectorAll but also considers owned tree
* @param element
* @param selectors
*/
function querySelectorAllSubtree(element, selectors) {
	var elements = arrayFrom(element.querySelectorAll(selectors));
	queryIdRefs(element, "aria-owns").forEach(function(root) {
		elements.push.apply(elements, arrayFrom(root.querySelectorAll(selectors)));
	});
	return elements;
}
function querySelectedOptions(listbox) {
	if (isHTMLSelectElement(listbox)) return listbox.selectedOptions || querySelectorAllSubtree(listbox, "[selected]");
	return querySelectorAllSubtree(listbox, "[aria-selected=\"true\"]");
}
function isMarkedPresentational(node) {
	return hasAnyConcreteRoles(node, presentationRoles);
}
/**
* Elements specifically listed in html-aam
*
* We don't need this for `label` or `legend` elements.
* Their implicit roles already allow "naming from content".
*
* sources:
*
* - https://w3c.github.io/html-aam/#table-element
*/
function isNativeHostLanguageTextAlternativeElement(node) {
	return isHTMLTableCaptionElement(node);
}
/**
* https://w3c.github.io/aria/#namefromcontent
*/
function allowsNameFromContent(node) {
	return hasAnyConcreteRoles(node, [
		"button",
		"cell",
		"checkbox",
		"columnheader",
		"gridcell",
		"heading",
		"label",
		"legend",
		"link",
		"menuitem",
		"menuitemcheckbox",
		"menuitemradio",
		"option",
		"radio",
		"row",
		"rowheader",
		"switch",
		"tab",
		"tooltip",
		"treeitem"
	]);
}
/**
* TODO https://github.com/eps1lon/dom-accessibility-api/issues/100
*/
function isDescendantOfNativeHostLanguageTextAlternativeElement(node) {
	return false;
}
function getValueOfTextbox(element) {
	if (isHTMLInputElement(element) || isHTMLTextAreaElement(element)) return element.value;
	return element.textContent || "";
}
function getTextualContent(declaration) {
	var content = declaration.getPropertyValue("content");
	if (/^["'].*["']$/.test(content)) return content.slice(1, -1);
	return "";
}
/**
* https://html.spec.whatwg.org/multipage/forms.html#category-label
* TODO: form-associated custom elements
* @param element
*/
function isLabelableElement(element) {
	var localName = getLocalName(element);
	return localName === "button" || localName === "input" && element.getAttribute("type") !== "hidden" || localName === "meter" || localName === "output" || localName === "progress" || localName === "select" || localName === "textarea";
}
/**
* > [...], then the first such descendant in tree order is the label element's labeled control.
* -- https://html.spec.whatwg.org/multipage/forms.html#labeled-control
* @param element
*/
function findLabelableElement(element) {
	if (isLabelableElement(element)) return element;
	var labelableElement = null;
	element.childNodes.forEach(function(childNode) {
		if (labelableElement === null && isElement(childNode)) {
			var descendantLabelableElement = findLabelableElement(childNode);
			if (descendantLabelableElement !== null) labelableElement = descendantLabelableElement;
		}
	});
	return labelableElement;
}
/**
* Polyfill of HTMLLabelElement.control
* https://html.spec.whatwg.org/multipage/forms.html#labeled-control
* @param label
*/
function getControlOfLabel(label) {
	if (label.control !== void 0) return label.control;
	var htmlFor = label.getAttribute("for");
	if (htmlFor !== null) return label.ownerDocument.getElementById(htmlFor);
	return findLabelableElement(label);
}
/**
* Polyfill of HTMLInputElement.labels
* https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/labels
* @param element
*/
function getLabels(element) {
	var labelsProperty = element.labels;
	if (labelsProperty === null) return labelsProperty;
	if (labelsProperty !== void 0) return arrayFrom(labelsProperty);
	if (!isLabelableElement(element)) return null;
	var document = element.ownerDocument;
	return arrayFrom(document.querySelectorAll("label")).filter(function(label) {
		return getControlOfLabel(label) === element;
	});
}
/**
* Gets the contents of a slot used for computing the accname
* @param slot
*/
function getSlotContents(slot) {
	var assignedNodes = slot.assignedNodes();
	if (assignedNodes.length === 0) return arrayFrom(slot.childNodes);
	return assignedNodes;
}
/**
* implements https://w3c.github.io/accname/#mapping_additional_nd_te
* @param root
* @param options
* @returns
*/
function computeTextAlternative(root) {
	var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
	var consultedNodes = new SetLike_default();
	var window = safeWindow(root);
	var _options$compute = options.compute, compute = _options$compute === void 0 ? "name" : _options$compute, _options$computedStyl = options.computedStyleSupportsPseudoElements, computedStyleSupportsPseudoElements = _options$computedStyl === void 0 ? options.getComputedStyle !== void 0 : _options$computedStyl, _options$getComputedS = options.getComputedStyle, getComputedStyle = _options$getComputedS === void 0 ? window.getComputedStyle.bind(window) : _options$getComputedS, _options$hidden = options.hidden, hidden = _options$hidden === void 0 ? false : _options$hidden;
	function computeMiscTextAlternative(node, context) {
		var accumulatedText = "";
		if (isElement(node) && computedStyleSupportsPseudoElements) {
			var beforeContent = getTextualContent(getComputedStyle(node, "::before"));
			accumulatedText = "".concat(beforeContent, " ").concat(accumulatedText);
		}
		(isHTMLSlotElement(node) ? getSlotContents(node) : arrayFrom(node.childNodes).concat(queryIdRefs(node, "aria-owns"))).forEach(function(child) {
			var result = computeTextAlternative(child, {
				isEmbeddedInLabel: context.isEmbeddedInLabel,
				isReferenced: false,
				recursion: true
			});
			var separator = (isElement(child) ? getComputedStyle(child).getPropertyValue("display") : "inline") !== "inline" ? " " : "";
			accumulatedText += "".concat(separator).concat(result).concat(separator);
		});
		if (isElement(node) && computedStyleSupportsPseudoElements) {
			var afterContent = getTextualContent(getComputedStyle(node, "::after"));
			accumulatedText = "".concat(accumulatedText, " ").concat(afterContent);
		}
		return accumulatedText.trim();
	}
	/**
	*
	* @param element
	* @param attributeName
	* @returns A string non-empty string or `null`
	*/
	function useAttribute(element, attributeName) {
		var attribute = element.getAttributeNode(attributeName);
		if (attribute !== null && !consultedNodes.has(attribute) && attribute.value.trim() !== "") {
			consultedNodes.add(attribute);
			return attribute.value;
		}
		return null;
	}
	function computeTooltipAttributeValue(node) {
		if (!isElement(node)) return null;
		return useAttribute(node, "title");
	}
	function computeElementTextAlternative(node) {
		if (!isElement(node)) return null;
		if (isHTMLFieldSetElement(node)) {
			consultedNodes.add(node);
			var children = arrayFrom(node.childNodes);
			for (var i = 0; i < children.length; i += 1) {
				var child = children[i];
				if (isHTMLLegendElement(child)) return computeTextAlternative(child, {
					isEmbeddedInLabel: false,
					isReferenced: false,
					recursion: false
				});
			}
		} else if (isHTMLTableElement(node)) {
			consultedNodes.add(node);
			var _children = arrayFrom(node.childNodes);
			for (var _i = 0; _i < _children.length; _i += 1) {
				var _child = _children[_i];
				if (isHTMLTableCaptionElement(_child)) return computeTextAlternative(_child, {
					isEmbeddedInLabel: false,
					isReferenced: false,
					recursion: false
				});
			}
		} else if (isSVGSVGElement(node)) {
			consultedNodes.add(node);
			var _children2 = arrayFrom(node.childNodes);
			for (var _i2 = 0; _i2 < _children2.length; _i2 += 1) {
				var _child2 = _children2[_i2];
				if (isSVGTitleElement(_child2)) return _child2.textContent;
			}
			return null;
		} else if (getLocalName(node) === "img" || getLocalName(node) === "area") {
			var nameFromAlt = useAttribute(node, "alt");
			if (nameFromAlt !== null) return nameFromAlt;
		} else if (isHTMLOptGroupElement(node)) {
			var nameFromLabel = useAttribute(node, "label");
			if (nameFromLabel !== null) return nameFromLabel;
		}
		if (isHTMLInputElement(node) && (node.type === "button" || node.type === "submit" || node.type === "reset")) {
			var nameFromValue = useAttribute(node, "value");
			if (nameFromValue !== null) return nameFromValue;
			if (node.type === "submit") return "Submit";
			if (node.type === "reset") return "Reset";
		}
		var labels = getLabels(node);
		if (labels !== null && labels.length !== 0) {
			consultedNodes.add(node);
			return arrayFrom(labels).map(function(element) {
				return computeTextAlternative(element, {
					isEmbeddedInLabel: true,
					isReferenced: false,
					recursion: true
				});
			}).filter(function(label) {
				return label.length > 0;
			}).join(" ");
		}
		if (isHTMLInputElement(node) && node.type === "image") {
			var _nameFromAlt = useAttribute(node, "alt");
			if (_nameFromAlt !== null) return _nameFromAlt;
			var nameFromTitle = useAttribute(node, "title");
			if (nameFromTitle !== null) return nameFromTitle;
			return "Submit Query";
		}
		if (hasAnyConcreteRoles(node, ["button"])) {
			var nameFromSubTree = computeMiscTextAlternative(node, {
				isEmbeddedInLabel: false,
				isReferenced: false
			});
			if (nameFromSubTree !== "") return nameFromSubTree;
		}
		return null;
	}
	function computeTextAlternative(current, context) {
		if (consultedNodes.has(current)) return "";
		if (!hidden && isHidden(current, getComputedStyle) && !context.isReferenced) {
			consultedNodes.add(current);
			return "";
		}
		var labelAttributeNode = isElement(current) ? current.getAttributeNode("aria-labelledby") : null;
		var labelElements = labelAttributeNode !== null && !consultedNodes.has(labelAttributeNode) ? queryIdRefs(current, "aria-labelledby") : [];
		if (compute === "name" && !context.isReferenced && labelElements.length > 0) {
			consultedNodes.add(labelAttributeNode);
			return labelElements.map(function(element) {
				return computeTextAlternative(element, {
					isEmbeddedInLabel: context.isEmbeddedInLabel,
					isReferenced: true,
					recursion: false
				});
			}).join(" ");
		}
		var skipToStep2E = context.recursion && isControl(current) && compute === "name";
		if (!skipToStep2E) {
			var ariaLabel = (isElement(current) && current.getAttribute("aria-label") || "").trim();
			if (ariaLabel !== "" && compute === "name") {
				consultedNodes.add(current);
				return ariaLabel;
			}
			if (!isMarkedPresentational(current)) {
				var elementTextAlternative = computeElementTextAlternative(current);
				if (elementTextAlternative !== null) {
					consultedNodes.add(current);
					return elementTextAlternative;
				}
			}
		}
		if (hasAnyConcreteRoles(current, ["menu"])) {
			consultedNodes.add(current);
			return "";
		}
		if (skipToStep2E || context.isEmbeddedInLabel || context.isReferenced) {
			if (hasAnyConcreteRoles(current, ["combobox", "listbox"])) {
				consultedNodes.add(current);
				var selectedOptions = querySelectedOptions(current);
				if (selectedOptions.length === 0) return isHTMLInputElement(current) ? current.value : "";
				return arrayFrom(selectedOptions).map(function(selectedOption) {
					return computeTextAlternative(selectedOption, {
						isEmbeddedInLabel: context.isEmbeddedInLabel,
						isReferenced: false,
						recursion: true
					});
				}).join(" ");
			}
			if (hasAbstractRole(current, "range")) {
				consultedNodes.add(current);
				if (current.hasAttribute("aria-valuetext")) return current.getAttribute("aria-valuetext");
				if (current.hasAttribute("aria-valuenow")) return current.getAttribute("aria-valuenow");
				return current.getAttribute("value") || "";
			}
			if (hasAnyConcreteRoles(current, ["textbox"])) {
				consultedNodes.add(current);
				return getValueOfTextbox(current);
			}
		}
		if (allowsNameFromContent(current) || isElement(current) && context.isReferenced || isNativeHostLanguageTextAlternativeElement(current) || isDescendantOfNativeHostLanguageTextAlternativeElement(current)) {
			var accumulatedText2F = computeMiscTextAlternative(current, {
				isEmbeddedInLabel: context.isEmbeddedInLabel,
				isReferenced: false
			});
			if (accumulatedText2F !== "") {
				consultedNodes.add(current);
				return accumulatedText2F;
			}
		}
		if (current.nodeType === current.TEXT_NODE) {
			consultedNodes.add(current);
			return current.textContent || "";
		}
		if (context.recursion) {
			consultedNodes.add(current);
			return computeMiscTextAlternative(current, {
				isEmbeddedInLabel: context.isEmbeddedInLabel,
				isReferenced: false
			});
		}
		var tooltipAttributeValue = computeTooltipAttributeValue(current);
		if (tooltipAttributeValue !== null) {
			consultedNodes.add(current);
			return tooltipAttributeValue;
		}
		consultedNodes.add(current);
		return "";
	}
	return asFlatString(computeTextAlternative(root, {
		isEmbeddedInLabel: false,
		isReferenced: compute === "description",
		recursion: false
	}));
}
var init_accessible_name_and_description = __esmMin((() => {
	init_array_from();
	init_SetLike();
	init_util();
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/accessible-description.mjs
function _typeof(o) {
	"@babel/helpers - typeof";
	return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof(o);
}
function ownKeys(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
			_defineProperty(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _defineProperty(obj, key, value) {
	key = _toPropertyKey(key);
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
function _toPropertyKey(arg) {
	var key = _toPrimitive(arg, "string");
	return _typeof(key) === "symbol" ? key : String(key);
}
function _toPrimitive(input, hint) {
	if (_typeof(input) !== "object" || input === null) return input;
	var prim = input[Symbol.toPrimitive];
	if (prim !== void 0) {
		var res = prim.call(input, hint || "default");
		if (_typeof(res) !== "object") return res;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return (hint === "string" ? String : Number)(input);
}
/**
* @param root
* @param options
* @returns
*/
function computeAccessibleDescription(root) {
	var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
	var description = queryIdRefs(root, "aria-describedby").map(function(element) {
		return computeTextAlternative(element, _objectSpread(_objectSpread({}, options), {}, { compute: "description" }));
	}).join(" ");
	if (description === "") {
		var ariaDescription = root.getAttribute("aria-description");
		description = ariaDescription === null ? "" : ariaDescription;
	}
	if (description === "") {
		var title = root.getAttribute("title");
		description = title === null ? "" : title;
	}
	return description;
}
var init_accessible_description = __esmMin((() => {
	init_accessible_name_and_description();
	init_util();
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/accessible-name.mjs
/**
* https://w3c.github.io/aria/#namefromprohibited
*/
function prohibitsNaming(node) {
	return hasAnyConcreteRoles(node, [
		"caption",
		"code",
		"deletion",
		"emphasis",
		"generic",
		"insertion",
		"none",
		"paragraph",
		"presentation",
		"strong",
		"subscript",
		"superscript"
	]);
}
/**
* implements https://w3c.github.io/accname/#mapping_additional_nd_name
* @param root
* @param options
* @returns
*/
function computeAccessibleName(root) {
	var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
	if (prohibitsNaming(root)) return "";
	return computeTextAlternative(root, options);
}
var init_accessible_name = __esmMin((() => {
	init_accessible_name_and_description();
	init_util();
}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/is-inaccessible.mjs
var init_is_inaccessible = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/dom-accessibility-api/dist/index.mjs
var init_dist$1 = __esmMin((() => {
	init_accessible_description();
	init_accessible_name();
	init_getRole();
	init_is_inaccessible();
}));
//#endregion
//#region ../../node_modules/lz-string/libs/lz-string.js
var require_lz_string = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var LZString = (function() {
		var f = String.fromCharCode;
		var keyStrBase64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
		var keyStrUriSafe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$";
		var baseReverseDic = {};
		function getBaseValue(alphabet, character) {
			if (!baseReverseDic[alphabet]) {
				baseReverseDic[alphabet] = {};
				for (var i = 0; i < alphabet.length; i++) baseReverseDic[alphabet][alphabet.charAt(i)] = i;
			}
			return baseReverseDic[alphabet][character];
		}
		var LZString = {
			compressToBase64: function(input) {
				if (input == null) return "";
				var res = LZString._compress(input, 6, function(a) {
					return keyStrBase64.charAt(a);
				});
				switch (res.length % 4) {
					default:
					case 0: return res;
					case 1: return res + "===";
					case 2: return res + "==";
					case 3: return res + "=";
				}
			},
			decompressFromBase64: function(input) {
				if (input == null) return "";
				if (input == "") return null;
				return LZString._decompress(input.length, 32, function(index) {
					return getBaseValue(keyStrBase64, input.charAt(index));
				});
			},
			compressToUTF16: function(input) {
				if (input == null) return "";
				return LZString._compress(input, 15, function(a) {
					return f(a + 32);
				}) + " ";
			},
			decompressFromUTF16: function(compressed) {
				if (compressed == null) return "";
				if (compressed == "") return null;
				return LZString._decompress(compressed.length, 16384, function(index) {
					return compressed.charCodeAt(index) - 32;
				});
			},
			compressToUint8Array: function(uncompressed) {
				var compressed = LZString.compress(uncompressed);
				var buf = new Uint8Array(compressed.length * 2);
				for (var i = 0, TotalLen = compressed.length; i < TotalLen; i++) {
					var current_value = compressed.charCodeAt(i);
					buf[i * 2] = current_value >>> 8;
					buf[i * 2 + 1] = current_value % 256;
				}
				return buf;
			},
			decompressFromUint8Array: function(compressed) {
				if (compressed === null || compressed === void 0) return LZString.decompress(compressed);
				else {
					var buf = new Array(compressed.length / 2);
					for (var i = 0, TotalLen = buf.length; i < TotalLen; i++) buf[i] = compressed[i * 2] * 256 + compressed[i * 2 + 1];
					var result = [];
					buf.forEach(function(c) {
						result.push(f(c));
					});
					return LZString.decompress(result.join(""));
				}
			},
			compressToEncodedURIComponent: function(input) {
				if (input == null) return "";
				return LZString._compress(input, 6, function(a) {
					return keyStrUriSafe.charAt(a);
				});
			},
			decompressFromEncodedURIComponent: function(input) {
				if (input == null) return "";
				if (input == "") return null;
				input = input.replace(/ /g, "+");
				return LZString._decompress(input.length, 32, function(index) {
					return getBaseValue(keyStrUriSafe, input.charAt(index));
				});
			},
			compress: function(uncompressed) {
				return LZString._compress(uncompressed, 16, function(a) {
					return f(a);
				});
			},
			_compress: function(uncompressed, bitsPerChar, getCharFromInt) {
				if (uncompressed == null) return "";
				var i, value, context_dictionary = {}, context_dictionaryToCreate = {}, context_c = "", context_wc = "", context_w = "", context_enlargeIn = 2, context_dictSize = 3, context_numBits = 2, context_data = [], context_data_val = 0, context_data_position = 0, ii;
				for (ii = 0; ii < uncompressed.length; ii += 1) {
					context_c = uncompressed.charAt(ii);
					if (!Object.prototype.hasOwnProperty.call(context_dictionary, context_c)) {
						context_dictionary[context_c] = context_dictSize++;
						context_dictionaryToCreate[context_c] = true;
					}
					context_wc = context_w + context_c;
					if (Object.prototype.hasOwnProperty.call(context_dictionary, context_wc)) context_w = context_wc;
					else {
						if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate, context_w)) {
							if (context_w.charCodeAt(0) < 256) {
								for (i = 0; i < context_numBits; i++) {
									context_data_val = context_data_val << 1;
									if (context_data_position == bitsPerChar - 1) {
										context_data_position = 0;
										context_data.push(getCharFromInt(context_data_val));
										context_data_val = 0;
									} else context_data_position++;
								}
								value = context_w.charCodeAt(0);
								for (i = 0; i < 8; i++) {
									context_data_val = context_data_val << 1 | value & 1;
									if (context_data_position == bitsPerChar - 1) {
										context_data_position = 0;
										context_data.push(getCharFromInt(context_data_val));
										context_data_val = 0;
									} else context_data_position++;
									value = value >> 1;
								}
							} else {
								value = 1;
								for (i = 0; i < context_numBits; i++) {
									context_data_val = context_data_val << 1 | value;
									if (context_data_position == bitsPerChar - 1) {
										context_data_position = 0;
										context_data.push(getCharFromInt(context_data_val));
										context_data_val = 0;
									} else context_data_position++;
									value = 0;
								}
								value = context_w.charCodeAt(0);
								for (i = 0; i < 16; i++) {
									context_data_val = context_data_val << 1 | value & 1;
									if (context_data_position == bitsPerChar - 1) {
										context_data_position = 0;
										context_data.push(getCharFromInt(context_data_val));
										context_data_val = 0;
									} else context_data_position++;
									value = value >> 1;
								}
							}
							context_enlargeIn--;
							if (context_enlargeIn == 0) {
								context_enlargeIn = Math.pow(2, context_numBits);
								context_numBits++;
							}
							delete context_dictionaryToCreate[context_w];
						} else {
							value = context_dictionary[context_w];
							for (i = 0; i < context_numBits; i++) {
								context_data_val = context_data_val << 1 | value & 1;
								if (context_data_position == bitsPerChar - 1) {
									context_data_position = 0;
									context_data.push(getCharFromInt(context_data_val));
									context_data_val = 0;
								} else context_data_position++;
								value = value >> 1;
							}
						}
						context_enlargeIn--;
						if (context_enlargeIn == 0) {
							context_enlargeIn = Math.pow(2, context_numBits);
							context_numBits++;
						}
						context_dictionary[context_wc] = context_dictSize++;
						context_w = String(context_c);
					}
				}
				if (context_w !== "") {
					if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate, context_w)) {
						if (context_w.charCodeAt(0) < 256) {
							for (i = 0; i < context_numBits; i++) {
								context_data_val = context_data_val << 1;
								if (context_data_position == bitsPerChar - 1) {
									context_data_position = 0;
									context_data.push(getCharFromInt(context_data_val));
									context_data_val = 0;
								} else context_data_position++;
							}
							value = context_w.charCodeAt(0);
							for (i = 0; i < 8; i++) {
								context_data_val = context_data_val << 1 | value & 1;
								if (context_data_position == bitsPerChar - 1) {
									context_data_position = 0;
									context_data.push(getCharFromInt(context_data_val));
									context_data_val = 0;
								} else context_data_position++;
								value = value >> 1;
							}
						} else {
							value = 1;
							for (i = 0; i < context_numBits; i++) {
								context_data_val = context_data_val << 1 | value;
								if (context_data_position == bitsPerChar - 1) {
									context_data_position = 0;
									context_data.push(getCharFromInt(context_data_val));
									context_data_val = 0;
								} else context_data_position++;
								value = 0;
							}
							value = context_w.charCodeAt(0);
							for (i = 0; i < 16; i++) {
								context_data_val = context_data_val << 1 | value & 1;
								if (context_data_position == bitsPerChar - 1) {
									context_data_position = 0;
									context_data.push(getCharFromInt(context_data_val));
									context_data_val = 0;
								} else context_data_position++;
								value = value >> 1;
							}
						}
						context_enlargeIn--;
						if (context_enlargeIn == 0) {
							context_enlargeIn = Math.pow(2, context_numBits);
							context_numBits++;
						}
						delete context_dictionaryToCreate[context_w];
					} else {
						value = context_dictionary[context_w];
						for (i = 0; i < context_numBits; i++) {
							context_data_val = context_data_val << 1 | value & 1;
							if (context_data_position == bitsPerChar - 1) {
								context_data_position = 0;
								context_data.push(getCharFromInt(context_data_val));
								context_data_val = 0;
							} else context_data_position++;
							value = value >> 1;
						}
					}
					context_enlargeIn--;
					if (context_enlargeIn == 0) {
						context_enlargeIn = Math.pow(2, context_numBits);
						context_numBits++;
					}
				}
				value = 2;
				for (i = 0; i < context_numBits; i++) {
					context_data_val = context_data_val << 1 | value & 1;
					if (context_data_position == bitsPerChar - 1) {
						context_data_position = 0;
						context_data.push(getCharFromInt(context_data_val));
						context_data_val = 0;
					} else context_data_position++;
					value = value >> 1;
				}
				while (true) {
					context_data_val = context_data_val << 1;
					if (context_data_position == bitsPerChar - 1) {
						context_data.push(getCharFromInt(context_data_val));
						break;
					} else context_data_position++;
				}
				return context_data.join("");
			},
			decompress: function(compressed) {
				if (compressed == null) return "";
				if (compressed == "") return null;
				return LZString._decompress(compressed.length, 32768, function(index) {
					return compressed.charCodeAt(index);
				});
			},
			_decompress: function(length, resetValue, getNextValue) {
				var dictionary = [], enlargeIn = 4, dictSize = 4, numBits = 3, entry = "", result = [], i, w, bits, resb, maxpower, power, c, data = {
					val: getNextValue(0),
					position: resetValue,
					index: 1
				};
				for (i = 0; i < 3; i += 1) dictionary[i] = i;
				bits = 0;
				maxpower = Math.pow(2, 2);
				power = 1;
				while (power != maxpower) {
					resb = data.val & data.position;
					data.position >>= 1;
					if (data.position == 0) {
						data.position = resetValue;
						data.val = getNextValue(data.index++);
					}
					bits |= (resb > 0 ? 1 : 0) * power;
					power <<= 1;
				}
				switch (bits) {
					case 0:
						bits = 0;
						maxpower = Math.pow(2, 8);
						power = 1;
						while (power != maxpower) {
							resb = data.val & data.position;
							data.position >>= 1;
							if (data.position == 0) {
								data.position = resetValue;
								data.val = getNextValue(data.index++);
							}
							bits |= (resb > 0 ? 1 : 0) * power;
							power <<= 1;
						}
						c = f(bits);
						break;
					case 1:
						bits = 0;
						maxpower = Math.pow(2, 16);
						power = 1;
						while (power != maxpower) {
							resb = data.val & data.position;
							data.position >>= 1;
							if (data.position == 0) {
								data.position = resetValue;
								data.val = getNextValue(data.index++);
							}
							bits |= (resb > 0 ? 1 : 0) * power;
							power <<= 1;
						}
						c = f(bits);
						break;
					case 2: return "";
				}
				dictionary[3] = c;
				w = c;
				result.push(c);
				while (true) {
					if (data.index > length) return "";
					bits = 0;
					maxpower = Math.pow(2, numBits);
					power = 1;
					while (power != maxpower) {
						resb = data.val & data.position;
						data.position >>= 1;
						if (data.position == 0) {
							data.position = resetValue;
							data.val = getNextValue(data.index++);
						}
						bits |= (resb > 0 ? 1 : 0) * power;
						power <<= 1;
					}
					switch (c = bits) {
						case 0:
							bits = 0;
							maxpower = Math.pow(2, 8);
							power = 1;
							while (power != maxpower) {
								resb = data.val & data.position;
								data.position >>= 1;
								if (data.position == 0) {
									data.position = resetValue;
									data.val = getNextValue(data.index++);
								}
								bits |= (resb > 0 ? 1 : 0) * power;
								power <<= 1;
							}
							dictionary[dictSize++] = f(bits);
							c = dictSize - 1;
							enlargeIn--;
							break;
						case 1:
							bits = 0;
							maxpower = Math.pow(2, 16);
							power = 1;
							while (power != maxpower) {
								resb = data.val & data.position;
								data.position >>= 1;
								if (data.position == 0) {
									data.position = resetValue;
									data.val = getNextValue(data.index++);
								}
								bits |= (resb > 0 ? 1 : 0) * power;
								power <<= 1;
							}
							dictionary[dictSize++] = f(bits);
							c = dictSize - 1;
							enlargeIn--;
							break;
						case 2: return result.join("");
					}
					if (enlargeIn == 0) {
						enlargeIn = Math.pow(2, numBits);
						numBits++;
					}
					if (dictionary[c]) entry = dictionary[c];
					else if (c === dictSize) entry = w + w.charAt(0);
					else return null;
					result.push(entry);
					dictionary[dictSize++] = w + entry.charAt(0);
					enlargeIn--;
					w = entry;
					if (enlargeIn == 0) {
						enlargeIn = Math.pow(2, numBits);
						numBits++;
					}
				}
			}
		};
		return LZString;
	})();
	if (typeof define === "function" && define.amd) define(function() {
		return LZString;
	});
	else if (typeof module !== "undefined" && module != null) module.exports = LZString;
	else if (typeof angular !== "undefined" && angular != null) angular.module("LZString", []).factory("LZString", function() {
		return LZString;
	});
}));
//#endregion
//#region ../../node_modules/min-indent/index.js
var require_min_indent = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = (string) => {
		const match = string.match(/^[ \t]*(?=\S)/gm);
		if (!match) return 0;
		return match.reduce((r, a) => Math.min(r, a.length), Infinity);
	};
}));
//#endregion
//#region ../../node_modules/strip-indent/index.js
var require_strip_indent = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const minIndent = require_min_indent();
	module.exports = (string) => {
		const indent = minIndent(string);
		if (indent === 0) return string;
		const regex = new RegExp(`^[ \\t]{${indent}}`, "gm");
		return string.replace(regex, "");
	};
}));
//#endregion
//#region ../../node_modules/indent-string/index.js
var require_indent_string = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = (string, count = 1, options) => {
		options = {
			indent: " ",
			includeEmptyLines: false,
			...options
		};
		if (typeof string !== "string") throw new TypeError(`Expected \`input\` to be a \`string\`, got \`${typeof string}\``);
		if (typeof count !== "number") throw new TypeError(`Expected \`count\` to be a \`number\`, got \`${typeof count}\``);
		if (typeof options.indent !== "string") throw new TypeError(`Expected \`options.indent\` to be a \`string\`, got \`${typeof options.indent}\``);
		if (count === 0) return string;
		const regex = options.includeEmptyLines ? /^/gm : /^(?!\s*$)/gm;
		return string.replace(regex, options.indent.repeat(count));
	};
}));
//#endregion
//#region ../../node_modules/redent/index.js
var require_redent = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	const stripIndent = require_strip_indent();
	const indentString = require_indent_string();
	module.exports = (string, count = 0, options) => indentString(stripIndent(string), count, options);
}));
//#endregion
//#region ../../node_modules/css.escape/css.escape.js
var require_css_escape = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/*! https://mths.be/cssescape v1.5.1 by @mathias | MIT license */
	(function(root, factory) {
		if (typeof exports == "object") module.exports = factory(root);
		else if (typeof define == "function" && define.amd) define([], factory.bind(root, root));
		else factory(root);
	})(typeof global != "undefined" ? global : exports, function(root) {
		if (root.CSS && root.CSS.escape) return root.CSS.escape;
		var cssEscape = function(value) {
			if (arguments.length == 0) throw new TypeError("`CSS.escape` requires an argument.");
			var string = String(value);
			var length = string.length;
			var index = -1;
			var codeUnit;
			var result = "";
			var firstCodeUnit = string.charCodeAt(0);
			while (++index < length) {
				codeUnit = string.charCodeAt(index);
				if (codeUnit == 0) {
					result += "�";
					continue;
				}
				if (codeUnit >= 1 && codeUnit <= 31 || codeUnit == 127 || index == 0 && codeUnit >= 48 && codeUnit <= 57 || index == 1 && codeUnit >= 48 && codeUnit <= 57 && firstCodeUnit == 45) {
					result += "\\" + codeUnit.toString(16) + " ";
					continue;
				}
				if (index == 0 && length == 1 && codeUnit == 45) {
					result += "\\" + string.charAt(index);
					continue;
				}
				if (codeUnit >= 128 || codeUnit == 45 || codeUnit == 95 || codeUnit >= 48 && codeUnit <= 57 || codeUnit >= 65 && codeUnit <= 90 || codeUnit >= 97 && codeUnit <= 122) {
					result += string.charAt(index);
					continue;
				}
				result += "\\" + string.charAt(index);
			}
			return result;
		};
		if (!root.CSS) root.CSS = {};
		root.CSS.escape = cssEscape;
		return cssEscape;
	});
}));
//#endregion
//#region ../../node_modules/nanoid/index.browser.js
var nanoid;
var init_index_browser = __esmMin((() => {
	nanoid = (size = 21) => crypto.getRandomValues(new Uint8Array(size)).reduce((id, byte) => {
		byte &= 63;
		if (byte < 36) id += byte.toString(36);
		else if (byte < 62) id += (byte - 26).toString(36).toUpperCase();
		else if (byte > 62) id += "-";
		else id += "_";
		return id;
	}, "");
}));
//#endregion
//#region ../../node_modules/valibot/dist/index.mjs
/**
* Returns the global configuration.
*
* @param config The config to merge.
*
* @returns The configuration.
*/
/* @__NO_SIDE_EFFECTS__ */
function getGlobalConfig(config$1) {
	if (!config$1 && !store$4) return DEFAULT_CONFIG;
	return {
		lang: config$1?.lang ?? store$4?.lang,
		message: config$1?.message,
		abortEarly: config$1?.abortEarly ?? store$4?.abortEarly,
		abortPipeEarly: config$1?.abortPipeEarly ?? store$4?.abortPipeEarly
	};
}
/**
* Returns a global error message.
*
* @param lang The language of the message.
*
* @returns The error message.
*/
/* @__NO_SIDE_EFFECTS__ */
function getGlobalMessage(lang) {
	return store$3?.get(lang);
}
/**
* Returns a schema error message.
*
* @param lang The language of the message.
*
* @returns The error message.
*/
/* @__NO_SIDE_EFFECTS__ */
function getSchemaMessage(lang) {
	return store$2?.get(lang);
}
/**
* Returns a specific error message.
*
* @param reference The identifier reference.
* @param lang The language of the message.
*
* @returns The error message.
*/
/* @__NO_SIDE_EFFECTS__ */
function getSpecificMessage(reference, lang) {
	return store$1?.get(reference)?.get(lang);
}
/**
* Stringifies an unknown input to a literal or type string.
*
* @param input The unknown input.
*
* @returns A literal or type string.
*
* @internal
*/
/* @__NO_SIDE_EFFECTS__ */
function _stringify(input) {
	const type = typeof input;
	if (type === "string") return `"${input}"`;
	if (type === "number" || type === "bigint" || type === "boolean") return `${input}`;
	if (type === "object" || type === "function") return (input && Object.getPrototypeOf(input)?.constructor?.name) ?? "null";
	return type;
}
/**
* Adds an issue to the dataset.
*
* @param context The issue context.
* @param label The issue label.
* @param dataset The input dataset.
* @param config The configuration.
* @param other The optional props.
*
* @internal
*/
function _addIssue(context, label, dataset, config$1, other) {
	const input = other && "input" in other ? other.input : dataset.value;
	const expected = other?.expected ?? context.expects ?? null;
	const received = other?.received ?? /* @__PURE__ */ _stringify(input);
	const issue = {
		kind: context.kind,
		type: context.type,
		input,
		expected,
		received,
		message: `Invalid ${label}: ${expected ? `Expected ${expected} but r` : "R"}eceived ${received}`,
		requirement: context.requirement,
		path: other?.path,
		issues: other?.issues,
		lang: config$1.lang,
		abortEarly: config$1.abortEarly,
		abortPipeEarly: config$1.abortPipeEarly
	};
	const isSchema = context.kind === "schema";
	const message$1 = other?.message ?? context.message ?? /* @__PURE__ */ getSpecificMessage(context.reference, issue.lang) ?? (isSchema ? /* @__PURE__ */ getSchemaMessage(issue.lang) : null) ?? config$1.message ?? /* @__PURE__ */ getGlobalMessage(issue.lang);
	if (message$1 !== void 0) issue.message = typeof message$1 === "function" ? message$1(issue) : message$1;
	if (isSchema) dataset.typed = false;
	if (dataset.issues) dataset.issues.push(issue);
	else dataset.issues = [issue];
}
/**
* Returns the Standard Schema properties.
*
* @param context The schema context.
*
* @returns The Standard Schema properties.
*/
/* @__NO_SIDE_EFFECTS__ */
function _getStandardProps(context) {
	let cached = _standardCache.get(context);
	if (!cached) {
		cached = {
			version: 1,
			vendor: "valibot",
			validate(value$1) {
				return context["~run"]({ value: value$1 }, /* @__PURE__ */ getGlobalConfig());
			}
		};
		_standardCache.set(context, cached);
	}
	return cached;
}
/**
* Disallows inherited object properties and prevents object prototype
* pollution by disallowing certain keys.
*
* @param object The object to check.
* @param key The key to check.
*
* @returns Whether the key is allowed.
*
* @internal
*/
/* @__NO_SIDE_EFFECTS__ */
function _isValidObjectKey(object$1, key) {
	return Object.prototype.hasOwnProperty.call(object$1, key) && key !== "__proto__" && key !== "prototype" && key !== "constructor";
}
/**
* Joins multiple `expects` values with the given separator.
*
* @param values The `expects` values.
* @param separator The separator.
*
* @returns The joined `expects` property.
*
* @internal
*/
/* @__NO_SIDE_EFFECTS__ */
function _joinExpects(values$1, separator) {
	const list = [...new Set(values$1)];
	if (list.length > 1) return `(${list.join(` ${separator} `)})`;
	return list[0] ?? "never";
}
/* @__NO_SIDE_EFFECTS__ */
function check(requirement, message$1) {
	return {
		kind: "validation",
		type: "check",
		reference: check,
		async: false,
		expects: null,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement(dataset.value)) _addIssue(this, "input", dataset, config$1);
			return dataset;
		}
	};
}
/**
* Creates a description metadata action.
*
* @param description_ The description text.
*
* @returns A description action.
*/
/* @__NO_SIDE_EFFECTS__ */
function description(description_) {
	return {
		kind: "metadata",
		type: "description",
		reference: description,
		description: description_
	};
}
/* @__NO_SIDE_EFFECTS__ */
function minLength(requirement, message$1) {
	return {
		kind: "validation",
		type: "min_length",
		reference: minLength,
		async: false,
		expects: `>=${requirement}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && dataset.value.length < this.requirement) _addIssue(this, "length", dataset, config$1, { received: `${dataset.value.length}` });
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function minValue(requirement, message$1) {
	return {
		kind: "validation",
		type: "min_value",
		reference: minValue,
		async: false,
		expects: `>=${requirement instanceof Date ? requirement.toJSON() : /* @__PURE__ */ _stringify(requirement)}`,
		requirement,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !(dataset.value >= this.requirement)) _addIssue(this, "value", dataset, config$1, { received: dataset.value instanceof Date ? dataset.value.toJSON() : /* @__PURE__ */ _stringify(dataset.value) });
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function safeInteger(message$1) {
	return {
		kind: "validation",
		type: "safe_integer",
		reference: safeInteger,
		async: false,
		expects: null,
		requirement: Number.isSafeInteger,
		message: message$1,
		"~run"(dataset, config$1) {
			if (dataset.typed && !this.requirement(dataset.value)) _addIssue(this, "safe integer", dataset, config$1);
			return dataset;
		}
	};
}
/**
* Returns the fallback value of the schema.
*
* @param schema The schema to get it from.
* @param dataset The output dataset if available.
* @param config The config if available.
*
* @returns The fallback value.
*/
/* @__NO_SIDE_EFFECTS__ */
function getFallback(schema, dataset, config$1) {
	return typeof schema.fallback === "function" ? schema.fallback(dataset, config$1) : schema.fallback;
}
/**
* Returns the default value of the schema.
*
* @param schema The schema to get it from.
* @param dataset The input dataset if available.
* @param config The config if available.
*
* @returns The default value.
*/
/* @__NO_SIDE_EFFECTS__ */
function getDefault(schema, dataset, config$1) {
	return typeof schema.default === "function" ? schema.default(dataset, config$1) : schema.default;
}
/* @__NO_SIDE_EFFECTS__ */
function array(item, message$1) {
	return {
		kind: "schema",
		type: "array",
		reference: array,
		expects: "Array",
		async: false,
		item,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (Array.isArray(input)) {
				dataset.typed = true;
				dataset.value = [];
				for (let key = 0; key < input.length; key++) {
					const value$1 = input[key];
					const itemDataset = this.item["~run"]({ value: value$1 }, config$1);
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function custom(check$1, message$1) {
	return {
		kind: "schema",
		type: "custom",
		reference: custom,
		expects: "unknown",
		async: false,
		check: check$1,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			if (this.check(dataset.value)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function literal(literal_, message$1) {
	return {
		kind: "schema",
		type: "literal",
		reference: literal,
		expects: /* @__PURE__ */ _stringify(literal_),
		async: false,
		literal: literal_,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			if (dataset.value === this.literal) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function looseObject(entries$1, message$1) {
	return {
		kind: "schema",
		type: "loose_object",
		reference: looseObject,
		expects: "Object",
		async: false,
		entries: entries$1,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				for (const key in this.entries) {
					const valueSchema = this.entries[key];
					if (key in input || (valueSchema.type === "exact_optional" || valueSchema.type === "optional" || valueSchema.type === "nullish") && valueSchema.default !== void 0) {
						const value$1 = key in input ? input[key] : /* @__PURE__ */ getDefault(valueSchema);
						const valueDataset = valueSchema["~run"]({ value: value$1 }, config$1);
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key,
								value: value$1
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!valueDataset.typed) dataset.typed = false;
						dataset.value[key] = valueDataset.value;
					} else if (valueSchema.fallback !== void 0) dataset.value[key] = /* @__PURE__ */ getFallback(valueSchema);
					else if (valueSchema.type !== "exact_optional" && valueSchema.type !== "optional" && valueSchema.type !== "nullish") {
						_addIssue(this, "key", dataset, config$1, {
							input: void 0,
							expected: `"${key}"`,
							path: [{
								type: "object",
								origin: "key",
								input,
								key,
								value: input[key]
							}]
						});
						if (config$1.abortEarly) break;
					}
				}
				if (!dataset.issues || !config$1.abortEarly) {
					for (const key in input) if (/* @__PURE__ */ _isValidObjectKey(input, key) && !(key in this.entries)) dataset.value[key] = input[key];
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function number(message$1) {
	return {
		kind: "schema",
		type: "number",
		reference: number,
		expects: "number",
		async: false,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			if (typeof dataset.value === "number" && !isNaN(dataset.value)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function object(entries$1, message$1) {
	return {
		kind: "schema",
		type: "object",
		reference: object,
		expects: "Object",
		async: false,
		entries: entries$1,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				for (const key in this.entries) {
					const valueSchema = this.entries[key];
					if (key in input || (valueSchema.type === "exact_optional" || valueSchema.type === "optional" || valueSchema.type === "nullish") && valueSchema.default !== void 0) {
						const value$1 = key in input ? input[key] : /* @__PURE__ */ getDefault(valueSchema);
						const valueDataset = valueSchema["~run"]({ value: value$1 }, config$1);
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key,
								value: value$1
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!valueDataset.typed) dataset.typed = false;
						dataset.value[key] = valueDataset.value;
					} else if (valueSchema.fallback !== void 0) dataset.value[key] = /* @__PURE__ */ getFallback(valueSchema);
					else if (valueSchema.type !== "exact_optional" && valueSchema.type !== "optional" && valueSchema.type !== "nullish") {
						_addIssue(this, "key", dataset, config$1, {
							input: void 0,
							expected: `"${key}"`,
							path: [{
								type: "object",
								origin: "key",
								input,
								key,
								value: input[key]
							}]
						});
						if (config$1.abortEarly) break;
					}
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function optional(wrapped, default_) {
	return {
		kind: "schema",
		type: "optional",
		reference: optional,
		expects: `(${wrapped.expects} | undefined)`,
		async: false,
		wrapped,
		default: default_,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			if (dataset.value === void 0) {
				if (this.default !== void 0) dataset.value = /* @__PURE__ */ getDefault(this, dataset, config$1);
				if (dataset.value === void 0) {
					dataset.typed = true;
					return dataset;
				}
			}
			return this.wrapped["~run"](dataset, config$1);
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function picklist(options, message$1) {
	return {
		kind: "schema",
		type: "picklist",
		reference: picklist,
		expects: /* @__PURE__ */ _joinExpects(options.map(_stringify), "|"),
		async: false,
		options,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			if (this.options.includes(dataset.value)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function record(key, value$1, message$1) {
	return {
		kind: "schema",
		type: "record",
		reference: record,
		expects: "Object",
		async: false,
		key,
		value: value$1,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				for (const entryKey in input) if (/* @__PURE__ */ _isValidObjectKey(input, entryKey)) {
					const entryValue = input[entryKey];
					const keyDataset = this.key["~run"]({ value: entryKey }, config$1);
					if (keyDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "key",
							input,
							key: entryKey,
							value: entryValue
						};
						for (const issue of keyDataset.issues) {
							issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = keyDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					const valueDataset = this.value["~run"]({ value: entryValue }, config$1);
					if (valueDataset.issues) {
						const pathItem = {
							type: "object",
							origin: "value",
							input,
							key: entryKey,
							value: entryValue
						};
						for (const issue of valueDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = valueDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!keyDataset.typed || !valueDataset.typed) dataset.typed = false;
					if (keyDataset.typed) dataset.value[keyDataset.value] = valueDataset.value;
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function string(message$1) {
	return {
		kind: "schema",
		type: "string",
		reference: string,
		expects: "string",
		async: false,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			if (typeof dataset.value === "string") dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function undefined_(message$1) {
	return {
		kind: "schema",
		type: "undefined",
		reference: undefined_,
		expects: "undefined",
		async: false,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			if (dataset.value === void 0) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/**
* Creates a unknown schema.
*
* @returns A unknown schema.
*/
/* @__NO_SIDE_EFFECTS__ */
function unknown() {
	return {
		kind: "schema",
		type: "unknown",
		reference: unknown,
		expects: "unknown",
		async: false,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset) {
			dataset.typed = true;
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function variant(key, options, message$1) {
	return {
		kind: "schema",
		type: "variant",
		reference: variant,
		expects: "Object",
		async: false,
		key,
		options,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				let outputDataset;
				let maxDiscriminatorPriority = 0;
				let invalidDiscriminatorKey = this.key;
				let expectedDiscriminators = [];
				const parseOptions = (variant$1, allKeys) => {
					for (const schema of variant$1.options) {
						if (schema.type === "variant") parseOptions(schema, new Set(allKeys).add(schema.key));
						else {
							let keysAreValid = true;
							let currentPriority = 0;
							for (const currentKey of allKeys) {
								const discriminatorSchema = schema.entries[currentKey];
								if (currentKey in input ? discriminatorSchema["~run"]({
									typed: false,
									value: input[currentKey]
								}, ABORT_EARLY_CONFIG).issues : discriminatorSchema.type !== "exact_optional" && discriminatorSchema.type !== "optional" && discriminatorSchema.type !== "nullish") {
									keysAreValid = false;
									if (invalidDiscriminatorKey !== currentKey && (maxDiscriminatorPriority < currentPriority || maxDiscriminatorPriority === currentPriority && currentKey in input && !(invalidDiscriminatorKey in input))) {
										maxDiscriminatorPriority = currentPriority;
										invalidDiscriminatorKey = currentKey;
										expectedDiscriminators = [];
									}
									if (invalidDiscriminatorKey === currentKey) expectedDiscriminators.push(schema.entries[currentKey].expects);
									break;
								}
								currentPriority++;
							}
							if (keysAreValid) {
								const optionDataset = schema["~run"]({ value: input }, config$1);
								if (!outputDataset || !outputDataset.typed && optionDataset.typed) outputDataset = optionDataset;
							}
						}
						if (outputDataset && !outputDataset.issues) break;
					}
				};
				parseOptions(this, /* @__PURE__ */ new Set([this.key]));
				if (outputDataset) return outputDataset;
				_addIssue(this, "type", dataset, config$1, {
					input: input[invalidDiscriminatorKey],
					expected: /* @__PURE__ */ _joinExpects(expectedDiscriminators, "|"),
					path: [{
						type: "object",
						origin: "value",
						input,
						key: invalidDiscriminatorKey,
						value: input[invalidDiscriminatorKey]
					}]
				});
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function void_(message$1) {
	return {
		kind: "schema",
		type: "void",
		reference: void_,
		expects: "void",
		async: false,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			if (dataset.value === void 0) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function pipe(...pipe$1) {
	return {
		...pipe$1[0],
		pipe: pipe$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			for (const item of pipe$1) if (item.kind !== "metadata") {
				if (dataset.issues && (item.kind === "schema" || item.kind === "transformation")) {
					dataset.typed = false;
					break;
				}
				if (!dataset.issues || !config$1.abortEarly && !config$1.abortPipeEarly) dataset = item["~run"](dataset, config$1);
			}
			return dataset;
		}
	};
}
/**
* Parses an unknown input based on a schema.
*
* @param schema The schema to be used.
* @param input The input to be parsed.
* @param config The parse configuration.
*
* @returns The parse result.
*/
/* @__NO_SIDE_EFFECTS__ */
function safeParse(schema, input, config$1) {
	const dataset = schema["~run"]({ value: input }, /* @__PURE__ */ getGlobalConfig(config$1));
	return {
		typed: dataset.typed,
		success: !dataset.issues,
		output: dataset.value,
		issues: dataset.issues
	};
}
var store$4, DEFAULT_CONFIG, store$3, store$2, store$1, _standardCache, ABORT_EARLY_CONFIG;
var init_dist = __esmMin((() => {
	DEFAULT_CONFIG = {
		lang: void 0,
		message: void 0,
		abortEarly: void 0,
		abortPipeEarly: void 0
	};
	_standardCache = /* @__PURE__ */ new WeakMap();
	ABORT_EARLY_CONFIG = { abortEarly: true };
}));
//#endregion
//#region ../../node_modules/deepsignal/core/dist/deepsignal-core.module.js
var n, a, o, s, u, f, c, i, l, g, p, v, y, w, d, b, m, R;
var init_deepsignal_core_module = __esmMin((() => {
	init_signals_core_module();
	n = /* @__PURE__ */ new WeakMap();
	a = /* @__PURE__ */ new WeakMap();
	o = /* @__PURE__ */ new WeakMap();
	s = /* @__PURE__ */ new WeakSet();
	u = /* @__PURE__ */ new WeakMap();
	f = /^\$/;
	c = Object.getOwnPropertyDescriptor;
	i = !1;
	l = function(e) {
		if (!R(e)) throw new Error("This object can't be observed.");
		return a.has(e) || a.set(e, p(e, w)), a.get(e);
	};
	g = function(e, t) {
		i = !0;
		var r = e[t];
		try {
			i = !1;
		} catch (e) {}
		return r;
	};
	p = function(e, t) {
		var r = new Proxy(e, t);
		return s.add(r), r;
	};
	v = function() {
		throw new Error("Don't mutate the signals directly.");
	};
	y = function(e) {
		return function(s, u, l) {
			var g;
			if (i) return Reflect.get(s, u, l);
			var h = e || "$" === u[0];
			if (!e && h && Array.isArray(s)) {
				if ("$" === u) return o.has(s) || o.set(s, p(s, d)), o.get(s);
				h = "$length" === u;
			}
			n.has(l) || n.set(l, /* @__PURE__ */ new Map());
			var v = n.get(l), y = h ? u.replace(f, "") : u;
			if (v.has(y) || "function" != typeof (null == (g = c(s, y)) ? void 0 : g.get)) {
				var m = Reflect.get(s, y, l);
				if (h && "function" == typeof m) return;
				if ("symbol" == typeof y && b.has(y)) return m;
				v.has(y) || (R(m) && (a.has(m) || a.set(m, p(m, w)), m = a.get(m)), v.set(y, y$2(m)));
			} else v.set(y, g$1(function() {
				return Reflect.get(s, y, l);
			}));
			return h ? v.get(y) : v.get(y).value;
		};
	};
	w = {
		get: y(!1),
		set: function(r, o, s, i) {
			var l;
			if ("function" == typeof (null == (l = c(r, o)) ? void 0 : l.set)) return Reflect.set(r, o, s, i);
			n.has(i) || n.set(i, /* @__PURE__ */ new Map());
			var g = n.get(i);
			if ("$" === o[0]) {
				s instanceof l$1 || v();
				var h = o.replace(f, "");
				return g.set(h, s), Reflect.set(r, h, s.peek(), i);
			}
			var y = s;
			R(s) && (a.has(s) || a.set(s, p(s, w)), y = a.get(s));
			var d = !(o in r), b = Reflect.set(r, o, s, i);
			return g.has(o) ? g.get(o).value = y : g.set(o, y$2(y)), d && u.has(r) && u.get(r).value++, Array.isArray(r) && g.has("length") && (g.get("length").value = r.length), b;
		},
		deleteProperty: function(e, t) {
			"$" === t[0] && v();
			var r = n.get(a.get(e)), o = Reflect.deleteProperty(e, t);
			return r && r.has(t) && (r.get(t).value = void 0), u.has(e) && u.get(e).value++, o;
		},
		ownKeys: function(e) {
			return u.has(e) || u.set(e, y$2(0)), u._ = u.get(e).value, Reflect.ownKeys(e);
		}
	};
	d = {
		get: y(!0),
		set: v,
		deleteProperty: v
	};
	b = new Set(Object.getOwnPropertyNames(Symbol).map(function(e) {
		return Symbol[e];
	}).filter(function(e) {
		return "symbol" == typeof e;
	}));
	m = /* @__PURE__ */ new Set([Object, Array]);
	R = function(e) {
		return "object" == typeof e && null !== e && m.has(e.constructor) && !s.has(e);
	};
}));
//#endregion
//#region ../../node_modules/slash/index.js
function slash(path) {
	if (path.startsWith("\\\\?\\")) return path;
	return path.replace(/\\/g, "/");
}
var init_slash = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/picoquery/lib/string-util.js
/**
* @param {string} str
* @returns {string}
*/
function encodeString(str) {
	const len = str.length;
	if (len === 0) return "";
	let out = "";
	let lastPos = 0;
	let i = 0;
	outer: for (; i < len; i++) {
		let c = str.charCodeAt(i);
		while (c < 128) {
			if (noEscape[c] !== 1) {
				if (lastPos < i) out += str.slice(lastPos, i);
				lastPos = i + 1;
				out += hexTable[c];
			}
			if (++i === len) break outer;
			c = str.charCodeAt(i);
		}
		if (lastPos < i) out += str.slice(lastPos, i);
		if (c < 2048) {
			lastPos = i + 1;
			out += hexTable[192 | c >> 6] + hexTable[128 | c & 63];
			continue;
		}
		if (c < 55296 || c >= 57344) {
			lastPos = i + 1;
			out += hexTable[224 | c >> 12] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63];
			continue;
		}
		++i;
		if (i >= len) throw new Error("URI malformed");
		const c2 = str.charCodeAt(i) & 1023;
		lastPos = i + 1;
		c = 65536 + ((c & 1023) << 10 | c2);
		out += hexTable[240 | c >> 18] + hexTable[128 | c >> 12 & 63] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63];
	}
	if (lastPos === 0) return str;
	if (lastPos < len) return out + str.slice(lastPos);
	return out;
}
var hexTable, noEscape;
var init_string_util = __esmMin((() => {
	hexTable = Array.from({ length: 256 }, (_, i) => "%" + ((i < 16 ? "0" : "") + i.toString(16)).toUpperCase());
	noEscape = new Int8Array([
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		0,
		0,
		1,
		1,
		0,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		0,
		0,
		0,
		0,
		1,
		0,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		0,
		0,
		0,
		1,
		0
	]);
}));
//#endregion
//#region ../../node_modules/picoquery/lib/shared.js
var defaultValueSerializer, defaultShouldSerializeObject, identityFunc, defaultOptions;
var init_shared = __esmMin((() => {
	init_string_util();
	defaultValueSerializer = (value) => {
		switch (typeof value) {
			case "string": return encodeString(value);
			case "bigint":
			case "boolean": return "" + value;
			case "number":
				if (Number.isFinite(value)) return value < 1e21 ? "" + value : encodeString("" + value);
				break;
		}
		if (value instanceof Date) return encodeString(value.toISOString());
		return "";
	};
	defaultShouldSerializeObject = (val) => {
		return val instanceof Date;
	};
	identityFunc = (v) => v;
	defaultOptions = {
		nesting: true,
		nestingSyntax: "dot",
		arrayRepeat: false,
		arrayRepeatSyntax: "repeat",
		delimiter: 38,
		valueDeserializer: identityFunc,
		valueSerializer: defaultValueSerializer,
		keyDeserializer: identityFunc,
		shouldSerializeObject: defaultShouldSerializeObject
	};
}));
//#endregion
//#region ../../node_modules/picoquery/lib/object-util.js
function isPrototypeKey(value) {
	return value === "__proto__" || value === "constructor" || value === "prototype";
}
function getDeepObject(obj, key, nextKey, forceObject, forceArray) {
	if (isPrototypeKey(key)) return obj;
	const currObj = obj[key];
	if (typeof currObj === "object" && currObj !== null) return currObj;
	if (!forceObject && (forceArray || typeof nextKey === "number" || typeof nextKey === "string" && nextKey * 0 === 0 && nextKey.indexOf(".") === -1)) return obj[key] = [];
	return obj[key] = {};
}
function stringifyObject(obj, options, depth = 0, parentKey, isProbableArray) {
	const { nestingSyntax = defaultOptions.nestingSyntax, arrayRepeat = defaultOptions.arrayRepeat, arrayRepeatSyntax = defaultOptions.arrayRepeatSyntax, nesting = defaultOptions.nesting, delimiter = defaultOptions.delimiter, valueSerializer = defaultOptions.valueSerializer, shouldSerializeObject = defaultOptions.shouldSerializeObject } = options;
	const strDelimiter = typeof delimiter === "number" ? String.fromCharCode(delimiter) : delimiter;
	const useArrayRepeatKey = isProbableArray === true && arrayRepeat;
	const shouldUseDot = nestingSyntax === "dot" || nestingSyntax === "js" && !isProbableArray;
	if (depth > MAX_DEPTH) return "";
	let result = "";
	let firstKey = true;
	let valueIsProbableArray = false;
	for (const key in obj) {
		const value = obj[key];
		if (value === void 0) continue;
		let path;
		if (parentKey) {
			path = parentKey;
			if (useArrayRepeatKey) {
				if (arrayRepeatSyntax === "bracket") path += strBracketPair;
			} else if (shouldUseDot) {
				path += strDot;
				path += key;
			} else {
				path += strBracketLeft;
				path += key;
				path += strBracketRight;
			}
		} else path = key;
		if (!firstKey) result += strDelimiter;
		if (typeof value === "object" && value !== null && !shouldSerializeObject(value)) {
			valueIsProbableArray = value.pop !== void 0;
			if (nesting || arrayRepeat && valueIsProbableArray) result += stringifyObject(value, options, depth + 1, path, valueIsProbableArray);
		} else {
			result += encodeString(path);
			result += "=";
			result += valueSerializer(value, key);
		}
		if (firstKey) firstKey = false;
	}
	return result;
}
var MAX_DEPTH, strBracketPair, strBracketLeft, strBracketRight, strDot;
var init_object_util = __esmMin((() => {
	init_shared();
	init_string_util();
	MAX_DEPTH = 20;
	strBracketPair = "[]";
	strBracketLeft = "[";
	strBracketRight = "]";
	strDot = ".";
}));
//#endregion
//#region ../../node_modules/picoquery/lib/decode-uri-component.js
function decodeURIComponent$1(uri) {
	let percentPosition = uri.indexOf("%");
	if (percentPosition === -1) return uri;
	const length = uri.length;
	let decoded = "";
	let last = 0;
	let codepoint = 0;
	let startOfOctets = percentPosition;
	let state = UTF8_ACCEPT;
	while (percentPosition > -1 && percentPosition < length) {
		const byte = hexCodeToInt(uri[percentPosition + 1], 4) | hexCodeToInt(uri[percentPosition + 2], 0);
		const type = UTF8_DATA[byte];
		state = UTF8_DATA[256 + state + type];
		codepoint = codepoint << 6 | byte & UTF8_DATA[364 + type];
		if (state === UTF8_ACCEPT) {
			decoded += uri.slice(last, startOfOctets);
			decoded += codepoint <= 65535 ? String.fromCharCode(codepoint) : String.fromCharCode(55232 + (codepoint >> 10), 56320 + (codepoint & 1023));
			codepoint = 0;
			last = percentPosition + 3;
			percentPosition = startOfOctets = uri.indexOf("%", last);
		} else if (state === UTF8_REJECT) return null;
		else {
			percentPosition += 3;
			if (percentPosition < length && uri.charCodeAt(percentPosition) === 37) continue;
			return null;
		}
	}
	return decoded + uri.slice(last);
}
function hexCodeToInt(c, shift) {
	const i = HEX[c];
	return i === void 0 ? 255 : i << shift;
}
var UTF8_ACCEPT, UTF8_REJECT, UTF8_DATA, HEX;
var init_decode_uri_component = __esmMin((() => {
	UTF8_ACCEPT = 12;
	UTF8_REJECT = 0;
	UTF8_DATA = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		4,
		4,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		6,
		7,
		7,
		7,
		7,
		7,
		7,
		7,
		7,
		7,
		7,
		7,
		7,
		8,
		7,
		7,
		10,
		9,
		9,
		9,
		11,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		12,
		0,
		0,
		0,
		0,
		24,
		36,
		48,
		60,
		72,
		84,
		96,
		0,
		12,
		12,
		12,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		24,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		24,
		24,
		24,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		24,
		24,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		48,
		48,
		48,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		48,
		48,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		48,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		127,
		63,
		63,
		63,
		0,
		31,
		15,
		15,
		15,
		7,
		7,
		7
	];
	HEX = {
		"0": 0,
		"1": 1,
		"2": 2,
		"3": 3,
		"4": 4,
		"5": 5,
		"6": 6,
		"7": 7,
		"8": 8,
		"9": 9,
		a: 10,
		A: 10,
		b: 11,
		B: 11,
		c: 12,
		C: 12,
		d: 13,
		D: 13,
		e: 14,
		E: 14,
		f: 15,
		F: 15
	};
}));
//#endregion
//#region ../../node_modules/picoquery/lib/parse.js
function computeKeySlice(input, startIndex, endIndex, keyHasPlus, shouldDecodeKey) {
	let chunk = input.substring(startIndex, endIndex);
	if (keyHasPlus) chunk = chunk.replace(regexPlus, " ");
	if (shouldDecodeKey) chunk = decodeURIComponent$1(chunk) || chunk;
	return chunk;
}
/**
* Parses a query string into an object
* @param {string} input
* @param {ParseOptions=} options
*/
function parse(input, options) {
	const { valueDeserializer = defaultOptions.valueDeserializer, keyDeserializer = defaultOptions.keyDeserializer, arrayRepeatSyntax = defaultOptions.arrayRepeatSyntax, nesting = defaultOptions.nesting, arrayRepeat = defaultOptions.arrayRepeat, nestingSyntax = defaultOptions.nestingSyntax, delimiter = defaultOptions.delimiter } = options ?? {};
	const charDelimiter = typeof delimiter === "string" ? delimiter.charCodeAt(0) : delimiter;
	const isJsNestingSyntax = nestingSyntax === "js";
	const result = new Empty();
	if (typeof input !== "string") return result;
	const inputLength = input.length;
	let value = "";
	let startingIndex = -1;
	let equalityIndex = -1;
	let keySeparatorIndex = -1;
	let currentObj = result;
	let lastKey = void 0;
	let currentKey = "";
	let keyChunk = "";
	let shouldDecodeKey = false;
	let shouldDecodeValue = false;
	let keyHasPlus = false;
	let valueHasPlus = false;
	let keyIsDot = false;
	let hasBothKeyValuePair = false;
	let c = 0;
	let arrayRepeatBracketIndex = -1;
	let prevIndex = -1;
	let prevChar = -1;
	for (let i = 0; i < inputLength + 1; i++) {
		c = i !== inputLength ? input.charCodeAt(i) : charDelimiter;
		if (c === charDelimiter) {
			hasBothKeyValuePair = equalityIndex > startingIndex;
			if (!hasBothKeyValuePair) equalityIndex = i;
			if (keySeparatorIndex !== equalityIndex - 1) {
				keyChunk = computeKeySlice(input, keySeparatorIndex + 1, arrayRepeatBracketIndex > -1 ? arrayRepeatBracketIndex : equalityIndex, keyHasPlus, shouldDecodeKey);
				currentKey = keyDeserializer(keyChunk);
				if (lastKey !== void 0) currentObj = getDeepObject(currentObj, lastKey, currentKey, isJsNestingSyntax && keyIsDot, void 0);
			}
			if (hasBothKeyValuePair || currentKey !== "") {
				if (hasBothKeyValuePair) {
					value = input.slice(equalityIndex + 1, i);
					if (valueHasPlus) value = value.replace(regexPlus, " ");
					if (shouldDecodeValue) value = decodeURIComponent$1(value) || value;
				}
				const newValue = valueDeserializer(value, currentKey);
				if (arrayRepeat) {
					const currentValue = currentObj[currentKey];
					if (currentValue === void 0) if (arrayRepeatBracketIndex > -1) currentObj[currentKey] = [newValue];
					else currentObj[currentKey] = newValue;
					else if (currentValue.pop) currentValue.push(newValue);
					else currentObj[currentKey] = [currentValue, newValue];
				} else currentObj[currentKey] = newValue;
			}
			value = "";
			startingIndex = i;
			equalityIndex = i;
			shouldDecodeKey = false;
			shouldDecodeValue = false;
			keyHasPlus = false;
			valueHasPlus = false;
			keyIsDot = false;
			arrayRepeatBracketIndex = -1;
			keySeparatorIndex = i;
			currentObj = result;
			lastKey = void 0;
			currentKey = "";
		} else if (c === 93) {
			if (arrayRepeat && arrayRepeatSyntax === "bracket") {
				if (prevChar === 91) arrayRepeatBracketIndex = prevIndex;
			}
			if (nesting && (nestingSyntax === "index" || isJsNestingSyntax) && equalityIndex <= startingIndex) {
				if (keySeparatorIndex !== prevIndex) {
					keyChunk = computeKeySlice(input, keySeparatorIndex + 1, i, keyHasPlus, shouldDecodeKey);
					currentKey = keyDeserializer(keyChunk);
					if (lastKey !== void 0) currentObj = getDeepObject(currentObj, lastKey, currentKey, void 0, void 0);
					lastKey = currentKey;
					keyHasPlus = false;
					shouldDecodeKey = false;
				}
				keySeparatorIndex = i;
				keyIsDot = false;
			}
		} else if (c === 46) {
			if (nesting && (nestingSyntax === "dot" || isJsNestingSyntax) && equalityIndex <= startingIndex) {
				if (keySeparatorIndex !== prevIndex) {
					keyChunk = computeKeySlice(input, keySeparatorIndex + 1, i, keyHasPlus, shouldDecodeKey);
					currentKey = keyDeserializer(keyChunk);
					if (lastKey !== void 0) currentObj = getDeepObject(currentObj, lastKey, currentKey, isJsNestingSyntax);
					lastKey = currentKey;
					keyHasPlus = false;
					shouldDecodeKey = false;
				}
				keyIsDot = true;
				keySeparatorIndex = i;
			}
		} else if (c === 91) {
			if (nesting && (nestingSyntax === "index" || isJsNestingSyntax) && equalityIndex <= startingIndex) {
				if (keySeparatorIndex !== prevIndex) {
					keyChunk = computeKeySlice(input, keySeparatorIndex + 1, i, keyHasPlus, shouldDecodeKey);
					currentKey = keyDeserializer(keyChunk);
					if (isJsNestingSyntax && lastKey !== void 0) currentObj = getDeepObject(currentObj, lastKey, currentKey, isJsNestingSyntax);
					lastKey = currentKey;
					keyHasPlus = false;
					shouldDecodeKey = false;
					keyIsDot = false;
				}
				keySeparatorIndex = i;
			}
		} else if (c === 61) if (equalityIndex <= startingIndex) equalityIndex = i;
		else shouldDecodeValue = true;
		else if (c === 43) if (equalityIndex > startingIndex) valueHasPlus = true;
		else keyHasPlus = true;
		else if (c === 37) if (equalityIndex > startingIndex) shouldDecodeValue = true;
		else shouldDecodeKey = true;
		prevIndex = i;
		prevChar = c;
	}
	return result;
}
var regexPlus, Empty;
var init_parse = __esmMin((() => {
	init_object_util();
	init_shared();
	init_decode_uri_component();
	regexPlus = /\+/g;
	Empty = function() {};
	Empty.prototype = Object.create(null);
}));
//#endregion
//#region ../../node_modules/picoquery/lib/stringify.js
/**
* @param {unknown} input Object to stringify
* @param {StringifyOptions=} options Stringify options
* @returns {string}
*/
function stringify$1(input, options) {
	if (input === null || typeof input !== "object") return "";
	return stringifyObject(input, options ?? {});
}
var init_stringify = __esmMin((() => {
	init_object_util();
}));
//#endregion
//#region ../../node_modules/picoquery/lib/main.js
var init_main = __esmMin((() => {
	init_parse();
	init_stringify();
	init_shared();
}));
//#endregion
//#region ../../node_modules/comment-parser/es6/primitives.js
var Markers;
var init_primitives = __esmMin((() => {
	(function(Markers) {
		Markers["start"] = "/**";
		Markers["nostart"] = "/***";
		Markers["delim"] = "*";
		Markers["end"] = "*/";
	})(Markers = Markers || (Markers = {}));
}));
//#endregion
//#region ../../node_modules/comment-parser/es6/parser/source-parser.js
var init_source_parser = __esmMin((() => {
	init_primitives();
}));
//#endregion
//#region ../../node_modules/comment-parser/es6/parser/tokenizers/description.js
var init_description = __esmMin((() => {
	init_primitives();
}));
//#endregion
//#region ../../node_modules/comment-parser/es6/parser/index.js
var init_parser = __esmMin((() => {
	init_primitives();
	init_source_parser();
	init_description();
}));
var init_stringifier = __esmMin((() => {}));
var init_align = __esmMin((() => {
	init_primitives();
}));
var init_indent = __esmMin((() => {}));
var init_crlf = __esmMin((() => {})), zeroWidth;
var init_inspect = __esmMin((() => {
	zeroWidth = {
		line: 0,
		start: 0,
		delimiter: 0,
		postDelimiter: 0,
		tag: 0,
		postTag: 0,
		name: 0,
		postName: 0,
		type: 0,
		postType: 0,
		description: 0,
		end: 0,
		lineEnd: 0
	};
	Object.keys(zeroWidth);
}));
var init_es6 = __esmMin((() => {
	init_parser();
	init_description();
	init_stringifier();
	init_align();
	init_indent();
	init_crlf();
	init_primitives();
	init_inspect();
}));
//#endregion
//#region ../../node_modules/jsdoc-type-pratt-parser/dist/index.js
var require_dist = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	(function(global, factory) {
		typeof exports === "object" && typeof module !== "undefined" ? factory(exports) : typeof define === "function" && define.amd ? define(["exports"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.jtpp = {}));
	})(exports, (function(exports$1) {
		"use strict";
		function tokenToString(token) {
			if (token.text !== void 0 && token.text !== "") return `'${token.type}' with value '${token.text}'`;
			else return `'${token.type}'`;
		}
		class NoParsletFoundError extends Error {
			constructor(token) {
				super(`No parslet found for token: ${tokenToString(token)}`);
				this.token = token;
				Object.setPrototypeOf(this, NoParsletFoundError.prototype);
			}
			getToken() {
				return this.token;
			}
		}
		class EarlyEndOfParseError extends Error {
			constructor(token) {
				super(`The parsing ended early. The next token was: ${tokenToString(token)}`);
				this.token = token;
				Object.setPrototypeOf(this, EarlyEndOfParseError.prototype);
			}
			getToken() {
				return this.token;
			}
		}
		class UnexpectedTypeError extends Error {
			constructor(result, message) {
				let error = `Unexpected type: '${result.type}'.`;
				if (message !== void 0) error += ` Message: ${message}`;
				super(error);
				Object.setPrototypeOf(this, UnexpectedTypeError.prototype);
			}
		}
		function makePunctuationRule(type) {
			return (text) => {
				if (text.startsWith(type)) return {
					type,
					text: type
				};
				else return null;
			};
		}
		function getQuoted(text) {
			let position = 0;
			let char;
			const mark = text[0];
			let escaped = false;
			if (mark !== "'" && mark !== "\"") return null;
			while (position < text.length) {
				position++;
				char = text[position];
				if (!escaped && char === mark) {
					position++;
					break;
				}
				escaped = !escaped && char === "\\";
			}
			if (char !== mark) throw new Error("Unterminated String");
			return text.slice(0, position);
		}
		const identifierStartRegex = /[$_\p{ID_Start}]|\\u\p{Hex_Digit}{4}|\\u\{0*(?:\p{Hex_Digit}{1,5}|10\p{Hex_Digit}{4})\}/u;
		const identifierContinueRegex = /[$\-\p{ID_Continue}\u200C\u200D]|\\u\p{Hex_Digit}{4}|\\u\{0*(?:\p{Hex_Digit}{1,5}|10\p{Hex_Digit}{4})\}/u;
		function getIdentifier(text) {
			let char = text[0];
			if (!identifierStartRegex.test(char)) return null;
			let position = 1;
			do {
				char = text[position];
				if (!identifierContinueRegex.test(char)) break;
				position++;
			} while (position < text.length);
			return text.slice(0, position);
		}
		const numberRegex = /^(NaN|-?((\d*\.\d+|\d+)([Ee][+-]?\d+)?|Infinity))/;
		function getNumber(text) {
			var _a, _b;
			return (_b = (_a = numberRegex.exec(text)) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : null;
		}
		const identifierRule = (text) => {
			const value = getIdentifier(text);
			if (value == null) return null;
			return {
				type: "Identifier",
				text: value
			};
		};
		function makeKeyWordRule(type) {
			return (text) => {
				if (!text.startsWith(type)) return null;
				const prepends = text[type.length];
				if (prepends !== void 0 && identifierContinueRegex.test(prepends)) return null;
				return {
					type,
					text: type
				};
			};
		}
		const stringValueRule = (text) => {
			const value = getQuoted(text);
			if (value == null) return null;
			return {
				type: "StringValue",
				text: value
			};
		};
		const eofRule = (text) => {
			if (text.length > 0) return null;
			return {
				type: "EOF",
				text: ""
			};
		};
		const numberRule = (text) => {
			const value = getNumber(text);
			if (value === null) return null;
			return {
				type: "Number",
				text: value
			};
		};
		const rules = [
			eofRule,
			makePunctuationRule("=>"),
			makePunctuationRule("("),
			makePunctuationRule(")"),
			makePunctuationRule("{"),
			makePunctuationRule("}"),
			makePunctuationRule("["),
			makePunctuationRule("]"),
			makePunctuationRule("|"),
			makePunctuationRule("&"),
			makePunctuationRule("<"),
			makePunctuationRule(">"),
			makePunctuationRule(","),
			makePunctuationRule(";"),
			makePunctuationRule("*"),
			makePunctuationRule("?"),
			makePunctuationRule("!"),
			makePunctuationRule("="),
			makePunctuationRule(":"),
			makePunctuationRule("..."),
			makePunctuationRule("."),
			makePunctuationRule("#"),
			makePunctuationRule("~"),
			makePunctuationRule("/"),
			makePunctuationRule("@"),
			makeKeyWordRule("undefined"),
			makeKeyWordRule("null"),
			makeKeyWordRule("function"),
			makeKeyWordRule("this"),
			makeKeyWordRule("new"),
			makeKeyWordRule("module"),
			makeKeyWordRule("event"),
			makeKeyWordRule("extends"),
			makeKeyWordRule("external"),
			makeKeyWordRule("infer"),
			makeKeyWordRule("typeof"),
			makeKeyWordRule("keyof"),
			makeKeyWordRule("readonly"),
			makeKeyWordRule("import"),
			makeKeyWordRule("is"),
			makeKeyWordRule("in"),
			makeKeyWordRule("asserts"),
			numberRule,
			identifierRule,
			stringValueRule
		];
		const breakingWhitespaceRegex = /^\s*\n\s*/;
		class Lexer {
			static create(text) {
				const current = this.read(text);
				text = current.text;
				const next = this.read(text);
				text = next.text;
				return new Lexer(text, void 0, current.token, next.token);
			}
			constructor(text, previous, current, next) {
				this.text = "";
				this.text = text;
				this.previous = previous;
				this.current = current;
				this.next = next;
			}
			static read(text, startOfLine = false) {
				startOfLine = startOfLine || breakingWhitespaceRegex.test(text);
				text = text.trim();
				for (const rule of rules) {
					const partial = rule(text);
					if (partial !== null) {
						const token = Object.assign(Object.assign({}, partial), { startOfLine });
						text = text.slice(token.text.length);
						return {
							text,
							token
						};
					}
				}
				throw new Error("Unexpected Token " + text);
			}
			advance() {
				const next = Lexer.read(this.text);
				return new Lexer(next.text, this.current, this.next, next.token);
			}
		}
		/**
		* Throws an error if the provided result is not a {@link RootResult}
		*/
		function assertRootResult(result) {
			if (result === void 0) throw new Error("Unexpected undefined");
			if (result.type === "JsdocTypeKeyValue" || result.type === "JsdocTypeParameterList" || result.type === "JsdocTypeProperty" || result.type === "JsdocTypeReadonlyProperty" || result.type === "JsdocTypeObjectField" || result.type === "JsdocTypeJsdocObjectField" || result.type === "JsdocTypeIndexSignature" || result.type === "JsdocTypeMappedType" || result.type === "JsdocTypeTypeParameter") throw new UnexpectedTypeError(result);
			return result;
		}
		function assertPlainKeyValueOrRootResult(result) {
			if (result.type === "JsdocTypeKeyValue") return assertPlainKeyValueResult(result);
			return assertRootResult(result);
		}
		function assertPlainKeyValueOrNameResult(result) {
			if (result.type === "JsdocTypeName") return result;
			return assertPlainKeyValueResult(result);
		}
		function assertPlainKeyValueResult(result) {
			if (result.type !== "JsdocTypeKeyValue") throw new UnexpectedTypeError(result);
			return result;
		}
		function assertNumberOrVariadicNameResult(result) {
			var _a;
			if (result.type === "JsdocTypeVariadic") {
				if (((_a = result.element) === null || _a === void 0 ? void 0 : _a.type) === "JsdocTypeName") return result;
				throw new UnexpectedTypeError(result);
			}
			if (result.type !== "JsdocTypeNumber" && result.type !== "JsdocTypeName") throw new UnexpectedTypeError(result);
			return result;
		}
		function assertArrayOrTupleResult(result) {
			if (result.type === "JsdocTypeTuple") return result;
			if (result.type === "JsdocTypeGeneric" && result.meta.brackets === "square") return result;
			throw new UnexpectedTypeError(result);
		}
		function isSquaredProperty(result) {
			return result.type === "JsdocTypeIndexSignature" || result.type === "JsdocTypeMappedType";
		}
		var Precedence;
		(function(Precedence) {
			Precedence[Precedence["ALL"] = 0] = "ALL";
			Precedence[Precedence["PARAMETER_LIST"] = 1] = "PARAMETER_LIST";
			Precedence[Precedence["OBJECT"] = 2] = "OBJECT";
			Precedence[Precedence["KEY_VALUE"] = 3] = "KEY_VALUE";
			Precedence[Precedence["INDEX_BRACKETS"] = 4] = "INDEX_BRACKETS";
			Precedence[Precedence["UNION"] = 5] = "UNION";
			Precedence[Precedence["INTERSECTION"] = 6] = "INTERSECTION";
			Precedence[Precedence["PREFIX"] = 7] = "PREFIX";
			Precedence[Precedence["INFIX"] = 8] = "INFIX";
			Precedence[Precedence["TUPLE"] = 9] = "TUPLE";
			Precedence[Precedence["SYMBOL"] = 10] = "SYMBOL";
			Precedence[Precedence["OPTIONAL"] = 11] = "OPTIONAL";
			Precedence[Precedence["NULLABLE"] = 12] = "NULLABLE";
			Precedence[Precedence["KEY_OF_TYPE_OF"] = 13] = "KEY_OF_TYPE_OF";
			Precedence[Precedence["FUNCTION"] = 14] = "FUNCTION";
			Precedence[Precedence["ARROW"] = 15] = "ARROW";
			Precedence[Precedence["ARRAY_BRACKETS"] = 16] = "ARRAY_BRACKETS";
			Precedence[Precedence["GENERIC"] = 17] = "GENERIC";
			Precedence[Precedence["NAME_PATH"] = 18] = "NAME_PATH";
			Precedence[Precedence["PARENTHESIS"] = 19] = "PARENTHESIS";
			Precedence[Precedence["SPECIAL_TYPES"] = 20] = "SPECIAL_TYPES";
		})(Precedence || (Precedence = {}));
		class Parser {
			constructor(grammar, textOrLexer, baseParser) {
				this.grammar = grammar;
				if (typeof textOrLexer === "string") this._lexer = Lexer.create(textOrLexer);
				else this._lexer = textOrLexer;
				this.baseParser = baseParser;
			}
			get lexer() {
				return this._lexer;
			}
			/**
			* Parses a given string and throws an error if the parse ended before the end of the string.
			*/
			parse() {
				const result = this.parseType(Precedence.ALL);
				if (this.lexer.current.type !== "EOF") throw new EarlyEndOfParseError(this.lexer.current);
				return result;
			}
			/**
			* Parses with the current lexer and asserts that the result is a {@link RootResult}.
			*/
			parseType(precedence) {
				return assertRootResult(this.parseIntermediateType(precedence));
			}
			/**
			* The main parsing function. First it tries to parse the current state in the prefix step, and then it continues
			* to parse the state in the infix step.
			*/
			parseIntermediateType(precedence) {
				const result = this.tryParslets(null, precedence);
				if (result === null) throw new NoParsletFoundError(this.lexer.current);
				return this.parseInfixIntermediateType(result, precedence);
			}
			/**
			* In the infix parsing step the parser continues to parse the current state with all parslets until none returns
			* a result.
			*/
			parseInfixIntermediateType(left, precedence) {
				let result = this.tryParslets(left, precedence);
				while (result !== null) {
					left = result;
					result = this.tryParslets(left, precedence);
				}
				return left;
			}
			/**
			* Tries to parse the current state with all parslets in the grammar and returns the first non null result.
			*/
			tryParslets(left, precedence) {
				for (const parslet of this.grammar) {
					const result = parslet(this, precedence, left);
					if (result !== null) return result;
				}
				return null;
			}
			/**
			* If the given type equals the current type of the {@link Lexer} advance the lexer. Return true if the lexer was
			* advanced.
			*/
			consume(types) {
				if (!Array.isArray(types)) types = [types];
				if (types.includes(this.lexer.current.type)) {
					this._lexer = this.lexer.advance();
					return true;
				} else return false;
			}
			acceptLexerState(parser) {
				this._lexer = parser.lexer;
			}
		}
		function isQuestionMarkUnknownType(next) {
			return next === "}" || next === "EOF" || next === "|" || next === "," || next === ")" || next === ">";
		}
		const nullableParslet = (parser, precedence, left) => {
			const type = parser.lexer.current.type;
			const next = parser.lexer.next.type;
			if (!(left == null && type === "?" && !isQuestionMarkUnknownType(next) || left != null && type === "?")) return null;
			parser.consume("?");
			if (left == null) return {
				type: "JsdocTypeNullable",
				element: parser.parseType(Precedence.NULLABLE),
				meta: { position: "prefix" }
			};
			else return {
				type: "JsdocTypeNullable",
				element: assertRootResult(left),
				meta: { position: "suffix" }
			};
		};
		function composeParslet(options) {
			const parslet = (parser, curPrecedence, left) => {
				const type = parser.lexer.current.type;
				const next = parser.lexer.next.type;
				if (left === null) {
					if ("parsePrefix" in options) {
						if (options.accept(type, next)) return options.parsePrefix(parser);
					}
				} else if ("parseInfix" in options) {
					if (options.precedence > curPrecedence && options.accept(type, next)) return options.parseInfix(parser, left);
				}
				return null;
			};
			Object.defineProperty(parslet, "name", { value: options.name });
			return parslet;
		}
		const optionalParslet = composeParslet({
			name: "optionalParslet",
			accept: (type) => type === "=",
			precedence: Precedence.OPTIONAL,
			parsePrefix: (parser) => {
				parser.consume("=");
				return {
					type: "JsdocTypeOptional",
					element: parser.parseType(Precedence.OPTIONAL),
					meta: { position: "prefix" }
				};
			},
			parseInfix: (parser, left) => {
				parser.consume("=");
				return {
					type: "JsdocTypeOptional",
					element: assertRootResult(left),
					meta: { position: "suffix" }
				};
			}
		});
		const numberParslet = composeParslet({
			name: "numberParslet",
			accept: (type) => type === "Number",
			parsePrefix: (parser) => {
				const value = parseFloat(parser.lexer.current.text);
				parser.consume("Number");
				return {
					type: "JsdocTypeNumber",
					value
				};
			}
		});
		const parenthesisParslet = composeParslet({
			name: "parenthesisParslet",
			accept: (type) => type === "(",
			parsePrefix: (parser) => {
				parser.consume("(");
				if (parser.consume(")")) return {
					type: "JsdocTypeParameterList",
					elements: []
				};
				const result = parser.parseIntermediateType(Precedence.ALL);
				if (!parser.consume(")")) throw new Error("Unterminated parenthesis");
				if (result.type === "JsdocTypeParameterList") return result;
				else if (result.type === "JsdocTypeKeyValue") return {
					type: "JsdocTypeParameterList",
					elements: [result]
				};
				return {
					type: "JsdocTypeParenthesis",
					element: assertRootResult(result)
				};
			}
		});
		const specialTypesParslet = composeParslet({
			name: "specialTypesParslet",
			accept: (type, next) => type === "?" && isQuestionMarkUnknownType(next) || type === "null" || type === "undefined" || type === "*",
			parsePrefix: (parser) => {
				if (parser.consume("null")) return { type: "JsdocTypeNull" };
				if (parser.consume("undefined")) return { type: "JsdocTypeUndefined" };
				if (parser.consume("*")) return { type: "JsdocTypeAny" };
				if (parser.consume("?")) return { type: "JsdocTypeUnknown" };
				throw new Error("Unacceptable token: " + parser.lexer.current.text);
			}
		});
		const notNullableParslet = composeParslet({
			name: "notNullableParslet",
			accept: (type) => type === "!",
			precedence: Precedence.NULLABLE,
			parsePrefix: (parser) => {
				parser.consume("!");
				return {
					type: "JsdocTypeNotNullable",
					element: parser.parseType(Precedence.NULLABLE),
					meta: { position: "prefix" }
				};
			},
			parseInfix: (parser, left) => {
				parser.consume("!");
				return {
					type: "JsdocTypeNotNullable",
					element: assertRootResult(left),
					meta: { position: "suffix" }
				};
			}
		});
		function createParameterListParslet({ allowTrailingComma }) {
			return composeParslet({
				name: "parameterListParslet",
				accept: (type) => type === ",",
				precedence: Precedence.PARAMETER_LIST,
				parseInfix: (parser, left) => {
					const elements = [assertPlainKeyValueOrRootResult(left)];
					parser.consume(",");
					do
						try {
							const next = parser.parseIntermediateType(Precedence.PARAMETER_LIST);
							elements.push(assertPlainKeyValueOrRootResult(next));
						} catch (e) {
							if (e instanceof NoParsletFoundError) break;
							else throw e;
						}
					while (parser.consume(","));
					if (elements.length > 0 && elements.slice(0, -1).some((e) => e.type === "JsdocTypeVariadic")) throw new Error("Only the last parameter may be a rest parameter");
					return {
						type: "JsdocTypeParameterList",
						elements
					};
				}
			});
		}
		const genericParslet = composeParslet({
			name: "genericParslet",
			accept: (type, next) => type === "<" || type === "." && next === "<",
			precedence: Precedence.GENERIC,
			parseInfix: (parser, left) => {
				const dot = parser.consume(".");
				parser.consume("<");
				const objects = [];
				let infer = false;
				if (parser.consume("infer")) {
					infer = true;
					const left = parser.parseIntermediateType(Precedence.SYMBOL);
					if (left.type !== "JsdocTypeName") throw new UnexpectedTypeError(left, "A typescript asserts always has to have a name on the left side.");
					objects.push(left);
				} else do
					objects.push(parser.parseType(Precedence.PARAMETER_LIST));
				while (parser.consume(","));
				if (!parser.consume(">")) throw new Error("Unterminated generic parameter list");
				return Object.assign(Object.assign({
					type: "JsdocTypeGeneric",
					left: assertRootResult(left),
					elements: objects
				}, infer ? { infer: true } : {}), { meta: {
					brackets: "angle",
					dot
				} });
			}
		});
		const unionParslet = composeParslet({
			name: "unionParslet",
			accept: (type) => type === "|",
			precedence: Precedence.UNION,
			parseInfix: (parser, left) => {
				parser.consume("|");
				const elements = [];
				do
					elements.push(parser.parseType(Precedence.UNION));
				while (parser.consume("|"));
				return {
					type: "JsdocTypeUnion",
					elements: [assertRootResult(left), ...elements]
				};
			}
		});
		const baseGrammar = [
			nullableParslet,
			optionalParslet,
			numberParslet,
			parenthesisParslet,
			specialTypesParslet,
			notNullableParslet,
			createParameterListParslet({ allowTrailingComma: true }),
			genericParslet,
			unionParslet,
			optionalParslet
		];
		function createNamePathParslet({ allowSquareBracketsOnAnyType, allowJsdocNamePaths, pathGrammar }) {
			return function namePathParslet(parser, precedence, left) {
				if (left == null || precedence >= Precedence.NAME_PATH) return null;
				const type = parser.lexer.current.type;
				const next = parser.lexer.next.type;
				if (!(type === "." && next !== "<" || type === "[" && (allowSquareBracketsOnAnyType || left.type === "JsdocTypeName") || allowJsdocNamePaths && (type === "~" || type === "#"))) return null;
				let pathType;
				let brackets = false;
				if (parser.consume(".")) pathType = "property";
				else if (parser.consume("[")) {
					pathType = "property-brackets";
					brackets = true;
				} else if (parser.consume("~")) pathType = "inner";
				else {
					parser.consume("#");
					pathType = "instance";
				}
				const pathParser = pathGrammar !== null ? new Parser(pathGrammar, parser.lexer, parser) : parser;
				const parsed = pathParser.parseIntermediateType(Precedence.NAME_PATH);
				parser.acceptLexerState(pathParser);
				let right;
				switch (parsed.type) {
					case "JsdocTypeName":
						right = {
							type: "JsdocTypeProperty",
							value: parsed.value,
							meta: { quote: void 0 }
						};
						break;
					case "JsdocTypeNumber":
						right = {
							type: "JsdocTypeProperty",
							value: parsed.value.toString(10),
							meta: { quote: void 0 }
						};
						break;
					case "JsdocTypeStringValue":
						right = {
							type: "JsdocTypeProperty",
							value: parsed.value,
							meta: { quote: parsed.meta.quote }
						};
						break;
					case "JsdocTypeSpecialNamePath":
						if (parsed.specialType === "event") right = parsed;
						else throw new UnexpectedTypeError(parsed, "Type 'JsdocTypeSpecialNamePath' is only allowed with specialType 'event'");
						break;
					default: throw new UnexpectedTypeError(parsed, "Expecting 'JsdocTypeName', 'JsdocTypeNumber', 'JsdocStringValue' or 'JsdocTypeSpecialNamePath'");
				}
				if (brackets && !parser.consume("]")) {
					const token = parser.lexer.current;
					throw new Error(`Unterminated square brackets. Next token is '${token.type}' with text '${token.text}'`);
				}
				return {
					type: "JsdocTypeNamePath",
					left: assertRootResult(left),
					right,
					pathType
				};
			};
		}
		function createNameParslet({ allowedAdditionalTokens }) {
			return composeParslet({
				name: "nameParslet",
				accept: (type) => type === "Identifier" || type === "this" || type === "new" || allowedAdditionalTokens.includes(type),
				parsePrefix: (parser) => {
					const { type, text } = parser.lexer.current;
					parser.consume(type);
					return {
						type: "JsdocTypeName",
						value: text
					};
				}
			});
		}
		const stringValueParslet = composeParslet({
			name: "stringValueParslet",
			accept: (type) => type === "StringValue",
			parsePrefix: (parser) => {
				const text = parser.lexer.current.text;
				parser.consume("StringValue");
				return {
					type: "JsdocTypeStringValue",
					value: text.slice(1, -1),
					meta: { quote: text[0] === "'" ? "single" : "double" }
				};
			}
		});
		function createSpecialNamePathParslet({ pathGrammar, allowedTypes }) {
			return composeParslet({
				name: "specialNamePathParslet",
				accept: (type) => allowedTypes.includes(type),
				parsePrefix: (parser) => {
					const type = parser.lexer.current.type;
					parser.consume(type);
					if (!parser.consume(":")) return {
						type: "JsdocTypeName",
						value: type
					};
					let result;
					let token = parser.lexer.current;
					if (parser.consume("StringValue")) result = {
						type: "JsdocTypeSpecialNamePath",
						value: token.text.slice(1, -1),
						specialType: type,
						meta: { quote: token.text[0] === "'" ? "single" : "double" }
					};
					else {
						let value = "";
						const allowed = [
							"Identifier",
							"@",
							"/"
						];
						while (allowed.some((type) => parser.consume(type))) {
							value += token.text;
							token = parser.lexer.current;
						}
						result = {
							type: "JsdocTypeSpecialNamePath",
							value,
							specialType: type,
							meta: { quote: void 0 }
						};
					}
					const moduleParser = new Parser(pathGrammar, parser.lexer, parser);
					const moduleResult = moduleParser.parseInfixIntermediateType(result, Precedence.ALL);
					parser.acceptLexerState(moduleParser);
					return assertRootResult(moduleResult);
				}
			});
		}
		const basePathGrammar = [
			createNameParslet({ allowedAdditionalTokens: ["external", "module"] }),
			stringValueParslet,
			numberParslet,
			createNamePathParslet({
				allowSquareBracketsOnAnyType: false,
				allowJsdocNamePaths: true,
				pathGrammar: null
			})
		];
		const pathGrammar = [...basePathGrammar, createSpecialNamePathParslet({
			allowedTypes: ["event"],
			pathGrammar: basePathGrammar
		})];
		function getParameters(value) {
			let parameters;
			if (value.type === "JsdocTypeParameterList") parameters = value.elements;
			else if (value.type === "JsdocTypeParenthesis") parameters = [value.element];
			else throw new UnexpectedTypeError(value);
			return parameters.map((p) => assertPlainKeyValueOrRootResult(p));
		}
		function getUnnamedParameters(value) {
			const parameters = getParameters(value);
			if (parameters.some((p) => p.type === "JsdocTypeKeyValue")) throw new Error("No parameter should be named");
			return parameters;
		}
		function createFunctionParslet({ allowNamedParameters, allowNoReturnType, allowWithoutParenthesis, allowNewAsFunctionKeyword }) {
			return composeParslet({
				name: "functionParslet",
				accept: (type, next) => type === "function" || allowNewAsFunctionKeyword && type === "new" && next === "(",
				parsePrefix: (parser) => {
					const newKeyword = parser.consume("new");
					parser.consume("function");
					const hasParenthesis = parser.lexer.current.type === "(";
					if (!hasParenthesis) {
						if (!allowWithoutParenthesis) throw new Error("function is missing parameter list");
						return {
							type: "JsdocTypeName",
							value: "function"
						};
					}
					let result = {
						type: "JsdocTypeFunction",
						parameters: [],
						arrow: false,
						constructor: newKeyword,
						parenthesis: hasParenthesis
					};
					const value = parser.parseIntermediateType(Precedence.FUNCTION);
					if (allowNamedParameters === void 0) result.parameters = getUnnamedParameters(value);
					else if (newKeyword && value.type === "JsdocTypeFunction" && value.arrow) {
						result = value;
						result.constructor = true;
						return result;
					} else {
						result.parameters = getParameters(value);
						for (const p of result.parameters) if (p.type === "JsdocTypeKeyValue" && !allowNamedParameters.includes(p.key)) throw new Error(`only allowed named parameters are ${allowNamedParameters.join(", ")} but got ${p.type}`);
					}
					if (parser.consume(":")) result.returnType = parser.parseType(Precedence.PREFIX);
					else if (!allowNoReturnType) throw new Error("function is missing return type");
					return result;
				}
			});
		}
		function createVariadicParslet({ allowPostfix, allowEnclosingBrackets }) {
			return composeParslet({
				name: "variadicParslet",
				accept: (type) => type === "...",
				precedence: Precedence.PREFIX,
				parsePrefix: (parser) => {
					parser.consume("...");
					const brackets = allowEnclosingBrackets && parser.consume("[");
					try {
						const element = parser.parseType(Precedence.PREFIX);
						if (brackets && !parser.consume("]")) throw new Error("Unterminated variadic type. Missing ']'");
						return {
							type: "JsdocTypeVariadic",
							element: assertRootResult(element),
							meta: {
								position: "prefix",
								squareBrackets: brackets
							}
						};
					} catch (e) {
						if (e instanceof NoParsletFoundError) {
							if (brackets) throw new Error("Empty square brackets for variadic are not allowed.");
							return {
								type: "JsdocTypeVariadic",
								meta: {
									position: void 0,
									squareBrackets: false
								}
							};
						} else throw e;
					}
				},
				parseInfix: allowPostfix ? (parser, left) => {
					parser.consume("...");
					return {
						type: "JsdocTypeVariadic",
						element: assertRootResult(left),
						meta: {
							position: "suffix",
							squareBrackets: false
						}
					};
				} : void 0
			});
		}
		const symbolParslet = composeParslet({
			name: "symbolParslet",
			accept: (type) => type === "(",
			precedence: Precedence.SYMBOL,
			parseInfix: (parser, left) => {
				if (left.type !== "JsdocTypeName") throw new Error("Symbol expects a name on the left side. (Reacting on '(')");
				parser.consume("(");
				const result = {
					type: "JsdocTypeSymbol",
					value: left.value
				};
				if (!parser.consume(")")) {
					result.element = assertNumberOrVariadicNameResult(parser.parseIntermediateType(Precedence.SYMBOL));
					if (!parser.consume(")")) throw new Error("Symbol does not end after value");
				}
				return result;
			}
		});
		const arrayBracketsParslet = composeParslet({
			name: "arrayBracketsParslet",
			precedence: Precedence.ARRAY_BRACKETS,
			accept: (type, next) => type === "[" && next === "]",
			parseInfix: (parser, left) => {
				parser.consume("[");
				parser.consume("]");
				return {
					type: "JsdocTypeGeneric",
					left: {
						type: "JsdocTypeName",
						value: "Array"
					},
					elements: [assertRootResult(left)],
					meta: {
						brackets: "square",
						dot: false
					}
				};
			}
		});
		function createObjectParslet({ objectFieldGrammar, allowKeyTypes }) {
			return composeParslet({
				name: "objectParslet",
				accept: (type) => type === "{",
				parsePrefix: (parser) => {
					parser.consume("{");
					const result = {
						type: "JsdocTypeObject",
						meta: { separator: "comma" },
						elements: []
					};
					if (!parser.consume("}")) {
						let separator;
						const fieldParser = new Parser(objectFieldGrammar, parser.lexer, parser);
						while (true) {
							fieldParser.acceptLexerState(parser);
							let field = fieldParser.parseIntermediateType(Precedence.OBJECT);
							parser.acceptLexerState(fieldParser);
							if (field === void 0 && allowKeyTypes) field = parser.parseIntermediateType(Precedence.OBJECT);
							let optional = false;
							if (field.type === "JsdocTypeNullable") {
								optional = true;
								field = field.element;
							}
							if (field.type === "JsdocTypeNumber" || field.type === "JsdocTypeName" || field.type === "JsdocTypeStringValue") {
								let quote;
								if (field.type === "JsdocTypeStringValue") quote = field.meta.quote;
								result.elements.push({
									type: "JsdocTypeObjectField",
									key: field.value.toString(),
									right: void 0,
									optional,
									readonly: false,
									meta: { quote }
								});
							} else if (field.type === "JsdocTypeObjectField" || field.type === "JsdocTypeJsdocObjectField") result.elements.push(field);
							else throw new UnexpectedTypeError(field);
							if (parser.lexer.current.startOfLine) {
								separator = "linebreak";
								parser.consume(",") || parser.consume(";");
							} else if (parser.consume(",")) separator = "comma";
							else if (parser.consume(";")) separator = "semicolon";
							else break;
							if (parser.lexer.current.type === "}") break;
						}
						result.meta.separator = separator !== null && separator !== void 0 ? separator : "comma";
						if (separator === "linebreak") result.meta.propertyIndent = "  ";
						if (!parser.consume("}")) throw new Error("Unterminated record type. Missing '}'");
					}
					return result;
				}
			});
		}
		function createObjectFieldParslet({ allowSquaredProperties, allowKeyTypes, allowReadonly, allowOptional }) {
			return composeParslet({
				name: "objectFieldParslet",
				precedence: Precedence.KEY_VALUE,
				accept: (type) => type === ":",
				parseInfix: (parser, left) => {
					var _a;
					let optional = false;
					let readonlyProperty = false;
					if (allowOptional && left.type === "JsdocTypeNullable") {
						optional = true;
						left = left.element;
					}
					if (allowReadonly && left.type === "JsdocTypeReadonlyProperty") {
						readonlyProperty = true;
						left = left.element;
					}
					const parentParser = (_a = parser.baseParser) !== null && _a !== void 0 ? _a : parser;
					parentParser.acceptLexerState(parser);
					if (left.type === "JsdocTypeNumber" || left.type === "JsdocTypeName" || left.type === "JsdocTypeStringValue" || isSquaredProperty(left)) {
						if (isSquaredProperty(left) && !allowSquaredProperties) throw new UnexpectedTypeError(left);
						parentParser.consume(":");
						let quote;
						if (left.type === "JsdocTypeStringValue") quote = left.meta.quote;
						const right = parentParser.parseType(Precedence.KEY_VALUE);
						parser.acceptLexerState(parentParser);
						return {
							type: "JsdocTypeObjectField",
							key: isSquaredProperty(left) ? left : left.value.toString(),
							right,
							optional,
							readonly: readonlyProperty,
							meta: { quote }
						};
					} else {
						if (!allowKeyTypes) throw new UnexpectedTypeError(left);
						parentParser.consume(":");
						const right = parentParser.parseType(Precedence.KEY_VALUE);
						parser.acceptLexerState(parentParser);
						return {
							type: "JsdocTypeJsdocObjectField",
							left: assertRootResult(left),
							right
						};
					}
				}
			});
		}
		function createKeyValueParslet({ allowOptional, allowVariadic }) {
			return composeParslet({
				name: "keyValueParslet",
				precedence: Precedence.KEY_VALUE,
				accept: (type) => type === ":",
				parseInfix: (parser, left) => {
					let optional = false;
					let variadic = false;
					if (allowOptional && left.type === "JsdocTypeNullable") {
						optional = true;
						left = left.element;
					}
					if (allowVariadic && left.type === "JsdocTypeVariadic" && left.element !== void 0) {
						variadic = true;
						left = left.element;
					}
					if (left.type !== "JsdocTypeName") throw new UnexpectedTypeError(left);
					parser.consume(":");
					const right = parser.parseType(Precedence.KEY_VALUE);
					return {
						type: "JsdocTypeKeyValue",
						key: left.value,
						right,
						optional,
						variadic
					};
				}
			});
		}
		const jsdocBaseGrammar = [
			...baseGrammar,
			createFunctionParslet({
				allowWithoutParenthesis: true,
				allowNamedParameters: ["this", "new"],
				allowNoReturnType: true,
				allowNewAsFunctionKeyword: false
			}),
			stringValueParslet,
			createSpecialNamePathParslet({
				allowedTypes: [
					"module",
					"external",
					"event"
				],
				pathGrammar
			}),
			createVariadicParslet({
				allowEnclosingBrackets: true,
				allowPostfix: true
			}),
			createNameParslet({ allowedAdditionalTokens: ["keyof"] }),
			symbolParslet,
			arrayBracketsParslet,
			createNamePathParslet({
				allowSquareBracketsOnAnyType: false,
				allowJsdocNamePaths: true,
				pathGrammar
			})
		];
		const jsdocGrammar = [
			...jsdocBaseGrammar,
			createObjectParslet({
				objectFieldGrammar: [
					createNameParslet({ allowedAdditionalTokens: [
						"typeof",
						"module",
						"in"
					] }),
					createObjectFieldParslet({
						allowSquaredProperties: false,
						allowKeyTypes: true,
						allowOptional: false,
						allowReadonly: false
					}),
					...jsdocBaseGrammar
				],
				allowKeyTypes: true
			}),
			createKeyValueParslet({
				allowOptional: true,
				allowVariadic: true
			})
		];
		const typeOfParslet = composeParslet({
			name: "typeOfParslet",
			accept: (type) => type === "typeof",
			parsePrefix: (parser) => {
				parser.consume("typeof");
				return {
					type: "JsdocTypeTypeof",
					element: parser.parseType(Precedence.KEY_OF_TYPE_OF)
				};
			}
		});
		const objectFieldGrammar$1 = [
			createNameParslet({ allowedAdditionalTokens: [
				"typeof",
				"module",
				"keyof",
				"event",
				"external",
				"in"
			] }),
			nullableParslet,
			optionalParslet,
			stringValueParslet,
			numberParslet,
			createObjectFieldParslet({
				allowSquaredProperties: false,
				allowKeyTypes: false,
				allowOptional: false,
				allowReadonly: false
			})
		];
		const closureGrammar = [
			...baseGrammar,
			createObjectParslet({
				allowKeyTypes: false,
				objectFieldGrammar: objectFieldGrammar$1
			}),
			createNameParslet({ allowedAdditionalTokens: [
				"event",
				"external",
				"in"
			] }),
			typeOfParslet,
			createFunctionParslet({
				allowWithoutParenthesis: false,
				allowNamedParameters: ["this", "new"],
				allowNoReturnType: true,
				allowNewAsFunctionKeyword: false
			}),
			createVariadicParslet({
				allowEnclosingBrackets: false,
				allowPostfix: false
			}),
			createNameParslet({ allowedAdditionalTokens: ["keyof"] }),
			createSpecialNamePathParslet({
				allowedTypes: ["module"],
				pathGrammar
			}),
			createNamePathParslet({
				allowSquareBracketsOnAnyType: false,
				allowJsdocNamePaths: true,
				pathGrammar
			}),
			createKeyValueParslet({
				allowOptional: false,
				allowVariadic: false
			}),
			symbolParslet
		];
		const assertsParslet = composeParslet({
			name: "assertsParslet",
			accept: (type) => type === "asserts",
			parsePrefix: (parser) => {
				parser.consume("asserts");
				const left = parser.parseIntermediateType(Precedence.SYMBOL);
				if (left.type !== "JsdocTypeName") throw new UnexpectedTypeError(left, "A typescript asserts always has to have a name on the left side.");
				if (!parser.consume("is")) return {
					type: "JsdocTypeAssertsPlain",
					element: left
				};
				return {
					type: "JsdocTypeAsserts",
					left,
					right: assertRootResult(parser.parseIntermediateType(Precedence.INFIX))
				};
			}
		});
		function createTupleParslet({ allowQuestionMark }) {
			return composeParslet({
				name: "tupleParslet",
				accept: (type) => type === "[",
				parsePrefix: (parser) => {
					parser.consume("[");
					const result = {
						type: "JsdocTypeTuple",
						elements: []
					};
					if (parser.consume("]")) return result;
					const typeList = parser.parseIntermediateType(Precedence.ALL);
					if (typeList.type === "JsdocTypeParameterList") if (typeList.elements[0].type === "JsdocTypeKeyValue") result.elements = typeList.elements.map(assertPlainKeyValueResult);
					else result.elements = typeList.elements.map(assertRootResult);
					else if (typeList.type === "JsdocTypeKeyValue") result.elements = [assertPlainKeyValueResult(typeList)];
					else result.elements = [assertRootResult(typeList)];
					if (!parser.consume("]")) throw new Error("Unterminated '['");
					if (result.elements.some((e) => e.type === "JsdocTypeUnknown")) throw new Error("Question mark in tuple not allowed");
					return result;
				}
			});
		}
		const keyOfParslet = composeParslet({
			name: "keyOfParslet",
			accept: (type) => type === "keyof",
			parsePrefix: (parser) => {
				parser.consume("keyof");
				return {
					type: "JsdocTypeKeyof",
					element: assertRootResult(parser.parseType(Precedence.KEY_OF_TYPE_OF))
				};
			}
		});
		const importParslet = composeParslet({
			name: "importParslet",
			accept: (type) => type === "import",
			parsePrefix: (parser) => {
				parser.consume("import");
				if (!parser.consume("(")) throw new Error("Missing parenthesis after import keyword");
				const path = parser.parseType(Precedence.PREFIX);
				if (path.type !== "JsdocTypeStringValue") throw new Error("Only string values are allowed as paths for imports");
				if (!parser.consume(")")) throw new Error("Missing closing parenthesis after import keyword");
				return {
					type: "JsdocTypeImport",
					element: path
				};
			}
		});
		const readonlyPropertyParslet = composeParslet({
			name: "readonlyPropertyParslet",
			accept: (type) => type === "readonly",
			parsePrefix: (parser) => {
				parser.consume("readonly");
				return {
					type: "JsdocTypeReadonlyProperty",
					element: parser.parseIntermediateType(Precedence.KEY_VALUE)
				};
			}
		});
		const arrowFunctionParslet = composeParslet({
			name: "arrowFunctionParslet",
			precedence: Precedence.ARROW,
			accept: (type) => type === "=>",
			parseInfix: (parser, left) => {
				parser.consume("=>");
				return {
					type: "JsdocTypeFunction",
					parameters: getParameters(left).map(assertPlainKeyValueOrNameResult),
					arrow: true,
					constructor: false,
					parenthesis: true,
					returnType: parser.parseType(Precedence.OBJECT)
				};
			}
		});
		const genericArrowFunctionParslet = composeParslet({
			name: "genericArrowFunctionParslet",
			accept: (type) => type === "<",
			parsePrefix: (parser) => {
				const typeParameters = [];
				parser.consume("<");
				do {
					let defaultValue;
					let name = parser.parseIntermediateType(Precedence.SYMBOL);
					if (name.type === "JsdocTypeOptional") {
						name = name.element;
						defaultValue = parser.parseType(Precedence.SYMBOL);
					}
					if (name.type !== "JsdocTypeName") throw new UnexpectedTypeError(name);
					let constraint;
					if (parser.consume("extends")) {
						constraint = parser.parseType(Precedence.SYMBOL);
						if (constraint.type === "JsdocTypeOptional") {
							constraint = constraint.element;
							defaultValue = parser.parseType(Precedence.SYMBOL);
						}
					}
					const typeParameter = {
						type: "JsdocTypeTypeParameter",
						name
					};
					if (constraint !== void 0) typeParameter.constraint = constraint;
					if (defaultValue !== void 0) typeParameter.defaultValue = defaultValue;
					typeParameters.push(typeParameter);
					if (parser.consume(">")) break;
				} while (parser.consume(","));
				const functionBase = parser.parseIntermediateType(Precedence.SYMBOL);
				functionBase.typeParameters = typeParameters;
				return functionBase;
			}
		});
		const intersectionParslet = composeParslet({
			name: "intersectionParslet",
			accept: (type) => type === "&",
			precedence: Precedence.INTERSECTION,
			parseInfix: (parser, left) => {
				parser.consume("&");
				const elements = [];
				do
					elements.push(parser.parseType(Precedence.INTERSECTION));
				while (parser.consume("&"));
				return {
					type: "JsdocTypeIntersection",
					elements: [assertRootResult(left), ...elements]
				};
			}
		});
		const predicateParslet = composeParslet({
			name: "predicateParslet",
			precedence: Precedence.INFIX,
			accept: (type) => type === "is",
			parseInfix: (parser, left) => {
				if (left.type !== "JsdocTypeName") throw new UnexpectedTypeError(left, "A typescript predicate always has to have a name on the left side.");
				parser.consume("is");
				return {
					type: "JsdocTypePredicate",
					left,
					right: assertRootResult(parser.parseIntermediateType(Precedence.INFIX))
				};
			}
		});
		const objectSquaredPropertyParslet = composeParslet({
			name: "objectSquareBracketPropertyParslet",
			accept: (type) => type === "[",
			parsePrefix: (parser) => {
				if (parser.baseParser === void 0) throw new Error("Only allowed inside object grammar");
				parser.consume("[");
				const key = parser.lexer.current.text;
				parser.consume("Identifier");
				let result;
				if (parser.consume(":")) {
					const parentParser = parser.baseParser;
					parentParser.acceptLexerState(parser);
					result = {
						type: "JsdocTypeIndexSignature",
						key,
						right: parentParser.parseType(Precedence.INDEX_BRACKETS)
					};
					parser.acceptLexerState(parentParser);
				} else if (parser.consume("in")) {
					const parentParser = parser.baseParser;
					parentParser.acceptLexerState(parser);
					result = {
						type: "JsdocTypeMappedType",
						key,
						right: parentParser.parseType(Precedence.ARRAY_BRACKETS)
					};
					parser.acceptLexerState(parentParser);
				} else throw new Error("Missing ':' or 'in' inside square bracketed property.");
				if (!parser.consume("]")) throw new Error("Unterminated square brackets");
				return result;
			}
		});
		const readonlyArrayParslet = composeParslet({
			name: "readonlyArrayParslet",
			accept: (type) => type === "readonly",
			parsePrefix: (parser) => {
				parser.consume("readonly");
				return {
					type: "JsdocTypeReadonlyArray",
					element: assertArrayOrTupleResult(parser.parseIntermediateType(Precedence.ALL))
				};
			}
		});
		const conditionalParslet = composeParslet({
			name: "conditionalParslet",
			precedence: Precedence.INFIX,
			accept: (type) => type === "extends",
			parseInfix: (parser, left) => {
				parser.consume("extends");
				const extendsType = parser.parseType(Precedence.KEY_OF_TYPE_OF).element;
				const trueType = parser.parseType(Precedence.INFIX);
				parser.consume(":");
				return {
					type: "JsdocTypeConditional",
					checksType: assertRootResult(left),
					extendsType,
					trueType,
					falseType: parser.parseType(Precedence.INFIX)
				};
			}
		});
		const objectFieldGrammar = [
			readonlyPropertyParslet,
			createNameParslet({ allowedAdditionalTokens: [
				"typeof",
				"module",
				"keyof",
				"event",
				"external",
				"in"
			] }),
			nullableParslet,
			optionalParslet,
			stringValueParslet,
			numberParslet,
			createObjectFieldParslet({
				allowSquaredProperties: true,
				allowKeyTypes: false,
				allowOptional: true,
				allowReadonly: true
			}),
			objectSquaredPropertyParslet
		];
		const typescriptGrammar = [
			...baseGrammar,
			createObjectParslet({
				allowKeyTypes: false,
				objectFieldGrammar
			}),
			readonlyArrayParslet,
			typeOfParslet,
			keyOfParslet,
			importParslet,
			stringValueParslet,
			createFunctionParslet({
				allowWithoutParenthesis: true,
				allowNoReturnType: false,
				allowNamedParameters: [
					"this",
					"new",
					"args"
				],
				allowNewAsFunctionKeyword: true
			}),
			createTupleParslet({ allowQuestionMark: false }),
			createVariadicParslet({
				allowEnclosingBrackets: false,
				allowPostfix: false
			}),
			assertsParslet,
			conditionalParslet,
			createNameParslet({ allowedAdditionalTokens: [
				"event",
				"external",
				"in"
			] }),
			createSpecialNamePathParslet({
				allowedTypes: ["module"],
				pathGrammar
			}),
			arrayBracketsParslet,
			arrowFunctionParslet,
			genericArrowFunctionParslet,
			createNamePathParslet({
				allowSquareBracketsOnAnyType: true,
				allowJsdocNamePaths: false,
				pathGrammar
			}),
			intersectionParslet,
			predicateParslet,
			createKeyValueParslet({
				allowVariadic: true,
				allowOptional: true
			})
		];
		/**
		* This function parses the given expression in the given mode and produces a {@link RootResult}.
		* @param expression
		* @param mode
		*/
		function parse(expression, mode) {
			switch (mode) {
				case "closure": return new Parser(closureGrammar, expression).parse();
				case "jsdoc": return new Parser(jsdocGrammar, expression).parse();
				case "typescript": return new Parser(typescriptGrammar, expression).parse();
			}
		}
		/**
		* This function tries to parse the given expression in multiple modes and returns the first successful
		* {@link RootResult}. By default it tries `'typescript'`, `'closure'` and `'jsdoc'` in this order. If
		* no mode was successful it throws the error that was produced by the last parsing attempt.
		* @param expression
		* @param modes
		*/
		function tryParse(expression, modes = [
			"typescript",
			"closure",
			"jsdoc"
		]) {
			let error;
			for (const mode of modes) try {
				return parse(expression, mode);
			} catch (e) {
				error = e;
			}
			throw error;
		}
		function transform(rules, parseResult) {
			const rule = rules[parseResult.type];
			if (rule === void 0) throw new Error(`In this set of transform rules exists no rule for type ${parseResult.type}.`);
			return rule(parseResult, (aParseResult) => transform(rules, aParseResult));
		}
		function notAvailableTransform(parseResult) {
			throw new Error("This transform is not available. Are you trying the correct parsing mode?");
		}
		function extractSpecialParams(source) {
			const result = { params: [] };
			for (const param of source.parameters) if (param.type === "JsdocTypeKeyValue") if (param.key === "this") result.this = param.right;
			else if (param.key === "new") result.new = param.right;
			else result.params.push(param);
			else result.params.push(param);
			return result;
		}
		function applyPosition(position, target, value) {
			return position === "prefix" ? value + target : target + value;
		}
		function quote(value, quote) {
			switch (quote) {
				case "double": return `"${value}"`;
				case "single": return `'${value}'`;
				case void 0: return value;
			}
		}
		function stringifyRules() {
			return {
				JsdocTypeParenthesis: (result, transform) => `(${result.element !== void 0 ? transform(result.element) : ""})`,
				JsdocTypeKeyof: (result, transform) => `keyof ${transform(result.element)}`,
				JsdocTypeFunction: (result, transform) => {
					var _a;
					if (!result.arrow) {
						let stringified = result.constructor ? "new" : "function";
						if (!result.parenthesis) return stringified;
						stringified += `(${result.parameters.map(transform).join(", ")})`;
						if (result.returnType !== void 0) stringified += `: ${transform(result.returnType)}`;
						return stringified;
					} else {
						if (result.returnType === void 0) throw new Error("Arrow function needs a return type.");
						let stringified = `${result.typeParameters !== void 0 ? `<${(_a = result.typeParameters.map(transform).join(", ")) !== null && _a !== void 0 ? _a : ""}>` : ""}(${result.parameters.map(transform).join(", ")}) => ${transform(result.returnType)}`;
						if (result.constructor) stringified = "new " + stringified;
						return stringified;
					}
				},
				JsdocTypeName: (result) => result.value,
				JsdocTypeTuple: (result, transform) => `[${result.elements.map(transform).join(", ")}]`,
				JsdocTypeVariadic: (result, transform) => result.meta.position === void 0 ? "..." : applyPosition(result.meta.position, transform(result.element), "..."),
				JsdocTypeNamePath: (result, transform) => {
					const left = transform(result.left);
					const right = transform(result.right);
					switch (result.pathType) {
						case "inner": return `${left}~${right}`;
						case "instance": return `${left}#${right}`;
						case "property": return `${left}.${right}`;
						case "property-brackets": return `${left}[${right}]`;
					}
				},
				JsdocTypeStringValue: (result) => quote(result.value, result.meta.quote),
				JsdocTypeAny: () => "*",
				JsdocTypeGeneric: (result, transform) => {
					if (result.meta.brackets === "square") {
						const element = result.elements[0];
						const transformed = transform(element);
						if (element.type === "JsdocTypeUnion" || element.type === "JsdocTypeIntersection") return `(${transformed})[]`;
						else return `${transformed}[]`;
					} else return `${transform(result.left)}${result.meta.dot ? "." : ""}<${result.infer === true ? "infer " : ""}${result.elements.map(transform).join(", ")}>`;
				},
				JsdocTypeImport: (result, transform) => `import(${transform(result.element)})`,
				JsdocTypeObjectField: (result, transform) => {
					let text = "";
					if (result.readonly) text += "readonly ";
					if (typeof result.key === "string") text += quote(result.key, result.meta.quote);
					else text += transform(result.key);
					if (result.optional) text += "?";
					if (result.right === void 0) return text;
					else return text + `: ${transform(result.right)}`;
				},
				JsdocTypeJsdocObjectField: (result, transform) => {
					return `${transform(result.left)}: ${transform(result.right)}`;
				},
				JsdocTypeKeyValue: (result, transform) => {
					let text = result.key;
					if (result.optional) text += "?";
					if (result.variadic) text = "..." + text;
					if (result.right === void 0) return text;
					else return text + `: ${transform(result.right)}`;
				},
				JsdocTypeSpecialNamePath: (result) => `${result.specialType}:${quote(result.value, result.meta.quote)}`,
				JsdocTypeNotNullable: (result, transform) => applyPosition(result.meta.position, transform(result.element), "!"),
				JsdocTypeNull: () => "null",
				JsdocTypeNullable: (result, transform) => applyPosition(result.meta.position, transform(result.element), "?"),
				JsdocTypeNumber: (result) => result.value.toString(),
				JsdocTypeObject: (result, transform) => {
					var _a, _b;
					return `{${(result.meta.separator === "linebreak" && result.elements.length > 1 ? "\n" + ((_a = result.meta.propertyIndent) !== null && _a !== void 0 ? _a : "") : "") + result.elements.map(transform).join(result.meta.separator === "comma" ? ", " : result.meta.separator === "linebreak" ? "\n" + ((_b = result.meta.propertyIndent) !== null && _b !== void 0 ? _b : "") : "; ") + (result.meta.separator === "linebreak" && result.elements.length > 1 ? "\n" : "")}}`;
				},
				JsdocTypeOptional: (result, transform) => applyPosition(result.meta.position, transform(result.element), "="),
				JsdocTypeSymbol: (result, transform) => `${result.value}(${result.element !== void 0 ? transform(result.element) : ""})`,
				JsdocTypeTypeof: (result, transform) => `typeof ${transform(result.element)}`,
				JsdocTypeUndefined: () => "undefined",
				JsdocTypeUnion: (result, transform) => result.elements.map(transform).join(" | "),
				JsdocTypeUnknown: () => "?",
				JsdocTypeIntersection: (result, transform) => result.elements.map(transform).join(" & "),
				JsdocTypeProperty: (result) => quote(result.value, result.meta.quote),
				JsdocTypePredicate: (result, transform) => `${transform(result.left)} is ${transform(result.right)}`,
				JsdocTypeIndexSignature: (result, transform) => `[${result.key}: ${transform(result.right)}]`,
				JsdocTypeMappedType: (result, transform) => `[${result.key} in ${transform(result.right)}]`,
				JsdocTypeAsserts: (result, transform) => `asserts ${transform(result.left)} is ${transform(result.right)}`,
				JsdocTypeReadonlyArray: (result, transform) => `readonly ${transform(result.element)}`,
				JsdocTypeAssertsPlain: (result, transform) => `asserts ${transform(result.element)}`,
				JsdocTypeConditional: (result, transform) => `${transform(result.checksType)} extends ${transform(result.extendsType)} ? ${transform(result.trueType)} : ${transform(result.falseType)}`,
				JsdocTypeTypeParameter: (result, transform) => `${transform(result.name)}${result.constraint !== void 0 ? ` extends ${transform(result.constraint)}` : ""}${result.defaultValue !== void 0 ? ` = ${transform(result.defaultValue)}` : ""}`
			};
		}
		const storedStringifyRules = stringifyRules();
		function stringify(result) {
			return transform(storedStringifyRules, result);
		}
		const reservedWords = [
			"null",
			"true",
			"false",
			"break",
			"case",
			"catch",
			"class",
			"const",
			"continue",
			"debugger",
			"default",
			"delete",
			"do",
			"else",
			"export",
			"extends",
			"finally",
			"for",
			"function",
			"if",
			"import",
			"in",
			"instanceof",
			"new",
			"return",
			"super",
			"switch",
			"this",
			"throw",
			"try",
			"typeof",
			"var",
			"void",
			"while",
			"with",
			"yield"
		];
		function makeName(value) {
			const result = {
				type: "NameExpression",
				name: value
			};
			if (reservedWords.includes(value)) result.reservedWord = true;
			return result;
		}
		const catharsisTransformRules = {
			JsdocTypeOptional: (result, transform) => {
				const transformed = transform(result.element);
				transformed.optional = true;
				return transformed;
			},
			JsdocTypeNullable: (result, transform) => {
				const transformed = transform(result.element);
				transformed.nullable = true;
				return transformed;
			},
			JsdocTypeNotNullable: (result, transform) => {
				const transformed = transform(result.element);
				transformed.nullable = false;
				return transformed;
			},
			JsdocTypeVariadic: (result, transform) => {
				if (result.element === void 0) throw new Error("dots without value are not allowed in catharsis mode");
				const transformed = transform(result.element);
				transformed.repeatable = true;
				return transformed;
			},
			JsdocTypeAny: () => ({ type: "AllLiteral" }),
			JsdocTypeNull: () => ({ type: "NullLiteral" }),
			JsdocTypeStringValue: (result) => makeName(quote(result.value, result.meta.quote)),
			JsdocTypeUndefined: () => ({ type: "UndefinedLiteral" }),
			JsdocTypeUnknown: () => ({ type: "UnknownLiteral" }),
			JsdocTypeFunction: (result, transform) => {
				const params = extractSpecialParams(result);
				const transformed = {
					type: "FunctionType",
					params: params.params.map(transform)
				};
				if (params.this !== void 0) transformed.this = transform(params.this);
				if (params.new !== void 0) transformed.new = transform(params.new);
				if (result.returnType !== void 0) transformed.result = transform(result.returnType);
				return transformed;
			},
			JsdocTypeGeneric: (result, transform) => ({
				type: "TypeApplication",
				applications: result.elements.map((o) => transform(o)),
				expression: transform(result.left)
			}),
			JsdocTypeSpecialNamePath: (result) => makeName(result.specialType + ":" + quote(result.value, result.meta.quote)),
			JsdocTypeName: (result) => {
				if (result.value !== "function") return makeName(result.value);
				else return {
					type: "FunctionType",
					params: []
				};
			},
			JsdocTypeNumber: (result) => makeName(result.value.toString()),
			JsdocTypeObject: (result, transform) => {
				const transformed = {
					type: "RecordType",
					fields: []
				};
				for (const field of result.elements) if (field.type !== "JsdocTypeObjectField" && field.type !== "JsdocTypeJsdocObjectField") transformed.fields.push({
					type: "FieldType",
					key: transform(field),
					value: void 0
				});
				else transformed.fields.push(transform(field));
				return transformed;
			},
			JsdocTypeObjectField: (result, transform) => {
				if (typeof result.key !== "string") throw new Error("Index signatures and mapped types are not supported");
				return {
					type: "FieldType",
					key: makeName(quote(result.key, result.meta.quote)),
					value: result.right === void 0 ? void 0 : transform(result.right)
				};
			},
			JsdocTypeJsdocObjectField: (result, transform) => ({
				type: "FieldType",
				key: transform(result.left),
				value: transform(result.right)
			}),
			JsdocTypeUnion: (result, transform) => ({
				type: "TypeUnion",
				elements: result.elements.map((e) => transform(e))
			}),
			JsdocTypeKeyValue: (result, transform) => {
				return {
					type: "FieldType",
					key: makeName(result.key),
					value: result.right === void 0 ? void 0 : transform(result.right)
				};
			},
			JsdocTypeNamePath: (result, transform) => {
				const leftResult = transform(result.left);
				let rightValue;
				if (result.right.type === "JsdocTypeSpecialNamePath") rightValue = transform(result.right).name;
				else rightValue = quote(result.right.value, result.right.meta.quote);
				const joiner = result.pathType === "inner" ? "~" : result.pathType === "instance" ? "#" : ".";
				return makeName(`${leftResult.name}${joiner}${rightValue}`);
			},
			JsdocTypeSymbol: (result) => {
				let value = "";
				let element = result.element;
				let trailingDots = false;
				if ((element === null || element === void 0 ? void 0 : element.type) === "JsdocTypeVariadic") {
					if (element.meta.position === "prefix") value = "...";
					else trailingDots = true;
					element = element.element;
				}
				if ((element === null || element === void 0 ? void 0 : element.type) === "JsdocTypeName") value += element.value;
				else if ((element === null || element === void 0 ? void 0 : element.type) === "JsdocTypeNumber") value += element.value.toString();
				if (trailingDots) value += "...";
				return makeName(`${result.value}(${value})`);
			},
			JsdocTypeParenthesis: (result, transform) => transform(assertRootResult(result.element)),
			JsdocTypeMappedType: notAvailableTransform,
			JsdocTypeIndexSignature: notAvailableTransform,
			JsdocTypeImport: notAvailableTransform,
			JsdocTypeKeyof: notAvailableTransform,
			JsdocTypeTuple: notAvailableTransform,
			JsdocTypeTypeof: notAvailableTransform,
			JsdocTypeIntersection: notAvailableTransform,
			JsdocTypeProperty: notAvailableTransform,
			JsdocTypePredicate: notAvailableTransform,
			JsdocTypeAsserts: notAvailableTransform,
			JsdocTypeReadonlyArray: notAvailableTransform,
			JsdocTypeAssertsPlain: notAvailableTransform,
			JsdocTypeConditional: notAvailableTransform,
			JsdocTypeTypeParameter: notAvailableTransform
		};
		function catharsisTransform(result) {
			return transform(catharsisTransformRules, result);
		}
		function getQuoteStyle(quote) {
			switch (quote) {
				case void 0: return "none";
				case "single": return "single";
				case "double": return "double";
			}
		}
		function getMemberType(type) {
			switch (type) {
				case "inner": return "INNER_MEMBER";
				case "instance": return "INSTANCE_MEMBER";
				case "property": return "MEMBER";
				case "property-brackets": return "MEMBER";
			}
		}
		function nestResults(type, results) {
			if (results.length === 2) return {
				type,
				left: results[0],
				right: results[1]
			};
			else return {
				type,
				left: results[0],
				right: nestResults(type, results.slice(1))
			};
		}
		const jtpRules = {
			JsdocTypeOptional: (result, transform) => ({
				type: "OPTIONAL",
				value: transform(result.element),
				meta: { syntax: result.meta.position === "prefix" ? "PREFIX_EQUAL_SIGN" : "SUFFIX_EQUALS_SIGN" }
			}),
			JsdocTypeNullable: (result, transform) => ({
				type: "NULLABLE",
				value: transform(result.element),
				meta: { syntax: result.meta.position === "prefix" ? "PREFIX_QUESTION_MARK" : "SUFFIX_QUESTION_MARK" }
			}),
			JsdocTypeNotNullable: (result, transform) => ({
				type: "NOT_NULLABLE",
				value: transform(result.element),
				meta: { syntax: result.meta.position === "prefix" ? "PREFIX_BANG" : "SUFFIX_BANG" }
			}),
			JsdocTypeVariadic: (result, transform) => {
				const transformed = {
					type: "VARIADIC",
					meta: { syntax: result.meta.position === "prefix" ? "PREFIX_DOTS" : result.meta.position === "suffix" ? "SUFFIX_DOTS" : "ONLY_DOTS" }
				};
				if (result.element !== void 0) transformed.value = transform(result.element);
				return transformed;
			},
			JsdocTypeName: (result) => ({
				type: "NAME",
				name: result.value
			}),
			JsdocTypeTypeof: (result, transform) => ({
				type: "TYPE_QUERY",
				name: transform(result.element)
			}),
			JsdocTypeTuple: (result, transform) => ({
				type: "TUPLE",
				entries: result.elements.map(transform)
			}),
			JsdocTypeKeyof: (result, transform) => ({
				type: "KEY_QUERY",
				value: transform(result.element)
			}),
			JsdocTypeImport: (result) => ({
				type: "IMPORT",
				path: {
					type: "STRING_VALUE",
					quoteStyle: getQuoteStyle(result.element.meta.quote),
					string: result.element.value
				}
			}),
			JsdocTypeUndefined: () => ({
				type: "NAME",
				name: "undefined"
			}),
			JsdocTypeAny: () => ({ type: "ANY" }),
			JsdocTypeFunction: (result, transform) => {
				const specialParams = extractSpecialParams(result);
				const transformed = {
					type: result.arrow ? "ARROW" : "FUNCTION",
					params: specialParams.params.map((param) => {
						if (param.type === "JsdocTypeKeyValue") {
							if (param.right === void 0) throw new Error("Function parameter without ':' is not expected to be 'KEY_VALUE'");
							return {
								type: "NAMED_PARAMETER",
								name: param.key,
								typeName: transform(param.right)
							};
						} else return transform(param);
					}),
					new: null,
					returns: null
				};
				if (specialParams.this !== void 0) transformed.this = transform(specialParams.this);
				else if (!result.arrow) transformed.this = null;
				if (specialParams.new !== void 0) transformed.new = transform(specialParams.new);
				if (result.returnType !== void 0) transformed.returns = transform(result.returnType);
				return transformed;
			},
			JsdocTypeGeneric: (result, transform) => {
				const transformed = {
					type: "GENERIC",
					subject: transform(result.left),
					objects: result.elements.map(transform),
					meta: { syntax: result.meta.brackets === "square" ? "SQUARE_BRACKET" : result.meta.dot ? "ANGLE_BRACKET_WITH_DOT" : "ANGLE_BRACKET" }
				};
				if (result.meta.brackets === "square" && result.elements[0].type === "JsdocTypeFunction" && !result.elements[0].parenthesis) transformed.objects[0] = {
					type: "NAME",
					name: "function"
				};
				return transformed;
			},
			JsdocTypeObjectField: (result, transform) => {
				if (typeof result.key !== "string") throw new Error("Index signatures and mapped types are not supported");
				if (result.right === void 0) return {
					type: "RECORD_ENTRY",
					key: result.key,
					quoteStyle: getQuoteStyle(result.meta.quote),
					value: null,
					readonly: false
				};
				let right = transform(result.right);
				if (result.optional) right = {
					type: "OPTIONAL",
					value: right,
					meta: { syntax: "SUFFIX_KEY_QUESTION_MARK" }
				};
				return {
					type: "RECORD_ENTRY",
					key: result.key.toString(),
					quoteStyle: getQuoteStyle(result.meta.quote),
					value: right,
					readonly: false
				};
			},
			JsdocTypeJsdocObjectField: () => {
				throw new Error("Keys may not be typed in jsdoctypeparser.");
			},
			JsdocTypeKeyValue: (result, transform) => {
				if (result.right === void 0) return {
					type: "RECORD_ENTRY",
					key: result.key,
					quoteStyle: "none",
					value: null,
					readonly: false
				};
				let right = transform(result.right);
				if (result.optional) right = {
					type: "OPTIONAL",
					value: right,
					meta: { syntax: "SUFFIX_KEY_QUESTION_MARK" }
				};
				return {
					type: "RECORD_ENTRY",
					key: result.key,
					quoteStyle: "none",
					value: right,
					readonly: false
				};
			},
			JsdocTypeObject: (result, transform) => {
				const entries = [];
				for (const field of result.elements) if (field.type === "JsdocTypeObjectField" || field.type === "JsdocTypeJsdocObjectField") entries.push(transform(field));
				return {
					type: "RECORD",
					entries
				};
			},
			JsdocTypeSpecialNamePath: (result) => {
				if (result.specialType !== "module") throw new Error(`jsdoctypeparser does not support type ${result.specialType} at this point.`);
				return {
					type: "MODULE",
					value: {
						type: "FILE_PATH",
						quoteStyle: getQuoteStyle(result.meta.quote),
						path: result.value
					}
				};
			},
			JsdocTypeNamePath: (result, transform) => {
				let hasEventPrefix = false;
				let name;
				let quoteStyle;
				if (result.right.type === "JsdocTypeSpecialNamePath" && result.right.specialType === "event") {
					hasEventPrefix = true;
					name = result.right.value;
					quoteStyle = getQuoteStyle(result.right.meta.quote);
				} else {
					name = result.right.value;
					quoteStyle = getQuoteStyle(result.right.meta.quote);
				}
				const transformed = {
					type: getMemberType(result.pathType),
					owner: transform(result.left),
					name,
					quoteStyle,
					hasEventPrefix
				};
				if (transformed.owner.type === "MODULE") {
					const tModule = transformed.owner;
					transformed.owner = transformed.owner.value;
					tModule.value = transformed;
					return tModule;
				} else return transformed;
			},
			JsdocTypeUnion: (result, transform) => nestResults("UNION", result.elements.map(transform)),
			JsdocTypeParenthesis: (result, transform) => ({
				type: "PARENTHESIS",
				value: transform(assertRootResult(result.element))
			}),
			JsdocTypeNull: () => ({
				type: "NAME",
				name: "null"
			}),
			JsdocTypeUnknown: () => ({ type: "UNKNOWN" }),
			JsdocTypeStringValue: (result) => ({
				type: "STRING_VALUE",
				quoteStyle: getQuoteStyle(result.meta.quote),
				string: result.value
			}),
			JsdocTypeIntersection: (result, transform) => nestResults("INTERSECTION", result.elements.map(transform)),
			JsdocTypeNumber: (result) => ({
				type: "NUMBER_VALUE",
				number: result.value.toString()
			}),
			JsdocTypeSymbol: notAvailableTransform,
			JsdocTypeProperty: notAvailableTransform,
			JsdocTypePredicate: notAvailableTransform,
			JsdocTypeMappedType: notAvailableTransform,
			JsdocTypeIndexSignature: notAvailableTransform,
			JsdocTypeAsserts: notAvailableTransform,
			JsdocTypeReadonlyArray: notAvailableTransform,
			JsdocTypeAssertsPlain: notAvailableTransform,
			JsdocTypeConditional: notAvailableTransform,
			JsdocTypeTypeParameter: notAvailableTransform
		};
		function jtpTransform(result) {
			return transform(jtpRules, result);
		}
		function identityTransformRules() {
			return {
				JsdocTypeIntersection: (result, transform) => ({
					type: "JsdocTypeIntersection",
					elements: result.elements.map(transform)
				}),
				JsdocTypeGeneric: (result, transform) => ({
					type: "JsdocTypeGeneric",
					left: transform(result.left),
					elements: result.elements.map(transform),
					meta: {
						dot: result.meta.dot,
						brackets: result.meta.brackets
					}
				}),
				JsdocTypeNullable: (result) => result,
				JsdocTypeUnion: (result, transform) => ({
					type: "JsdocTypeUnion",
					elements: result.elements.map(transform)
				}),
				JsdocTypeUnknown: (result) => result,
				JsdocTypeUndefined: (result) => result,
				JsdocTypeTypeof: (result, transform) => ({
					type: "JsdocTypeTypeof",
					element: transform(result.element)
				}),
				JsdocTypeSymbol: (result, transform) => {
					const transformed = {
						type: "JsdocTypeSymbol",
						value: result.value
					};
					if (result.element !== void 0) transformed.element = transform(result.element);
					return transformed;
				},
				JsdocTypeOptional: (result, transform) => ({
					type: "JsdocTypeOptional",
					element: transform(result.element),
					meta: { position: result.meta.position }
				}),
				JsdocTypeObject: (result, transform) => ({
					type: "JsdocTypeObject",
					meta: { separator: "comma" },
					elements: result.elements.map(transform)
				}),
				JsdocTypeNumber: (result) => result,
				JsdocTypeNull: (result) => result,
				JsdocTypeNotNullable: (result, transform) => ({
					type: "JsdocTypeNotNullable",
					element: transform(result.element),
					meta: { position: result.meta.position }
				}),
				JsdocTypeSpecialNamePath: (result) => result,
				JsdocTypeObjectField: (result, transform) => ({
					type: "JsdocTypeObjectField",
					key: result.key,
					right: result.right === void 0 ? void 0 : transform(result.right),
					optional: result.optional,
					readonly: result.readonly,
					meta: result.meta
				}),
				JsdocTypeJsdocObjectField: (result, transform) => ({
					type: "JsdocTypeJsdocObjectField",
					left: transform(result.left),
					right: transform(result.right)
				}),
				JsdocTypeKeyValue: (result, transform) => {
					return {
						type: "JsdocTypeKeyValue",
						key: result.key,
						right: result.right === void 0 ? void 0 : transform(result.right),
						optional: result.optional,
						variadic: result.variadic
					};
				},
				JsdocTypeImport: (result, transform) => ({
					type: "JsdocTypeImport",
					element: transform(result.element)
				}),
				JsdocTypeAny: (result) => result,
				JsdocTypeStringValue: (result) => result,
				JsdocTypeNamePath: (result) => result,
				JsdocTypeVariadic: (result, transform) => {
					const transformed = {
						type: "JsdocTypeVariadic",
						meta: {
							position: result.meta.position,
							squareBrackets: result.meta.squareBrackets
						}
					};
					if (result.element !== void 0) transformed.element = transform(result.element);
					return transformed;
				},
				JsdocTypeTuple: (result, transform) => ({
					type: "JsdocTypeTuple",
					elements: result.elements.map(transform)
				}),
				JsdocTypeName: (result) => result,
				JsdocTypeFunction: (result, transform) => {
					const transformed = {
						type: "JsdocTypeFunction",
						arrow: result.arrow,
						parameters: result.parameters.map(transform),
						constructor: result.constructor,
						parenthesis: result.parenthesis
					};
					if (result.returnType !== void 0) transformed.returnType = transform(result.returnType);
					return transformed;
				},
				JsdocTypeKeyof: (result, transform) => ({
					type: "JsdocTypeKeyof",
					element: transform(result.element)
				}),
				JsdocTypeParenthesis: (result, transform) => ({
					type: "JsdocTypeParenthesis",
					element: transform(result.element)
				}),
				JsdocTypeProperty: (result) => result,
				JsdocTypePredicate: (result, transform) => ({
					type: "JsdocTypePredicate",
					left: transform(result.left),
					right: transform(result.right)
				}),
				JsdocTypeIndexSignature: (result, transform) => ({
					type: "JsdocTypeIndexSignature",
					key: result.key,
					right: transform(result.right)
				}),
				JsdocTypeMappedType: (result, transform) => ({
					type: "JsdocTypeMappedType",
					key: result.key,
					right: transform(result.right)
				}),
				JsdocTypeAsserts: (result, transform) => ({
					type: "JsdocTypeAsserts",
					left: transform(result.left),
					right: transform(result.right)
				}),
				JsdocTypeReadonlyArray: (result, transform) => ({
					type: "JsdocTypeReadonlyArray",
					element: transform(result.element)
				}),
				JsdocTypeAssertsPlain: (result, transform) => ({
					type: "JsdocTypeAssertsPlain",
					element: transform(result.element)
				}),
				JsdocTypeConditional: (result, transform) => ({
					type: "JsdocTypeConditional",
					checksType: transform(result.checksType),
					extendsType: transform(result.extendsType),
					trueType: transform(result.trueType),
					falseType: transform(result.falseType)
				}),
				JsdocTypeTypeParameter: (result, transform) => ({
					type: "JsdocTypeTypeParameter",
					name: transform(result.name),
					constraint: result.constraint !== void 0 ? transform(result.constraint) : void 0,
					defaultValue: result.defaultValue !== void 0 ? transform(result.defaultValue) : void 0
				})
			};
		}
		const visitorKeys = {
			JsdocTypeAny: [],
			JsdocTypeFunction: ["parameters", "returnType"],
			JsdocTypeGeneric: ["left", "elements"],
			JsdocTypeImport: [],
			JsdocTypeIndexSignature: ["right"],
			JsdocTypeIntersection: ["elements"],
			JsdocTypeKeyof: ["element"],
			JsdocTypeKeyValue: ["right"],
			JsdocTypeMappedType: ["right"],
			JsdocTypeName: [],
			JsdocTypeNamePath: ["left", "right"],
			JsdocTypeNotNullable: ["element"],
			JsdocTypeNull: [],
			JsdocTypeNullable: ["element"],
			JsdocTypeNumber: [],
			JsdocTypeObject: ["elements"],
			JsdocTypeObjectField: ["right"],
			JsdocTypeJsdocObjectField: ["left", "right"],
			JsdocTypeOptional: ["element"],
			JsdocTypeParenthesis: ["element"],
			JsdocTypeSpecialNamePath: [],
			JsdocTypeStringValue: [],
			JsdocTypeSymbol: ["element"],
			JsdocTypeTuple: ["elements"],
			JsdocTypeTypeof: ["element"],
			JsdocTypeUndefined: [],
			JsdocTypeUnion: ["elements"],
			JsdocTypeUnknown: [],
			JsdocTypeVariadic: ["element"],
			JsdocTypeProperty: [],
			JsdocTypePredicate: ["left", "right"],
			JsdocTypeAsserts: ["left", "right"],
			JsdocTypeReadonlyArray: ["element"],
			JsdocTypeAssertsPlain: ["element"],
			JsdocTypeConditional: [
				"checksType",
				"extendsType",
				"trueType",
				"falseType"
			],
			JsdocTypeTypeParameter: [
				"name",
				"constraint",
				"defaultValue"
			]
		};
		function _traverse(node, parentNode, property, onEnter, onLeave) {
			onEnter === null || onEnter === void 0 || onEnter(node, parentNode, property);
			const keysToVisit = visitorKeys[node.type];
			for (const key of keysToVisit) {
				const value = node[key];
				if (value !== void 0) if (Array.isArray(value)) for (const element of value) _traverse(element, node, key, onEnter, onLeave);
				else _traverse(value, node, key, onEnter, onLeave);
			}
			onLeave === null || onLeave === void 0 || onLeave(node, parentNode, property);
		}
		/**
		* A function to traverse an AST. It traverses it depth first.
		* @param node the node to start traversing at.
		* @param onEnter node visitor function that will be called on entering the node. This corresponds to preorder traversing.
		* @param onLeave node visitor function that will be called on leaving the node. This corresponds to postorder traversing.
		*/
		function traverse(node, onEnter, onLeave) {
			_traverse(node, void 0, void 0, onEnter, onLeave);
		}
		exports$1.catharsisTransform = catharsisTransform;
		exports$1.identityTransformRules = identityTransformRules;
		exports$1.jtpTransform = jtpTransform;
		exports$1.parse = parse;
		exports$1.stringify = stringify;
		exports$1.stringifyRules = stringifyRules;
		exports$1.transform = transform;
		exports$1.traverse = traverse;
		exports$1.tryParse = tryParse;
		exports$1.visitorKeys = visitorKeys;
	}));
}));
//#endregion
export { pickBy as $, string as A, init_dist$1 as B, object as C, record as D, pipe as E, init_index_browser as F, $ as G, init_accessible_name as H, nanoid as I, init_isEqual as J, init_dist$2 as K, require_css_escape as L, unknown as M, variant as N, safeInteger as O, void_ as P, init_pickBy as Q, require_redent as R, number as S, picklist as T, computeAccessibleDescription as U, computeAccessibleName as V, init_accessible_description as W, require_memoizerific as X, isEqual as Y, init_object as Z, init_dist as _, stringify$1 as a, init_tiny_invariant as at, minLength as b, init_slash as c, isJSON as ct, init_deepsignal_core_module as d, dedent as dt, init_mapValues as et, l as f, init_esm as ft, description as g, custom as h, init_stringify as i, require_picocolors_browser as it, undefined_ as j, safeParse as k, slash as l, parse$1 as lt, check as m, init_es6 as n, init_isPlainObject as nt, init_parse as o, invariant as ot, array as p, init_predicate as q, init_main as r, isPlainObject as rt, parse as s, init_dist$3 as st, require_dist as t, mapValues as tt, g as u, stringify$2 as ut, literal as v, optional as w, minValue as x, looseObject as y, require_lz_string as z };
