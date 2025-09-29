import { createEntityAdapter, createAsyncThunk, createSlice, createSelector, configureStore } from "@reduxjs/toolkit";
var axios$1 = { exports: {} };
var bind$2 = function bind(fn, thisArg) {
  return function wrap() {
    var args = new Array(arguments.length);
    for (var i = 0; i < args.length; i++) {
      args[i] = arguments[i];
    }
    return fn.apply(thisArg, args);
  };
};
var bind$1 = bind$2;
var toString = Object.prototype.toString;
function isArray(val) {
  return toString.call(val) === "[object Array]";
}
function isUndefined(val) {
  return typeof val === "undefined";
}
function isBuffer(val) {
  return val !== null && !isUndefined(val) && val.constructor !== null && !isUndefined(val.constructor) && typeof val.constructor.isBuffer === "function" && val.constructor.isBuffer(val);
}
function isArrayBuffer(val) {
  return toString.call(val) === "[object ArrayBuffer]";
}
function isFormData(val) {
  return typeof FormData !== "undefined" && val instanceof FormData;
}
function isArrayBufferView(val) {
  var result;
  if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView) {
    result = ArrayBuffer.isView(val);
  } else {
    result = val && val.buffer && val.buffer instanceof ArrayBuffer;
  }
  return result;
}
function isString(val) {
  return typeof val === "string";
}
function isNumber(val) {
  return typeof val === "number";
}
function isObject(val) {
  return val !== null && typeof val === "object";
}
function isPlainObject(val) {
  if (toString.call(val) !== "[object Object]") {
    return false;
  }
  var prototype = Object.getPrototypeOf(val);
  return prototype === null || prototype === Object.prototype;
}
function isDate(val) {
  return toString.call(val) === "[object Date]";
}
function isFile(val) {
  return toString.call(val) === "[object File]";
}
function isBlob(val) {
  return toString.call(val) === "[object Blob]";
}
function isFunction(val) {
  return toString.call(val) === "[object Function]";
}
function isStream(val) {
  return isObject(val) && isFunction(val.pipe);
}
function isURLSearchParams(val) {
  return typeof URLSearchParams !== "undefined" && val instanceof URLSearchParams;
}
function trim(str) {
  return str.trim ? str.trim() : str.replace(/^\s+|\s+$/g, "");
}
function isStandardBrowserEnv() {
  if (typeof navigator !== "undefined" && (navigator.product === "ReactNative" || navigator.product === "NativeScript" || navigator.product === "NS")) {
    return false;
  }
  return typeof window !== "undefined" && typeof document !== "undefined";
}
function forEach(obj, fn) {
  if (obj === null || typeof obj === "undefined") {
    return;
  }
  if (typeof obj !== "object") {
    obj = [obj];
  }
  if (isArray(obj)) {
    for (var i = 0, l = obj.length; i < l; i++) {
      fn.call(null, obj[i], i, obj);
    }
  } else {
    for (var key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        fn.call(null, obj[key], key, obj);
      }
    }
  }
}
function merge() {
  var result = {};
  function assignValue(val, key) {
    if (isPlainObject(result[key]) && isPlainObject(val)) {
      result[key] = merge(result[key], val);
    } else if (isPlainObject(val)) {
      result[key] = merge({}, val);
    } else if (isArray(val)) {
      result[key] = val.slice();
    } else {
      result[key] = val;
    }
  }
  for (var i = 0, l = arguments.length; i < l; i++) {
    forEach(arguments[i], assignValue);
  }
  return result;
}
function extend(a, b, thisArg) {
  forEach(b, function assignValue(val, key) {
    if (thisArg && typeof val === "function") {
      a[key] = bind$1(val, thisArg);
    } else {
      a[key] = val;
    }
  });
  return a;
}
function stripBOM(content) {
  if (content.charCodeAt(0) === 65279) {
    content = content.slice(1);
  }
  return content;
}
var utils$d = {
  isArray,
  isArrayBuffer,
  isBuffer,
  isFormData,
  isArrayBufferView,
  isString,
  isNumber,
  isObject,
  isPlainObject,
  isUndefined,
  isDate,
  isFile,
  isBlob,
  isFunction,
  isStream,
  isURLSearchParams,
  isStandardBrowserEnv,
  forEach,
  merge,
  extend,
  trim,
  stripBOM
};
var utils$c = utils$d;
function encode(val) {
  return encodeURIComponent(val).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]");
}
var buildURL$2 = function buildURL(url, params, paramsSerializer) {
  if (!params) {
    return url;
  }
  var serializedParams;
  if (paramsSerializer) {
    serializedParams = paramsSerializer(params);
  } else if (utils$c.isURLSearchParams(params)) {
    serializedParams = params.toString();
  } else {
    var parts = [];
    utils$c.forEach(params, function serialize(val, key) {
      if (val === null || typeof val === "undefined") {
        return;
      }
      if (utils$c.isArray(val)) {
        key = key + "[]";
      } else {
        val = [val];
      }
      utils$c.forEach(val, function parseValue(v) {
        if (utils$c.isDate(v)) {
          v = v.toISOString();
        } else if (utils$c.isObject(v)) {
          v = JSON.stringify(v);
        }
        parts.push(encode(key) + "=" + encode(v));
      });
    });
    serializedParams = parts.join("&");
  }
  if (serializedParams) {
    var hashmarkIndex = url.indexOf("#");
    if (hashmarkIndex !== -1) {
      url = url.slice(0, hashmarkIndex);
    }
    url += (url.indexOf("?") === -1 ? "?" : "&") + serializedParams;
  }
  return url;
};
var utils$b = utils$d;
function InterceptorManager$1() {
  this.handlers = [];
}
InterceptorManager$1.prototype.use = function use(fulfilled, rejected, options) {
  this.handlers.push({
    fulfilled,
    rejected,
    synchronous: options ? options.synchronous : false,
    runWhen: options ? options.runWhen : null
  });
  return this.handlers.length - 1;
};
InterceptorManager$1.prototype.eject = function eject(id) {
  if (this.handlers[id]) {
    this.handlers[id] = null;
  }
};
InterceptorManager$1.prototype.forEach = function forEach2(fn) {
  utils$b.forEach(this.handlers, function forEachHandler(h) {
    if (h !== null) {
      fn(h);
    }
  });
};
var InterceptorManager_1 = InterceptorManager$1;
var utils$a = utils$d;
var normalizeHeaderName$1 = function normalizeHeaderName(headers, normalizedName) {
  utils$a.forEach(headers, function processHeader(value, name2) {
    if (name2 !== normalizedName && name2.toUpperCase() === normalizedName.toUpperCase()) {
      headers[normalizedName] = value;
      delete headers[name2];
    }
  });
};
var enhanceError$2 = function enhanceError(error, config, code, request2, response) {
  error.config = config;
  if (code) {
    error.code = code;
  }
  error.request = request2;
  error.response = response;
  error.isAxiosError = true;
  error.toJSON = function toJSON() {
    return {
      message: this.message,
      name: this.name,
      description: this.description,
      number: this.number,
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      config: this.config,
      code: this.code
    };
  };
  return error;
};
var enhanceError$1 = enhanceError$2;
var createError$2 = function createError(message, config, code, request2, response) {
  var error = new Error(message);
  return enhanceError$1(error, config, code, request2, response);
};
var createError$1 = createError$2;
var settle$1 = function settle(resolve, reject, response) {
  var validateStatus2 = response.config.validateStatus;
  if (!response.status || !validateStatus2 || validateStatus2(response.status)) {
    resolve(response);
  } else {
    reject(createError$1(
      "Request failed with status code " + response.status,
      response.config,
      null,
      response.request,
      response
    ));
  }
};
var utils$9 = utils$d;
var cookies$1 = utils$9.isStandardBrowserEnv() ? function standardBrowserEnv() {
  return {
    write: function write(name2, value, expires, path, domain, secure) {
      var cookie = [];
      cookie.push(name2 + "=" + encodeURIComponent(value));
      if (utils$9.isNumber(expires)) {
        cookie.push("expires=" + new Date(expires).toGMTString());
      }
      if (utils$9.isString(path)) {
        cookie.push("path=" + path);
      }
      if (utils$9.isString(domain)) {
        cookie.push("domain=" + domain);
      }
      if (secure === true) {
        cookie.push("secure");
      }
      document.cookie = cookie.join("; ");
    },
    read: function read(name2) {
      var match = document.cookie.match(new RegExp("(^|;\\s*)(" + name2 + ")=([^;]*)"));
      return match ? decodeURIComponent(match[3]) : null;
    },
    remove: function remove(name2) {
      this.write(name2, "", Date.now() - 864e5);
    }
  };
}() : function nonStandardBrowserEnv() {
  return {
    write: function write() {
    },
    read: function read() {
      return null;
    },
    remove: function remove() {
    }
  };
}();
var isAbsoluteURL$1 = function isAbsoluteURL(url) {
  return /^([a-z][a-z\d\+\-\.]*:)?\/\//i.test(url);
};
var combineURLs$1 = function combineURLs(baseURL, relativeURL) {
  return relativeURL ? baseURL.replace(/\/+$/, "") + "/" + relativeURL.replace(/^\/+/, "") : baseURL;
};
var isAbsoluteURL2 = isAbsoluteURL$1;
var combineURLs2 = combineURLs$1;
var buildFullPath$1 = function buildFullPath(baseURL, requestedURL) {
  if (baseURL && !isAbsoluteURL2(requestedURL)) {
    return combineURLs2(baseURL, requestedURL);
  }
  return requestedURL;
};
var utils$8 = utils$d;
var ignoreDuplicateOf = [
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent"
];
var parseHeaders$1 = function parseHeaders(headers) {
  var parsed = {};
  var key;
  var val;
  var i;
  if (!headers) {
    return parsed;
  }
  utils$8.forEach(headers.split("\n"), function parser(line) {
    i = line.indexOf(":");
    key = utils$8.trim(line.substr(0, i)).toLowerCase();
    val = utils$8.trim(line.substr(i + 1));
    if (key) {
      if (parsed[key] && ignoreDuplicateOf.indexOf(key) >= 0) {
        return;
      }
      if (key === "set-cookie") {
        parsed[key] = (parsed[key] ? parsed[key] : []).concat([val]);
      } else {
        parsed[key] = parsed[key] ? parsed[key] + ", " + val : val;
      }
    }
  });
  return parsed;
};
var utils$7 = utils$d;
var isURLSameOrigin$1 = utils$7.isStandardBrowserEnv() ? function standardBrowserEnv2() {
  var msie = /(msie|trident)/i.test(navigator.userAgent);
  var urlParsingNode = document.createElement("a");
  var originURL;
  function resolveURL(url) {
    var href = url;
    if (msie) {
      urlParsingNode.setAttribute("href", href);
      href = urlParsingNode.href;
    }
    urlParsingNode.setAttribute("href", href);
    return {
      href: urlParsingNode.href,
      protocol: urlParsingNode.protocol ? urlParsingNode.protocol.replace(/:$/, "") : "",
      host: urlParsingNode.host,
      search: urlParsingNode.search ? urlParsingNode.search.replace(/^\?/, "") : "",
      hash: urlParsingNode.hash ? urlParsingNode.hash.replace(/^#/, "") : "",
      hostname: urlParsingNode.hostname,
      port: urlParsingNode.port,
      pathname: urlParsingNode.pathname.charAt(0) === "/" ? urlParsingNode.pathname : "/" + urlParsingNode.pathname
    };
  }
  originURL = resolveURL(window.location.href);
  return function isURLSameOrigin2(requestURL) {
    var parsed = utils$7.isString(requestURL) ? resolveURL(requestURL) : requestURL;
    return parsed.protocol === originURL.protocol && parsed.host === originURL.host;
  };
}() : function nonStandardBrowserEnv2() {
  return function isURLSameOrigin2() {
    return true;
  };
}();
var utils$6 = utils$d;
var settle2 = settle$1;
var cookies = cookies$1;
var buildURL$1 = buildURL$2;
var buildFullPath2 = buildFullPath$1;
var parseHeaders2 = parseHeaders$1;
var isURLSameOrigin = isURLSameOrigin$1;
var createError2 = createError$2;
var xhr = function xhrAdapter(config) {
  return new Promise(function dispatchXhrRequest(resolve, reject) {
    var requestData = config.data;
    var requestHeaders = config.headers;
    var responseType = config.responseType;
    if (utils$6.isFormData(requestData)) {
      delete requestHeaders["Content-Type"];
    }
    var request2 = new XMLHttpRequest();
    if (config.auth) {
      var username = config.auth.username || "";
      var password = config.auth.password ? unescape(encodeURIComponent(config.auth.password)) : "";
      requestHeaders.Authorization = "Basic " + btoa(username + ":" + password);
    }
    var fullPath = buildFullPath2(config.baseURL, config.url);
    request2.open(config.method.toUpperCase(), buildURL$1(fullPath, config.params, config.paramsSerializer), true);
    request2.timeout = config.timeout;
    function onloadend() {
      if (!request2) {
        return;
      }
      var responseHeaders = "getAllResponseHeaders" in request2 ? parseHeaders2(request2.getAllResponseHeaders()) : null;
      var responseData = !responseType || responseType === "text" || responseType === "json" ? request2.responseText : request2.response;
      var response = {
        data: responseData,
        status: request2.status,
        statusText: request2.statusText,
        headers: responseHeaders,
        config,
        request: request2
      };
      settle2(resolve, reject, response);
      request2 = null;
    }
    if ("onloadend" in request2) {
      request2.onloadend = onloadend;
    } else {
      request2.onreadystatechange = function handleLoad() {
        if (!request2 || request2.readyState !== 4) {
          return;
        }
        if (request2.status === 0 && !(request2.responseURL && request2.responseURL.indexOf("file:") === 0)) {
          return;
        }
        setTimeout(onloadend);
      };
    }
    request2.onabort = function handleAbort() {
      if (!request2) {
        return;
      }
      reject(createError2("Request aborted", config, "ECONNABORTED", request2));
      request2 = null;
    };
    request2.onerror = function handleError() {
      reject(createError2("Network Error", config, null, request2));
      request2 = null;
    };
    request2.ontimeout = function handleTimeout() {
      var timeoutErrorMessage = "timeout of " + config.timeout + "ms exceeded";
      if (config.timeoutErrorMessage) {
        timeoutErrorMessage = config.timeoutErrorMessage;
      }
      reject(createError2(
        timeoutErrorMessage,
        config,
        config.transitional && config.transitional.clarifyTimeoutError ? "ETIMEDOUT" : "ECONNABORTED",
        request2
      ));
      request2 = null;
    };
    if (utils$6.isStandardBrowserEnv()) {
      var xsrfValue = (config.withCredentials || isURLSameOrigin(fullPath)) && config.xsrfCookieName ? cookies.read(config.xsrfCookieName) : void 0;
      if (xsrfValue) {
        requestHeaders[config.xsrfHeaderName] = xsrfValue;
      }
    }
    if ("setRequestHeader" in request2) {
      utils$6.forEach(requestHeaders, function setRequestHeader(val, key) {
        if (typeof requestData === "undefined" && key.toLowerCase() === "content-type") {
          delete requestHeaders[key];
        } else {
          request2.setRequestHeader(key, val);
        }
      });
    }
    if (!utils$6.isUndefined(config.withCredentials)) {
      request2.withCredentials = !!config.withCredentials;
    }
    if (responseType && responseType !== "json") {
      request2.responseType = config.responseType;
    }
    if (typeof config.onDownloadProgress === "function") {
      request2.addEventListener("progress", config.onDownloadProgress);
    }
    if (typeof config.onUploadProgress === "function" && request2.upload) {
      request2.upload.addEventListener("progress", config.onUploadProgress);
    }
    if (config.cancelToken) {
      config.cancelToken.promise.then(function onCanceled(cancel) {
        if (!request2) {
          return;
        }
        request2.abort();
        reject(cancel);
        request2 = null;
      });
    }
    if (!requestData) {
      requestData = null;
    }
    request2.send(requestData);
  });
};
var utils$5 = utils$d;
var normalizeHeaderName2 = normalizeHeaderName$1;
var enhanceError2 = enhanceError$2;
var DEFAULT_CONTENT_TYPE = {
  "Content-Type": "application/x-www-form-urlencoded"
};
function setContentTypeIfUnset(headers, value) {
  if (!utils$5.isUndefined(headers) && utils$5.isUndefined(headers["Content-Type"])) {
    headers["Content-Type"] = value;
  }
}
function getDefaultAdapter() {
  var adapter;
  if (typeof XMLHttpRequest !== "undefined") {
    adapter = xhr;
  } else if (typeof process !== "undefined" && Object.prototype.toString.call(process) === "[object process]") {
    adapter = xhr;
  }
  return adapter;
}
function stringifySafely(rawValue, parser, encoder) {
  if (utils$5.isString(rawValue)) {
    try {
      (parser || JSON.parse)(rawValue);
      return utils$5.trim(rawValue);
    } catch (e) {
      if (e.name !== "SyntaxError") {
        throw e;
      }
    }
  }
  return (encoder || JSON.stringify)(rawValue);
}
var defaults$3 = {
  transitional: {
    silentJSONParsing: true,
    forcedJSONParsing: true,
    clarifyTimeoutError: false
  },
  adapter: getDefaultAdapter(),
  transformRequest: [function transformRequest(data, headers) {
    normalizeHeaderName2(headers, "Accept");
    normalizeHeaderName2(headers, "Content-Type");
    if (utils$5.isFormData(data) || utils$5.isArrayBuffer(data) || utils$5.isBuffer(data) || utils$5.isStream(data) || utils$5.isFile(data) || utils$5.isBlob(data)) {
      return data;
    }
    if (utils$5.isArrayBufferView(data)) {
      return data.buffer;
    }
    if (utils$5.isURLSearchParams(data)) {
      setContentTypeIfUnset(headers, "application/x-www-form-urlencoded;charset=utf-8");
      return data.toString();
    }
    if (utils$5.isObject(data) || headers && headers["Content-Type"] === "application/json") {
      setContentTypeIfUnset(headers, "application/json");
      return stringifySafely(data);
    }
    return data;
  }],
  transformResponse: [function transformResponse(data) {
    var transitional2 = this.transitional;
    var silentJSONParsing = transitional2 && transitional2.silentJSONParsing;
    var forcedJSONParsing = transitional2 && transitional2.forcedJSONParsing;
    var strictJSONParsing = !silentJSONParsing && this.responseType === "json";
    if (strictJSONParsing || forcedJSONParsing && utils$5.isString(data) && data.length) {
      try {
        return JSON.parse(data);
      } catch (e) {
        if (strictJSONParsing) {
          if (e.name === "SyntaxError") {
            throw enhanceError2(e, this, "E_JSON_PARSE");
          }
          throw e;
        }
      }
    }
    return data;
  }],
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  validateStatus: function validateStatus(status) {
    return status >= 200 && status < 300;
  }
};
defaults$3.headers = {
  common: {
    "Accept": "application/json, text/plain, */*"
  }
};
utils$5.forEach(["delete", "get", "head"], function forEachMethodNoData(method) {
  defaults$3.headers[method] = {};
});
utils$5.forEach(["post", "put", "patch"], function forEachMethodWithData(method) {
  defaults$3.headers[method] = utils$5.merge(DEFAULT_CONTENT_TYPE);
});
var defaults_1 = defaults$3;
var utils$4 = utils$d;
var defaults$2 = defaults_1;
var transformData$1 = function transformData(data, headers, fns) {
  var context = this || defaults$2;
  utils$4.forEach(fns, function transform(fn) {
    data = fn.call(context, data, headers);
  });
  return data;
};
var isCancel$1 = function isCancel(value) {
  return !!(value && value.__CANCEL__);
};
var utils$3 = utils$d;
var transformData2 = transformData$1;
var isCancel2 = isCancel$1;
var defaults$1 = defaults_1;
function throwIfCancellationRequested(config) {
  if (config.cancelToken) {
    config.cancelToken.throwIfRequested();
  }
}
var dispatchRequest$1 = function dispatchRequest(config) {
  throwIfCancellationRequested(config);
  config.headers = config.headers || {};
  config.data = transformData2.call(
    config,
    config.data,
    config.headers,
    config.transformRequest
  );
  config.headers = utils$3.merge(
    config.headers.common || {},
    config.headers[config.method] || {},
    config.headers
  );
  utils$3.forEach(
    ["delete", "get", "head", "post", "put", "patch", "common"],
    function cleanHeaderConfig(method) {
      delete config.headers[method];
    }
  );
  var adapter = config.adapter || defaults$1.adapter;
  return adapter(config).then(function onAdapterResolution(response) {
    throwIfCancellationRequested(config);
    response.data = transformData2.call(
      config,
      response.data,
      response.headers,
      config.transformResponse
    );
    return response;
  }, function onAdapterRejection(reason) {
    if (!isCancel2(reason)) {
      throwIfCancellationRequested(config);
      if (reason && reason.response) {
        reason.response.data = transformData2.call(
          config,
          reason.response.data,
          reason.response.headers,
          config.transformResponse
        );
      }
    }
    return Promise.reject(reason);
  });
};
var utils$2 = utils$d;
var mergeConfig$2 = function mergeConfig(config1, config2) {
  config2 = config2 || {};
  var config = {};
  var valueFromConfig2Keys = ["url", "method", "data"];
  var mergeDeepPropertiesKeys = ["headers", "auth", "proxy", "params"];
  var defaultToConfig2Keys = [
    "baseURL",
    "transformRequest",
    "transformResponse",
    "paramsSerializer",
    "timeout",
    "timeoutMessage",
    "withCredentials",
    "adapter",
    "responseType",
    "xsrfCookieName",
    "xsrfHeaderName",
    "onUploadProgress",
    "onDownloadProgress",
    "decompress",
    "maxContentLength",
    "maxBodyLength",
    "maxRedirects",
    "transport",
    "httpAgent",
    "httpsAgent",
    "cancelToken",
    "socketPath",
    "responseEncoding"
  ];
  var directMergeKeys = ["validateStatus"];
  function getMergedValue(target, source2) {
    if (utils$2.isPlainObject(target) && utils$2.isPlainObject(source2)) {
      return utils$2.merge(target, source2);
    } else if (utils$2.isPlainObject(source2)) {
      return utils$2.merge({}, source2);
    } else if (utils$2.isArray(source2)) {
      return source2.slice();
    }
    return source2;
  }
  function mergeDeepProperties(prop) {
    if (!utils$2.isUndefined(config2[prop])) {
      config[prop] = getMergedValue(config1[prop], config2[prop]);
    } else if (!utils$2.isUndefined(config1[prop])) {
      config[prop] = getMergedValue(void 0, config1[prop]);
    }
  }
  utils$2.forEach(valueFromConfig2Keys, function valueFromConfig2(prop) {
    if (!utils$2.isUndefined(config2[prop])) {
      config[prop] = getMergedValue(void 0, config2[prop]);
    }
  });
  utils$2.forEach(mergeDeepPropertiesKeys, mergeDeepProperties);
  utils$2.forEach(defaultToConfig2Keys, function defaultToConfig2(prop) {
    if (!utils$2.isUndefined(config2[prop])) {
      config[prop] = getMergedValue(void 0, config2[prop]);
    } else if (!utils$2.isUndefined(config1[prop])) {
      config[prop] = getMergedValue(void 0, config1[prop]);
    }
  });
  utils$2.forEach(directMergeKeys, function merge2(prop) {
    if (prop in config2) {
      config[prop] = getMergedValue(config1[prop], config2[prop]);
    } else if (prop in config1) {
      config[prop] = getMergedValue(void 0, config1[prop]);
    }
  });
  var axiosKeys = valueFromConfig2Keys.concat(mergeDeepPropertiesKeys).concat(defaultToConfig2Keys).concat(directMergeKeys);
  var otherKeys = Object.keys(config1).concat(Object.keys(config2)).filter(function filterAxiosKeys(key) {
    return axiosKeys.indexOf(key) === -1;
  });
  utils$2.forEach(otherKeys, mergeDeepProperties);
  return config;
};
const _args = [
  [
    "axios@0.21.4",
    "C:\\Users\\zhoud\\codes\\api-build-example"
  ]
];
const _from = "axios@0.21.4";
const _id = "axios@0.21.4";
const _inBundle = false;
const _integrity = "sha512-ut5vewkiu8jjGBdqpM44XxjuCjq9LAKeHVmoVfHVzy8eHgxxq8SbAVQNovDA8mVi05kP0Ea/n/UzcSHcTJQfNg==";
const _location = "/axios";
const _phantomChildren = {};
const _requested = {
  type: "version",
  registry: true,
  raw: "axios@0.21.4",
  name: "axios",
  escapedName: "axios",
  rawSpec: "0.21.4",
  saveSpec: null,
  fetchSpec: "0.21.4"
};
const _requiredBy = [
  "/"
];
const _resolved = "https://registry.npmmirror.com/axios/-/axios-0.21.4.tgz";
const _spec = "0.21.4";
const _where = "C:\\Users\\zhoud\\codes\\api-build-example";
const author = {
  name: "Matt Zabriskie"
};
const browser = {
  "./lib/adapters/http.js": "./lib/adapters/xhr.js"
};
const bugs = {
  url: "https://github.com/axios/axios/issues"
};
const bundlesize = [
  {
    path: "./dist/axios.min.js",
    threshold: "5kB"
  }
];
const dependencies = {
  "follow-redirects": "^1.14.0"
};
const description = "Promise based HTTP client for the browser and node.js";
const devDependencies = {
  coveralls: "^3.0.0",
  "es6-promise": "^4.2.4",
  grunt: "^1.3.0",
  "grunt-banner": "^0.6.0",
  "grunt-cli": "^1.2.0",
  "grunt-contrib-clean": "^1.1.0",
  "grunt-contrib-watch": "^1.0.0",
  "grunt-eslint": "^23.0.0",
  "grunt-karma": "^4.0.0",
  "grunt-mocha-test": "^0.13.3",
  "grunt-ts": "^6.0.0-beta.19",
  "grunt-webpack": "^4.0.2",
  "istanbul-instrumenter-loader": "^1.0.0",
  "jasmine-core": "^2.4.1",
  karma: "^6.3.2",
  "karma-chrome-launcher": "^3.1.0",
  "karma-firefox-launcher": "^2.1.0",
  "karma-jasmine": "^1.1.1",
  "karma-jasmine-ajax": "^0.1.13",
  "karma-safari-launcher": "^1.0.0",
  "karma-sauce-launcher": "^4.3.6",
  "karma-sinon": "^1.0.5",
  "karma-sourcemap-loader": "^0.3.8",
  "karma-webpack": "^4.0.2",
  "load-grunt-tasks": "^3.5.2",
  minimist: "^1.2.0",
  mocha: "^8.2.1",
  sinon: "^4.5.0",
  "terser-webpack-plugin": "^4.2.3",
  typescript: "^4.0.5",
  "url-search-params": "^0.10.0",
  webpack: "^4.44.2",
  "webpack-dev-server": "^3.11.0"
};
const homepage = "https://axios-http.com";
const jsdelivr = "dist/axios.min.js";
const keywords = [
  "xhr",
  "http",
  "ajax",
  "promise",
  "node"
];
const license = "MIT";
const main = "index.js";
const name = "axios";
const repository = {
  type: "git",
  url: "git+https://github.com/axios/axios.git"
};
const scripts = {
  build: "NODE_ENV=production grunt build",
  coveralls: "cat coverage/lcov.info | ./node_modules/coveralls/bin/coveralls.js",
  examples: "node ./examples/server.js",
  fix: "eslint --fix lib/**/*.js",
  postversion: "git push && git push --tags",
  preversion: "npm test",
  start: "node ./sandbox/server.js",
  test: "grunt test",
  version: "npm run build && grunt version && git add -A dist && git add CHANGELOG.md bower.json package.json"
};
const typings = "./index.d.ts";
const unpkg = "dist/axios.min.js";
const version = "0.21.4";
var require$$0 = {
  _args,
  _from,
  _id,
  _inBundle,
  _integrity,
  _location,
  _phantomChildren,
  _requested,
  _requiredBy,
  _resolved,
  _spec,
  _where,
  author,
  browser,
  bugs,
  bundlesize,
  dependencies,
  description,
  devDependencies,
  homepage,
  jsdelivr,
  keywords,
  license,
  main,
  name,
  repository,
  scripts,
  typings,
  unpkg,
  version
};
var pkg = require$$0;
var validators$1 = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach(function(type, i) {
  validators$1[type] = function validator2(thing) {
    return typeof thing === type || "a" + (i < 1 ? "n " : " ") + type;
  };
});
var deprecatedWarnings = {};
var currentVerArr = pkg.version.split(".");
function isOlderVersion(version2, thanVersion) {
  var pkgVersionArr = thanVersion ? thanVersion.split(".") : currentVerArr;
  var destVer = version2.split(".");
  for (var i = 0; i < 3; i++) {
    if (pkgVersionArr[i] > destVer[i]) {
      return true;
    } else if (pkgVersionArr[i] < destVer[i]) {
      return false;
    }
  }
  return false;
}
validators$1.transitional = function transitional(validator2, version2, message) {
  var isDeprecated = version2 && isOlderVersion(version2);
  function formatMessage(opt, desc) {
    return "[Axios v" + pkg.version + "] Transitional option '" + opt + "'" + desc + (message ? ". " + message : "");
  }
  return function(value, opt, opts) {
    if (validator2 === false) {
      throw new Error(formatMessage(opt, " has been removed in " + version2));
    }
    if (isDeprecated && !deprecatedWarnings[opt]) {
      deprecatedWarnings[opt] = true;
      console.warn(
        formatMessage(
          opt,
          " has been deprecated since v" + version2 + " and will be removed in the near future"
        )
      );
    }
    return validator2 ? validator2(value, opt, opts) : true;
  };
};
function assertOptions(options, schema, allowUnknown) {
  if (typeof options !== "object") {
    throw new TypeError("options must be an object");
  }
  var keys = Object.keys(options);
  var i = keys.length;
  while (i-- > 0) {
    var opt = keys[i];
    var validator2 = schema[opt];
    if (validator2) {
      var value = options[opt];
      var result = value === void 0 || validator2(value, opt, options);
      if (result !== true) {
        throw new TypeError("option " + opt + " must be " + result);
      }
      continue;
    }
    if (allowUnknown !== true) {
      throw Error("Unknown option " + opt);
    }
  }
}
var validator$1 = {
  isOlderVersion,
  assertOptions,
  validators: validators$1
};
var utils$1 = utils$d;
var buildURL2 = buildURL$2;
var InterceptorManager = InterceptorManager_1;
var dispatchRequest2 = dispatchRequest$1;
var mergeConfig$1 = mergeConfig$2;
var validator = validator$1;
var validators = validator.validators;
function Axios$1(instanceConfig) {
  this.defaults = instanceConfig;
  this.interceptors = {
    request: new InterceptorManager(),
    response: new InterceptorManager()
  };
}
Axios$1.prototype.request = function request(config) {
  if (typeof config === "string") {
    config = arguments[1] || {};
    config.url = arguments[0];
  } else {
    config = config || {};
  }
  config = mergeConfig$1(this.defaults, config);
  if (config.method) {
    config.method = config.method.toLowerCase();
  } else if (this.defaults.method) {
    config.method = this.defaults.method.toLowerCase();
  } else {
    config.method = "get";
  }
  var transitional2 = config.transitional;
  if (transitional2 !== void 0) {
    validator.assertOptions(transitional2, {
      silentJSONParsing: validators.transitional(validators.boolean, "1.0.0"),
      forcedJSONParsing: validators.transitional(validators.boolean, "1.0.0"),
      clarifyTimeoutError: validators.transitional(validators.boolean, "1.0.0")
    }, false);
  }
  var requestInterceptorChain = [];
  var synchronousRequestInterceptors = true;
  this.interceptors.request.forEach(function unshiftRequestInterceptors(interceptor) {
    if (typeof interceptor.runWhen === "function" && interceptor.runWhen(config) === false) {
      return;
    }
    synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;
    requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
  });
  var responseInterceptorChain = [];
  this.interceptors.response.forEach(function pushResponseInterceptors(interceptor) {
    responseInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
  });
  var promise;
  if (!synchronousRequestInterceptors) {
    var chain = [dispatchRequest2, void 0];
    Array.prototype.unshift.apply(chain, requestInterceptorChain);
    chain = chain.concat(responseInterceptorChain);
    promise = Promise.resolve(config);
    while (chain.length) {
      promise = promise.then(chain.shift(), chain.shift());
    }
    return promise;
  }
  var newConfig = config;
  while (requestInterceptorChain.length) {
    var onFulfilled = requestInterceptorChain.shift();
    var onRejected = requestInterceptorChain.shift();
    try {
      newConfig = onFulfilled(newConfig);
    } catch (error) {
      onRejected(error);
      break;
    }
  }
  try {
    promise = dispatchRequest2(newConfig);
  } catch (error) {
    return Promise.reject(error);
  }
  while (responseInterceptorChain.length) {
    promise = promise.then(responseInterceptorChain.shift(), responseInterceptorChain.shift());
  }
  return promise;
};
Axios$1.prototype.getUri = function getUri(config) {
  config = mergeConfig$1(this.defaults, config);
  return buildURL2(config.url, config.params, config.paramsSerializer).replace(/^\?/, "");
};
utils$1.forEach(["delete", "get", "head", "options"], function forEachMethodNoData2(method) {
  Axios$1.prototype[method] = function(url, config) {
    return this.request(mergeConfig$1(config || {}, {
      method,
      url,
      data: (config || {}).data
    }));
  };
});
utils$1.forEach(["post", "put", "patch"], function forEachMethodWithData2(method) {
  Axios$1.prototype[method] = function(url, data, config) {
    return this.request(mergeConfig$1(config || {}, {
      method,
      url,
      data
    }));
  };
});
var Axios_1 = Axios$1;
function Cancel$1(message) {
  this.message = message;
}
Cancel$1.prototype.toString = function toString2() {
  return "Cancel" + (this.message ? ": " + this.message : "");
};
Cancel$1.prototype.__CANCEL__ = true;
var Cancel_1 = Cancel$1;
var Cancel = Cancel_1;
function CancelToken(executor) {
  if (typeof executor !== "function") {
    throw new TypeError("executor must be a function.");
  }
  var resolvePromise;
  this.promise = new Promise(function promiseExecutor(resolve) {
    resolvePromise = resolve;
  });
  var token = this;
  executor(function cancel(message) {
    if (token.reason) {
      return;
    }
    token.reason = new Cancel(message);
    resolvePromise(token.reason);
  });
}
CancelToken.prototype.throwIfRequested = function throwIfRequested() {
  if (this.reason) {
    throw this.reason;
  }
};
CancelToken.source = function source() {
  var cancel;
  var token = new CancelToken(function executor(c) {
    cancel = c;
  });
  return {
    token,
    cancel
  };
};
var CancelToken_1 = CancelToken;
var spread = function spread2(callback) {
  return function wrap(arr) {
    return callback.apply(null, arr);
  };
};
var isAxiosError = function isAxiosError2(payload) {
  return typeof payload === "object" && payload.isAxiosError === true;
};
var utils = utils$d;
var bind2 = bind$2;
var Axios = Axios_1;
var mergeConfig2 = mergeConfig$2;
var defaults = defaults_1;
function createInstance(defaultConfig) {
  var context = new Axios(defaultConfig);
  var instance = bind2(Axios.prototype.request, context);
  utils.extend(instance, Axios.prototype, context);
  utils.extend(instance, context);
  return instance;
}
var axios = createInstance(defaults);
axios.Axios = Axios;
axios.create = function create(instanceConfig) {
  return createInstance(mergeConfig2(axios.defaults, instanceConfig));
};
axios.Cancel = Cancel_1;
axios.CancelToken = CancelToken_1;
axios.isCancel = isCancel$1;
axios.all = function all(promises) {
  return Promise.all(promises);
};
axios.spread = spread;
axios.isAxiosError = isAxiosError;
axios$1.exports = axios;
axios$1.exports.default = axios;
const API_TYPES = {
  UPLOADED: "uploaded",
  LOWCODE_DB: "lowcode_db",
  LOWCODE_DS: "lowcode_ds"
};
const API_STATUS = {
  DRAFT: "draft",
  PENDING_REVIEW: "pending_review",
  APPROVED: "approved",
  REJECTED: "rejected",
  PUBLISHED: "published",
  DEPRECATED: "deprecated"
};
const apisAdapter = createEntityAdapter({
  selectId: (api) => api.id,
  sortComparer: (a, b) => b.createdAt.localeCompare(a.createdAt)
});
const initialState$9 = {
  apis: [
    {
      id: "api_001",
      name: "\u7528\u6237\u7BA1\u7406API",
      description: "\u7528\u6237\u76F8\u5173\u7684API\u96C6\u5408",
      version: "1.0.0",
      basePath: "/api/v1/users",
      endpoints: [
        {
          id: "endpoint_001",
          name: "\u83B7\u53D6\u7528\u6237\u5217\u8868",
          path: "/",
          method: "GET",
          description: "\u83B7\u53D6\u6240\u6709\u7528\u6237\u5217\u8868",
          parameters: [
            {
              name: "page",
              in: "query",
              description: "\u9875\u7801",
              required: false,
              type: "integer"
            },
            {
              name: "size",
              in: "query",
              description: "\u6BCF\u9875\u6570\u91CF",
              required: false,
              type: "integer"
            }
          ],
          responses: {
            "200": {
              description: "\u6210\u529F\u83B7\u53D6\u7528\u6237\u5217\u8868",
              schema: {
                type: "array",
                items: {
                  $ref: "#/definitions/User"
                }
              }
            }
          }
        }
      ],
      dataset: "dataset_001",
      status: "active",
      createdAt: "2024-03-15T08:00:00Z",
      updatedAt: "2024-03-15T08:00:00Z"
    }
  ],
  status: "idle",
  error: null,
  categories: [],
  selectedCategory: null,
  filters: {
    type: null,
    status: null,
    searchTerm: ""
  }
};
const fetchApis = createAsyncThunk(
  "apis/fetchApis",
  async () => {
    try {
      const apis = JSON.parse(localStorage.getItem("apis")) || [];
      return apis;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const fetchCategories = createAsyncThunk(
  "apis/fetchCategories",
  async () => {
    try {
      return [
        { id: "1", name: "\u7528\u6237\u670D\u52A1", description: "\u7528\u6237\u76F8\u5173\u7684API\u670D\u52A1" },
        { id: "2", name: "\u8BA2\u5355\u670D\u52A1", description: "\u8BA2\u5355\u5904\u7406\u76F8\u5173\u7684API\u670D\u52A1" },
        { id: "3", name: "\u5546\u54C1\u670D\u52A1", description: "\u5546\u54C1\u7BA1\u7406\u76F8\u5173\u7684API\u670D\u52A1" },
        { id: "4", name: "\u652F\u4ED8\u670D\u52A1", description: "\u652F\u4ED8\u76F8\u5173\u7684API\u670D\u52A1" },
        { id: "5", name: "\u6D88\u606F\u670D\u52A1", description: "\u6D88\u606F\u63A8\u9001\u76F8\u5173\u7684API\u670D\u52A1" }
      ];
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const createApi = createAsyncThunk(
  "apis/createApi",
  async (apiData) => {
    try {
      const newApi = {
        ...apiData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        status: apiData.type === API_TYPES.UPLOADED ? API_STATUS.PUBLISHED : API_STATUS.PENDING_REVIEW,
        needsSubscription: apiData.type !== API_TYPES.UPLOADED
      };
      const existingApis = JSON.parse(localStorage.getItem("apis")) || [];
      localStorage.setItem("apis", JSON.stringify([...existingApis, newApi]));
      return newApi;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const updateApiStatus = createAsyncThunk(
  "apis/updateApiStatus",
  async ({ id, status }) => {
    try {
      const apis = JSON.parse(localStorage.getItem("apis")) || [];
      const updatedApis = apis.map(
        (api) => api.id === id ? { ...api, status } : api
      );
      localStorage.setItem("apis", JSON.stringify(updatedApis));
      return { id, changes: { status } };
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const bindDatasetToApi = createAsyncThunk(
  "apis/bindDatasetToApi",
  async ({ apiId, datasetId, datasetName }) => {
    try {
      const apis = JSON.parse(localStorage.getItem("apis")) || [];
      const updatedApis = apis.map(
        (api) => api.id === apiId ? {
          ...api,
          datasetId,
          datasetName,
          isDatasetBound: true,
          type: API_TYPES.LOWCODE_DS
        } : api
      );
      localStorage.setItem("apis", JSON.stringify(updatedApis));
      return {
        id: apiId,
        changes: {
          datasetId,
          datasetName,
          isDatasetBound: true,
          type: API_TYPES.LOWCODE_DS
        }
      };
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const apiSlice = createSlice({
  name: "apis",
  initialState: initialState$9,
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setApiFilters: (state, action) => {
      state.filters = {
        ...state.filters,
        ...action.payload
      };
    },
    clearApiFilters: (state) => {
      state.filters = {
        type: null,
        status: null,
        searchTerm: ""
      };
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchApis.pending, (state) => {
      state.status = "loading";
    }).addCase(fetchApis.fulfilled, (state, action) => {
      state.status = "succeeded";
      apisAdapter.setAll(state, action.payload);
    }).addCase(fetchApis.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.error.message;
    }).addCase(fetchCategories.fulfilled, (state, action) => {
      state.categories = action.payload;
    }).addCase(createApi.fulfilled, (state, action) => {
      apisAdapter.addOne(state, action.payload);
    }).addCase(updateApiStatus.fulfilled, (state, action) => {
      apisAdapter.updateOne(state, action.payload);
    }).addCase(bindDatasetToApi.fulfilled, (state, action) => {
      apisAdapter.updateOne(state, action.payload);
    });
  }
});
const {
  setSelectedCategory,
  setApiFilters,
  clearApiFilters
} = apiSlice.actions;
const {
  selectAll: selectAllApis,
  selectById: selectApiById,
  selectIds: selectApiIds
} = apisAdapter.getSelectors((state) => state.api);
const selectApisByCategory = createSelector(
  [selectAllApis, (state, categoryId) => categoryId],
  (apis, categoryId) => apis.filter(
    (api) => {
      var _a;
      return (_a = api.categories) == null ? void 0 : _a.includes(categoryId);
    }
  )
);
const selectFilteredApis = createSelector(
  [
    selectAllApis,
    (state) => state.api.filters,
    (state) => state.api.selectedCategory
  ],
  (apis, filters, selectedCategory) => {
    return apis.filter((api) => {
      var _a;
      if (selectedCategory && !((_a = api.categories) == null ? void 0 : _a.includes(selectedCategory))) {
        return false;
      }
      if (filters.type && api.type !== filters.type) {
        return false;
      }
      if (filters.status && api.status !== filters.status) {
        return false;
      }
      if (filters.searchTerm) {
        const term = filters.searchTerm.toLowerCase();
        return api.name.toLowerCase().includes(term) || api.description.toLowerCase().includes(term) || api.path.toLowerCase().includes(term);
      }
      return true;
    });
  }
);
const selectApiStats = createSelector(
  [selectAllApis],
  (apis) => {
    const total = apis.length;
    const byType = {
      [API_TYPES.UPLOADED]: apis.filter((api) => api.type === API_TYPES.UPLOADED).length,
      [API_TYPES.LOWCODE_DB]: apis.filter((api) => api.type === API_TYPES.LOWCODE_DB).length,
      [API_TYPES.LOWCODE_DS]: apis.filter((api) => api.type === API_TYPES.LOWCODE_DS).length
    };
    const byStatus = {
      [API_STATUS.DRAFT]: apis.filter((api) => api.status === API_STATUS.DRAFT).length,
      [API_STATUS.PENDING_REVIEW]: apis.filter((api) => api.status === API_STATUS.PENDING_REVIEW).length,
      [API_STATUS.APPROVED]: apis.filter((api) => api.status === API_STATUS.APPROVED).length,
      [API_STATUS.REJECTED]: apis.filter((api) => api.status === API_STATUS.REJECTED).length,
      [API_STATUS.PUBLISHED]: apis.filter((api) => api.status === API_STATUS.PUBLISHED).length,
      [API_STATUS.DEPRECATED]: apis.filter((api) => api.status === API_STATUS.DEPRECATED).length
    };
    const withDataset = apis.filter((api) => api.isDatasetBound).length;
    return {
      total,
      byType,
      byStatus,
      withDataset
    };
  }
);
var apiReducer = apiSlice.reducer;
const DATASET_TYPES = {
  STRUCTURED: "structured",
  UNSTRUCTURED: "unstructured",
  SEMI_STRUCTURED: "semi_structured"
};
const DATASET_FORMATS = {
  RELATIONAL: "relational",
  DOCUMENT: "document",
  TIME_SERIES: "time_series",
  GRAPH: "graph",
  BINARY: "binary"
};
const DATASET_STATUS = {
  DRAFT: "draft",
  PENDING_REVIEW: "pending_review",
  APPROVED: "approved",
  REJECTED: "rejected",
  PUBLISHED: "published",
  DEPRECATED: "deprecated"
};
const DATASET_SOURCES = {
  INTERNAL: "internal",
  EXTERNAL: "external",
  UPLOADED: "uploaded"
};
const datasetsAdapter = createEntityAdapter({
  selectId: (dataset) => dataset.id,
  sortComparer: (a, b) => b.createdAt.localeCompare(a.createdAt)
});
const initialState$8 = {
  datasets: [
    {
      id: "ds_001",
      name: "\u7528\u6237\u6570\u636E\u96C6",
      description: "\u5305\u542B\u7528\u6237\u57FA\u672C\u4FE1\u606F\u548C\u884C\u4E3A\u6570\u636E\u7684\u6570\u636E\u96C6",
      type: "structured",
      source: "internal",
      category: "project",
      tags: ["user", "behavior", "profile"],
      isPublic: true,
      createdAt: "2024-03-15T08:00:00Z",
      updatedAt: "2024-03-15T08:00:00Z",
      sourceTable: "users",
      sourceConnection: "conn_001",
      tableSchema: [
        { name: "id", type: "INTEGER", description: "\u7528\u6237ID" },
        { name: "username", type: "VARCHAR", description: "\u7528\u6237\u540D" },
        { name: "email", type: "VARCHAR", description: "\u90AE\u7BB1" },
        { name: "created_at", type: "TIMESTAMP", description: "\u521B\u5EFA\u65F6\u95F4" }
      ],
      linkedApis: ["api_001", "api_002"]
    },
    {
      id: "ds_002",
      name: "\u8BA2\u5355\u6570\u636E\u96C6",
      description: "\u5305\u542B\u8BA2\u5355\u4FE1\u606F\u548C\u4EA4\u6613\u6570\u636E\u7684\u6570\u636E\u96C6",
      type: "structured",
      source: "internal",
      category: "project",
      tags: ["order", "transaction", "business"],
      isPublic: false,
      createdAt: "2024-03-14T10:00:00Z",
      updatedAt: "2024-03-14T10:00:00Z",
      sourceTable: "orders",
      sourceConnection: "conn_001",
      tableSchema: [
        { name: "order_id", type: "INTEGER", description: "\u8BA2\u5355ID" },
        { name: "user_id", type: "INTEGER", description: "\u7528\u6237ID" },
        { name: "amount", type: "DECIMAL", description: "\u8BA2\u5355\u91D1\u989D" },
        { name: "status", type: "VARCHAR", description: "\u8BA2\u5355\u72B6\u6001" }
      ],
      linkedApis: ["api_003"]
    },
    {
      id: "ds_003",
      name: "\u4EA7\u54C1\u6570\u636E\u96C6",
      description: "\u5305\u542B\u4EA7\u54C1\u4FE1\u606F\u548C\u5E93\u5B58\u6570\u636E\u7684\u6570\u636E\u96C6",
      type: "structured",
      source: "internal",
      category: "project",
      tags: ["product", "inventory", "catalog"],
      isPublic: true,
      createdAt: "2024-03-13T15:00:00Z",
      updatedAt: "2024-03-13T15:00:00Z",
      sourceTable: "products",
      sourceConnection: "conn_002",
      tableSchema: [
        { name: "product_id", type: "INTEGER", description: "\u4EA7\u54C1ID" },
        { name: "name", type: "VARCHAR", description: "\u4EA7\u54C1\u540D\u79F0" },
        { name: "price", type: "DECIMAL", description: "\u4EA7\u54C1\u4EF7\u683C" },
        { name: "stock", type: "INTEGER", description: "\u5E93\u5B58\u6570\u91CF" }
      ],
      linkedApis: []
    }
  ],
  status: "idle",
  error: null,
  selectedDataset: null,
  dbTableMappings: [],
  filters: {
    type: null,
    format: null,
    source: null,
    searchTerm: ""
  }
};
const fetchDatasets = createAsyncThunk(
  "datasets/fetchDatasets",
  async () => {
    try {
      const datasets = JSON.parse(localStorage.getItem("datasets")) || [];
      return datasets;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const createDataset = createAsyncThunk(
  "datasets/createDataset",
  async (datasetData) => {
    try {
      const newDataset = {
        ...datasetData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        status: datasetData.status || DATASET_STATUS.PENDING_REVIEW,
        linkedApis: []
      };
      const existingDatasets = JSON.parse(localStorage.getItem("datasets")) || [];
      localStorage.setItem("datasets", JSON.stringify([...existingDatasets, newDataset]));
      return newDataset;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const updateDataset = createAsyncThunk(
  "datasets/updateDataset",
  async ({ id, changes }) => {
    try {
      const datasets = JSON.parse(localStorage.getItem("datasets")) || [];
      const updatedDatasets = datasets.map(
        (dataset) => dataset.id === id ? { ...dataset, ...changes } : dataset
      );
      localStorage.setItem("datasets", JSON.stringify(updatedDatasets));
      return { id, changes };
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const linkApiToDataset = createAsyncThunk(
  "datasets/linkApiToDataset",
  async ({ datasetId, apiId }) => {
    try {
      const datasets = JSON.parse(localStorage.getItem("datasets")) || [];
      const datasetIndex = datasets.findIndex((ds) => ds.id === datasetId);
      if (datasetIndex === -1) {
        throw new Error("Dataset not found");
      }
      const updatedDataset = {
        ...datasets[datasetIndex],
        linkedApis: [...datasets[datasetIndex].linkedApis || [], apiId]
      };
      datasets[datasetIndex] = updatedDataset;
      localStorage.setItem("datasets", JSON.stringify(datasets));
      return { id: datasetId, changes: { linkedApis: updatedDataset.linkedApis } };
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const mapDatasetToDbTable = createAsyncThunk(
  "datasets/mapDatasetToDbTable",
  async ({ datasetId, dbConnection, tableName, mappingInfo }) => {
    try {
      const mapping = {
        id: Date.now().toString(),
        datasetId,
        dbConnection,
        tableName,
        fieldMappings: mappingInfo.fieldMappings || [],
        queryConditions: mappingInfo.queryConditions || [],
        createdAt: new Date().toISOString()
      };
      const existingMappings = JSON.parse(localStorage.getItem("dbTableMappings")) || [];
      localStorage.setItem("dbTableMappings", JSON.stringify([...existingMappings, mapping]));
      return mapping;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const fetchDbTableMappings = createAsyncThunk(
  "datasets/fetchDbTableMappings",
  async () => {
    try {
      const mappings = JSON.parse(localStorage.getItem("dbTableMappings")) || [];
      return mappings;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const datasetSlice = createSlice({
  name: "datasets",
  initialState: initialState$8,
  reducers: {
    setSelectedDataset: (state, action) => {
      state.selectedDataset = action.payload;
    },
    setDatasetFilters: (state, action) => {
      state.filters = {
        ...state.filters,
        ...action.payload
      };
    },
    clearDatasetFilters: (state) => {
      state.filters = {
        type: null,
        format: null,
        source: null,
        searchTerm: ""
      };
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchDatasets.pending, (state) => {
      state.status = "loading";
    }).addCase(fetchDatasets.fulfilled, (state, action) => {
      state.status = "succeeded";
      datasetsAdapter.setAll(state, action.payload);
    }).addCase(fetchDatasets.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.error.message;
    }).addCase(createDataset.fulfilled, (state, action) => {
      datasetsAdapter.addOne(state, action.payload);
    }).addCase(updateDataset.fulfilled, (state, action) => {
      datasetsAdapter.updateOne(state, action.payload);
    }).addCase(linkApiToDataset.fulfilled, (state, action) => {
      datasetsAdapter.updateOne(state, action.payload);
    }).addCase(fetchDbTableMappings.fulfilled, (state, action) => {
      state.dbTableMappings = action.payload;
    }).addCase(mapDatasetToDbTable.fulfilled, (state, action) => {
      state.dbTableMappings.push(action.payload);
    });
  }
});
const {
  setSelectedDataset,
  setDatasetFilters,
  clearDatasetFilters
} = datasetSlice.actions;
const {
  selectAll: selectAllDatasets,
  selectById: selectDatasetById,
  selectIds: selectDatasetIds
} = datasetsAdapter.getSelectors((state) => state.datasets);
const selectFilteredDatasets = createSelector(
  [
    (state) => state.datasets.datasets || [],
    (state) => state.datasets.filters
  ],
  (datasets, filters) => {
    return datasets.filter((dataset) => {
      if (filters.type && dataset.type !== filters.type) {
        return false;
      }
      if (filters.format && dataset.format !== filters.format) {
        return false;
      }
      if (filters.source && dataset.source !== filters.source) {
        return false;
      }
      if (filters.searchTerm) {
        const term = filters.searchTerm.toLowerCase();
        return dataset.name.toLowerCase().includes(term) || dataset.description.toLowerCase().includes(term);
      }
      return true;
    });
  }
);
const selectDatasetApis = createSelector(
  [
    (state, datasetId) => datasetId,
    selectDatasetById,
    (state) => state.api.entities
  ],
  (datasetId, dataset, apiEntities) => {
    if (!dataset || !dataset.linkedApis || !apiEntities)
      return [];
    return dataset.linkedApis.map((apiId) => apiEntities[apiId]).filter((api) => api != null);
  }
);
const selectDatasetDbMappings = createSelector(
  [
    (state, datasetId) => datasetId,
    (state) => state.datasets.dbTableMappings
  ],
  (datasetId, mappings) => {
    return mappings.filter((mapping) => mapping.datasetId === datasetId);
  }
);
const selectDatasetStats = createSelector(
  [selectAllDatasets],
  (datasets) => {
    const total = datasets.length;
    const byType = {
      [DATASET_TYPES.STRUCTURED]: datasets.filter((ds) => ds.type === DATASET_TYPES.STRUCTURED).length,
      [DATASET_TYPES.UNSTRUCTURED]: datasets.filter((ds) => ds.type === DATASET_TYPES.UNSTRUCTURED).length,
      [DATASET_TYPES.SEMI_STRUCTURED]: datasets.filter((ds) => ds.type === DATASET_TYPES.SEMI_STRUCTURED).length
    };
    const byFormat = {
      [DATASET_FORMATS.RELATIONAL]: datasets.filter((ds) => ds.format === DATASET_FORMATS.RELATIONAL).length,
      [DATASET_FORMATS.DOCUMENT]: datasets.filter((ds) => ds.format === DATASET_FORMATS.DOCUMENT).length,
      [DATASET_FORMATS.TIME_SERIES]: datasets.filter((ds) => ds.format === DATASET_FORMATS.TIME_SERIES).length,
      [DATASET_FORMATS.GRAPH]: datasets.filter((ds) => ds.format === DATASET_FORMATS.GRAPH).length,
      [DATASET_FORMATS.BINARY]: datasets.filter((ds) => ds.format === DATASET_FORMATS.BINARY).length
    };
    const bySource = {
      [DATASET_SOURCES.INTERNAL]: datasets.filter((ds) => ds.source === DATASET_SOURCES.INTERNAL).length,
      [DATASET_SOURCES.EXTERNAL]: datasets.filter((ds) => ds.source === DATASET_SOURCES.EXTERNAL).length,
      [DATASET_SOURCES.UPLOADED]: datasets.filter((ds) => ds.source === DATASET_SOURCES.UPLOADED).length
    };
    return {
      total,
      byType,
      byFormat,
      bySource
    };
  }
);
var datasetReducer = datasetSlice.reducer;
const SUBSCRIPTION_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
  ACTIVE: "active",
  EXPIRED: "expired",
  CANCELED: "canceled"
};
const subscriptionsAdapter = createEntityAdapter({
  selectId: (subscription) => subscription.id,
  sortComparer: (a, b) => b.createdAt.localeCompare(a.createdAt)
});
const initialState$7 = subscriptionsAdapter.getInitialState({
  status: "idle",
  error: null,
  whitelistBindings: [],
  loading: false,
  selectedSubscription: null
});
const fetchSubscriptions = createAsyncThunk(
  "subscriptions/fetchSubscriptions",
  async () => {
    try {
      const subscriptions = JSON.parse(localStorage.getItem("subscriptions")) || [];
      return subscriptions;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const createSubscription = createAsyncThunk(
  "subscriptions/createSubscription",
  async (subscriptionData, { getState }) => {
    try {
      const { api } = getState();
      const apiData = api.entities[subscriptionData.apiId];
      const newSubscription = {
        ...subscriptionData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        status: SUBSCRIPTION_STATUS.PENDING,
        needsWhitelist: apiData.type !== API_TYPES.UPLOADED,
        ...apiData.type === API_TYPES.UPLOADED && {
          status: SUBSCRIPTION_STATUS.APPROVED,
          approvedAt: new Date().toISOString()
        }
      };
      const existingSubscriptions = JSON.parse(localStorage.getItem("subscriptions")) || [];
      localStorage.setItem("subscriptions", JSON.stringify([...existingSubscriptions, newSubscription]));
      return newSubscription;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const updateSubscriptionStatus = createAsyncThunk(
  "subscriptions/updateSubscriptionStatus",
  async ({ id, status, reason }) => {
    try {
      const subscriptions = JSON.parse(localStorage.getItem("subscriptions")) || [];
      const updatedSubscriptions = subscriptions.map((sub) => {
        if (sub.id === id) {
          const changes = { status };
          if (status === SUBSCRIPTION_STATUS.APPROVED) {
            changes.approvedAt = new Date().toISOString();
          } else if (status === SUBSCRIPTION_STATUS.REJECTED) {
            changes.rejectedAt = new Date().toISOString();
            changes.rejectionReason = reason;
          } else if (status === SUBSCRIPTION_STATUS.ACTIVE) {
            changes.activatedAt = new Date().toISOString();
          } else if (status === SUBSCRIPTION_STATUS.EXPIRED) {
            changes.expiredAt = new Date().toISOString();
          } else if (status === SUBSCRIPTION_STATUS.CANCELED) {
            changes.canceledAt = new Date().toISOString();
          }
          return { ...sub, ...changes };
        }
        return sub;
      });
      localStorage.setItem("subscriptions", JSON.stringify(updatedSubscriptions));
      const updatedSubscription = updatedSubscriptions.find((sub) => sub.id === id);
      return {
        id,
        changes: {
          status,
          ...updatedSubscription.approvedAt && { approvedAt: updatedSubscription.approvedAt },
          ...updatedSubscription.rejectedAt && {
            rejectedAt: updatedSubscription.rejectedAt,
            rejectionReason: updatedSubscription.rejectionReason
          },
          ...updatedSubscription.activatedAt && { activatedAt: updatedSubscription.activatedAt },
          ...updatedSubscription.expiredAt && { expiredAt: updatedSubscription.expiredAt },
          ...updatedSubscription.canceledAt && { canceledAt: updatedSubscription.canceledAt }
        }
      };
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const bindWhitelist = createAsyncThunk(
  "subscriptions/bindWhitelist",
  async ({ subscriptionId, serviceAccountId, permissions }, { getState }) => {
    try {
      const binding = {
        id: Date.now().toString(),
        subscriptionId,
        serviceAccountId,
        permissions: permissions || ["read"],
        createdAt: new Date().toISOString(),
        status: "active"
      };
      const existingBindings = JSON.parse(localStorage.getItem("whitelistBindings")) || [];
      localStorage.setItem("whitelistBindings", JSON.stringify([...existingBindings, binding]));
      await updateSubscriptionStatus({
        id: subscriptionId,
        status: SUBSCRIPTION_STATUS.ACTIVE
      });
      return binding;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const fetchWhitelistBindings = createAsyncThunk(
  "subscriptions/fetchWhitelistBindings",
  async () => {
    try {
      const bindings = JSON.parse(localStorage.getItem("whitelistBindings")) || [];
      return bindings;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const subscriptionSlice = createSlice({
  name: "subscriptions",
  initialState: initialState$7,
  reducers: {
    setSelectedSubscription: (state, action) => {
      state.selectedSubscription = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchSubscriptions.pending, (state) => {
      state.status = "loading";
    }).addCase(fetchSubscriptions.fulfilled, (state, action) => {
      state.status = "succeeded";
      subscriptionsAdapter.setAll(state, action.payload);
    }).addCase(fetchSubscriptions.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.error.message;
    }).addCase(createSubscription.fulfilled, (state, action) => {
      subscriptionsAdapter.addOne(state, action.payload);
    }).addCase(updateSubscriptionStatus.fulfilled, (state, action) => {
      subscriptionsAdapter.updateOne(state, action.payload);
    }).addCase(fetchWhitelistBindings.fulfilled, (state, action) => {
      state.whitelistBindings = action.payload;
    }).addCase(bindWhitelist.fulfilled, (state, action) => {
      state.whitelistBindings.push(action.payload);
    });
  }
});
const { setSelectedSubscription } = subscriptionSlice.actions;
const {
  selectAll: selectAllSubscriptions,
  selectById: selectSubscriptionById,
  selectIds: selectSubscriptionIds
} = subscriptionsAdapter.getSelectors((state) => state.subscriptions);
const selectSubscriptionsByApiId = createSelector(
  [
    selectAllSubscriptions,
    (state, apiId) => apiId
  ],
  (subscriptions, apiId) => {
    return subscriptions.filter((sub) => sub.apiId === apiId);
  }
);
const selectSubscriptionsByUserId = createSelector(
  [
    selectAllSubscriptions,
    (state, userId) => userId
  ],
  (subscriptions, userId) => {
    return subscriptions.filter((sub) => sub.userId === userId);
  }
);
const selectWhitelistBindingsBySubscriptionId = createSelector(
  [
    (state) => state.subscriptions.whitelistBindings,
    (state, subscriptionId) => subscriptionId
  ],
  (bindings, subscriptionId) => {
    return bindings.filter((binding) => binding.subscriptionId === subscriptionId);
  }
);
const selectSubscriptionStats = createSelector(
  [selectAllSubscriptions],
  (subscriptions) => {
    const total = subscriptions.length;
    const byStatus = {
      [SUBSCRIPTION_STATUS.PENDING]: subscriptions.filter((sub) => sub.status === SUBSCRIPTION_STATUS.PENDING).length,
      [SUBSCRIPTION_STATUS.APPROVED]: subscriptions.filter((sub) => sub.status === SUBSCRIPTION_STATUS.APPROVED).length,
      [SUBSCRIPTION_STATUS.REJECTED]: subscriptions.filter((sub) => sub.status === SUBSCRIPTION_STATUS.REJECTED).length,
      [SUBSCRIPTION_STATUS.ACTIVE]: subscriptions.filter((sub) => sub.status === SUBSCRIPTION_STATUS.ACTIVE).length,
      [SUBSCRIPTION_STATUS.EXPIRED]: subscriptions.filter((sub) => sub.status === SUBSCRIPTION_STATUS.EXPIRED).length,
      [SUBSCRIPTION_STATUS.CANCELED]: subscriptions.filter((sub) => sub.status === SUBSCRIPTION_STATUS.CANCELED).length
    };
    const needsWhitelist = subscriptions.filter((sub) => sub.needsWhitelist).length;
    const withWhitelist = subscriptions.filter(
      (sub) => sub.status === SUBSCRIPTION_STATUS.ACTIVE
    ).length;
    return {
      total,
      byStatus,
      needsWhitelist,
      withWhitelist
    };
  }
);
var subscriptionReducer = subscriptionSlice.reducer;
const initialState$6 = {
  drawerOpen: window.innerWidth > 960,
  darkMode: localStorage.getItem("darkMode") === "true" || false,
  language: localStorage.getItem("language") || "zh",
  dialogs: {
    apiImport: false,
    apiDetails: false,
    confirmDelete: false,
    userProfile: false
  },
  activeTab: 0,
  currentTheme: localStorage.getItem("theme") || "blue",
  toast: {
    open: false,
    message: "",
    type: "info",
    duration: 3e3
  }
};
const uiSlice = createSlice({
  name: "ui",
  initialState: initialState$6,
  reducers: {
    setDrawerOpen: (state, action) => {
      state.drawerOpen = action.payload;
    },
    toggleDrawer: (state) => {
      state.drawerOpen = !state.drawerOpen;
    },
    setDarkMode: (state, action) => {
      state.darkMode = action.payload;
      localStorage.setItem("darkMode", action.payload);
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
      localStorage.setItem("darkMode", state.darkMode);
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
      localStorage.setItem("language", action.payload);
    },
    openDialog: (state, action) => {
      state.dialogs[action.payload] = true;
    },
    closeDialog: (state, action) => {
      state.dialogs[action.payload] = false;
    },
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    setTheme: (state, action) => {
      state.currentTheme = action.payload;
      localStorage.setItem("theme", action.payload);
    },
    showToast: (state, action) => {
      state.toast = {
        open: true,
        message: action.payload.message,
        type: action.payload.type || "info",
        duration: action.payload.duration || 3e3
      };
    },
    hideToast: (state) => {
      state.toast.open = false;
    }
  }
});
const {
  setDrawerOpen,
  toggleDrawer,
  setDarkMode,
  toggleDarkMode,
  setLanguage,
  openDialog,
  closeDialog,
  setActiveTab,
  setTheme,
  showToast,
  hideToast
} = uiSlice.actions;
const displayToast = (message, type = "info", duration = 3e3) => (dispatch) => {
  dispatch(showToast({ message, type, duration }));
  setTimeout(() => {
    dispatch(hideToast());
  }, duration);
};
const selectDrawerOpen = (state) => state.ui.drawerOpen;
const selectDarkMode = (state) => state.ui.darkMode;
const selectLanguage = (state) => state.ui.language;
const selectDialogs = (state) => state.ui.dialogs;
const selectActiveTab = (state) => state.ui.activeTab;
const selectCurrentTheme = (state) => state.ui.currentTheme;
const selectToast = (state) => state.ui.toast;
var uiReducer = uiSlice.reducer;
const initialState$5 = {
  isAuthenticated: false,
  user: null,
  loading: false,
  error: null,
  token: localStorage.getItem("token") || null
};
const authSlice = createSlice({
  name: "auth",
  initialState: initialState$5,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.loading = false;
      state.error = null;
      localStorage.setItem("token", action.payload.token);
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
    },
    updateUserProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload };
    }
  }
});
const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  updateUserProfile
} = authSlice.actions;
const login = (credentials) => async (dispatch) => {
  try {
    dispatch(loginStart());
    const mockResponse = {
      user: {
        id: 1,
        username: "admin",
        email: "admin@example.com",
        name: "\u7BA1\u7406\u5458",
        avatar: null,
        role: "admin"
      },
      token: "mock-jwt-token-1234567890"
    };
    setTimeout(() => {
      dispatch(loginSuccess(mockResponse));
    }, 1e3);
  } catch (error) {
    dispatch(loginFailure(error.message));
  }
};
const selectAuth = (state) => state.auth;
const selectUser = (state) => state.auth.user;
const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
const selectAuthLoading = (state) => state.auth.loading;
const selectAuthError = (state) => state.auth.error;
var authReducer = authSlice.reducer;
const initialState$4 = {
  notifications: [],
  unseenCount: 0,
  loading: false,
  error: null
};
const notificationSlice = createSlice({
  name: "notification",
  initialState: initialState$4,
  reducers: {
    fetchNotificationsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchNotificationsSuccess: (state, action) => {
      state.notifications = action.payload;
      state.unseenCount = action.payload.filter((n) => !n.seen).length;
      state.loading = false;
    },
    fetchNotificationsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
      if (!action.payload.seen) {
        state.unseenCount += 1;
      }
    },
    markAsSeen: (state, action) => {
      const notification = state.notifications.find((n) => n.id === action.payload);
      if (notification && !notification.seen) {
        notification.seen = true;
        state.unseenCount -= 1;
      }
    },
    markAllAsSeen: (state) => {
      state.notifications.forEach((notification) => {
        notification.seen = true;
      });
      state.unseenCount = 0;
    },
    deleteNotification: (state, action) => {
      const notificationIndex = state.notifications.findIndex((n) => n.id === action.payload);
      if (notificationIndex !== -1) {
        const wasUnseen = !state.notifications[notificationIndex].seen;
        state.notifications.splice(notificationIndex, 1);
        if (wasUnseen) {
          state.unseenCount -= 1;
        }
      }
    },
    clearAllNotifications: (state) => {
      state.notifications = [];
      state.unseenCount = 0;
    }
  }
});
const {
  fetchNotificationsStart,
  fetchNotificationsSuccess,
  fetchNotificationsFailure,
  addNotification,
  markAsSeen,
  markAllAsSeen,
  deleteNotification,
  clearAllNotifications
} = notificationSlice.actions;
const mockNotifications = [
  {
    id: 1,
    title: "API\u66F4\u65B0\u901A\u77E5",
    content: "\u60A8\u5173\u6CE8\u7684\u652F\u4ED8API\u5DF2\u66F4\u65B0\u5230v2.0\u7248\u672C\uFF0C\u8BF7\u53CA\u65F6\u67E5\u770B\u53D8\u66F4\u65E5\u5FD7\u3002",
    time: "10\u5206\u949F\u524D",
    type: "update",
    seen: false
  },
  {
    id: 2,
    title: "\u7CFB\u7EDF\u7EF4\u62A4\u516C\u544A",
    content: "\u7CFB\u7EDF\u5C06\u4E8E\u4ECA\u665A22:00-23:00\u8FDB\u884C\u4F8B\u884C\u7EF4\u62A4\uFF0C\u671F\u95F4\u670D\u52A1\u53EF\u80FD\u4F1A\u6709\u77ED\u6682\u4E2D\u65AD\u3002",
    time: "2\u5C0F\u65F6\u524D",
    type: "system",
    seen: true
  },
  {
    id: 3,
    title: "\u65B0\u529F\u80FD\u4E0A\u7EBF",
    content: "API\u76D1\u63A7\u529F\u80FD\u5DF2\u4E0A\u7EBF\uFF0C\u60A8\u53EF\u4EE5\u5B9E\u65F6\u67E5\u770BAPI\u8C03\u7528\u60C5\u51B5\u548C\u6027\u80FD\u6570\u636E\u3002",
    time: "\u6628\u5929",
    type: "feature",
    seen: true
  }
];
const fetchNotifications = () => async (dispatch) => {
  try {
    dispatch(fetchNotificationsStart());
    setTimeout(() => {
      dispatch(fetchNotificationsSuccess(mockNotifications));
    }, 1e3);
  } catch (error) {
    dispatch(fetchNotificationsFailure(error.message));
  }
};
const createNotification = (notification) => (dispatch) => {
  const newNotification = {
    id: Date.now(),
    time: "\u521A\u521A",
    seen: false,
    ...notification
  };
  dispatch(addNotification(newNotification));
};
const selectNotifications = (state) => state.notifications.notifications;
const selectUnseenCount = (state) => state.notifications.unseenCount;
const selectNotificationLoading = (state) => state.notifications.loading;
const selectNotificationError = (state) => state.notifications.error;
var notificationReducer = notificationSlice.reducer;
const initialState$3 = {
  connections: [
    {
      id: "conn_001",
      name: "\u4E3B\u6570\u636E\u5E93",
      type: "mysql",
      host: "localhost",
      port: 3306,
      database: "main_db",
      username: "admin",
      description: "\u4E3B\u4E1A\u52A1\u6570\u636E\u5E93",
      isActive: true,
      createdAt: "2024-03-15T08:00:00Z",
      updatedAt: "2024-03-15T08:00:00Z",
      tables: [
        {
          id: "tbl_001",
          name: "users",
          description: "\u7528\u6237\u4FE1\u606F\u8868",
          rowCount: 1e4,
          size: "2.5MB",
          columns: [
            { name: "id", type: "INTEGER", description: "\u7528\u6237ID" },
            { name: "username", type: "VARCHAR", description: "\u7528\u6237\u540D" },
            { name: "email", type: "VARCHAR", description: "\u90AE\u7BB1" },
            { name: "created_at", type: "TIMESTAMP", description: "\u521B\u5EFA\u65F6\u95F4" }
          ]
        },
        {
          id: "tbl_002",
          name: "orders",
          description: "\u8BA2\u5355\u4FE1\u606F\u8868",
          rowCount: 5e4,
          size: "5MB",
          columns: [
            { name: "order_id", type: "INTEGER", description: "\u8BA2\u5355ID" },
            { name: "user_id", type: "INTEGER", description: "\u7528\u6237ID" },
            { name: "amount", type: "DECIMAL", description: "\u8BA2\u5355\u91D1\u989D" },
            { name: "status", type: "VARCHAR", description: "\u8BA2\u5355\u72B6\u6001" }
          ]
        }
      ]
    },
    {
      id: "conn_002",
      name: "\u4EA7\u54C1\u6570\u636E\u5E93",
      type: "postgresql",
      host: "localhost",
      port: 5432,
      database: "product_db",
      username: "admin",
      description: "\u4EA7\u54C1\u7BA1\u7406\u6570\u636E\u5E93",
      isActive: true,
      createdAt: "2024-03-14T10:00:00Z",
      updatedAt: "2024-03-14T10:00:00Z",
      tables: [
        {
          id: "tbl_003",
          name: "products",
          description: "\u4EA7\u54C1\u4FE1\u606F\u8868",
          rowCount: 2e3,
          size: "1MB",
          columns: [
            { name: "product_id", type: "INTEGER", description: "\u4EA7\u54C1ID" },
            { name: "name", type: "VARCHAR", description: "\u4EA7\u54C1\u540D\u79F0" },
            { name: "price", type: "DECIMAL", description: "\u4EA7\u54C1\u4EF7\u683C" },
            { name: "stock", type: "INTEGER", description: "\u5E93\u5B58\u6570\u91CF" }
          ]
        }
      ]
    }
  ],
  status: "idle",
  error: null
};
const fetchConnections = createAsyncThunk(
  "connections/fetchConnections",
  async () => {
    try {
      const connections = JSON.parse(localStorage.getItem("connections")) || [];
      return connections;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const createConnection = createAsyncThunk(
  "connections/createConnection",
  async (connectionData) => {
    try {
      const newConnection = {
        ...connectionData,
        id: `conn_${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
        tables: []
      };
      const existingConnections = JSON.parse(localStorage.getItem("connections")) || [];
      localStorage.setItem("connections", JSON.stringify([...existingConnections, newConnection]));
      return newConnection;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const updateConnection = createAsyncThunk(
  "connections/updateConnection",
  async ({ id, changes }) => {
    try {
      const connections = JSON.parse(localStorage.getItem("connections")) || [];
      const updatedConnections = connections.map(
        (conn) => conn.id === id ? { ...conn, ...changes, updatedAt: new Date().toISOString() } : conn
      );
      localStorage.setItem("connections", JSON.stringify(updatedConnections));
      return { id, changes };
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const deleteConnection = createAsyncThunk(
  "connections/deleteConnection",
  async (id) => {
    try {
      const connections = JSON.parse(localStorage.getItem("connections")) || [];
      const updatedConnections = connections.filter((conn) => conn.id !== id);
      localStorage.setItem("connections", JSON.stringify(updatedConnections));
      return id;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);
const connectionSlice = createSlice({
  name: "connections",
  initialState: initialState$3,
  reducers: {
    setConnectionStatus: (state, action) => {
      const { id, isActive } = action.payload;
      const connection = state.connections.find((conn) => conn.id === id);
      if (connection) {
        connection.isActive = isActive;
        connection.updatedAt = new Date().toISOString();
      }
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchConnections.pending, (state) => {
      state.status = "loading";
    }).addCase(fetchConnections.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.connections = action.payload;
    }).addCase(fetchConnections.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.error.message;
    }).addCase(createConnection.fulfilled, (state, action) => {
      state.connections.push(action.payload);
    }).addCase(updateConnection.fulfilled, (state, action) => {
      const { id, changes } = action.payload;
      const connection = state.connections.find((conn) => conn.id === id);
      if (connection) {
        Object.assign(connection, changes);
      }
    }).addCase(deleteConnection.fulfilled, (state, action) => {
      state.connections = state.connections.filter((conn) => conn.id !== action.payload);
    });
  }
});
const { setConnectionStatus } = connectionSlice.actions;
const selectAllConnections = (state) => state.connections.connections;
const selectConnectionById = (state, id) => state.connections.connections.find((conn) => conn.id === id);
const selectActiveConnections = (state) => state.connections.connections.filter((conn) => conn.isActive);
var connectionReducer = connectionSlice.reducer;
const mockFetchPermissions = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        permissionGroups: [
          {
            id: "pg1",
            name: "\u7CFB\u7EDF\u7BA1\u7406",
            description: "\u7CFB\u7EDF\u7BA1\u7406\u76F8\u5173\u6743\u9650",
            permissions: ["user_view", "user_create", "user_edit", "user_delete"]
          },
          {
            id: "pg2",
            name: "API\u7BA1\u7406",
            description: "API\u76F8\u5173\u6743\u9650",
            permissions: ["api_view", "api_create", "api_edit", "api_delete"]
          },
          {
            id: "pg3",
            name: "\u4F4E\u4EE3\u7801\u5E73\u53F0",
            description: "\u4F4E\u4EE3\u7801\u5E73\u53F0\u76F8\u5173\u6743\u9650",
            permissions: ["lowcode_view", "lowcode_create", "lowcode_edit", "lowcode_deploy"]
          }
        ],
        permissions: [
          { id: "user_view", name: "\u67E5\u770B\u7528\u6237", description: "\u5141\u8BB8\u67E5\u770B\u7528\u6237\u5217\u8868" },
          { id: "user_create", name: "\u521B\u5EFA\u7528\u6237", description: "\u5141\u8BB8\u521B\u5EFA\u65B0\u7528\u6237" },
          { id: "user_edit", name: "\u7F16\u8F91\u7528\u6237", description: "\u5141\u8BB8\u7F16\u8F91\u7528\u6237\u4FE1\u606F" },
          { id: "user_delete", name: "\u5220\u9664\u7528\u6237", description: "\u5141\u8BB8\u5220\u9664\u7528\u6237" },
          { id: "api_view", name: "\u67E5\u770BAPI", description: "\u5141\u8BB8\u67E5\u770BAPI\u5217\u8868" },
          { id: "api_create", name: "\u521B\u5EFAAPI", description: "\u5141\u8BB8\u521B\u5EFA\u65B0API" },
          { id: "api_edit", name: "\u7F16\u8F91API", description: "\u5141\u8BB8\u7F16\u8F91API\u4FE1\u606F" },
          { id: "api_delete", name: "\u5220\u9664API", description: "\u5141\u8BB8\u5220\u9664API" },
          { id: "lowcode_view", name: "\u67E5\u770B\u4F4E\u4EE3\u7801", description: "\u5141\u8BB8\u67E5\u770B\u4F4E\u4EE3\u7801\u5E94\u7528" },
          { id: "lowcode_create", name: "\u521B\u5EFA\u4F4E\u4EE3\u7801", description: "\u5141\u8BB8\u521B\u5EFA\u4F4E\u4EE3\u7801\u5E94\u7528" },
          { id: "lowcode_edit", name: "\u7F16\u8F91\u4F4E\u4EE3\u7801", description: "\u5141\u8BB8\u7F16\u8F91\u4F4E\u4EE3\u7801\u5E94\u7528" },
          { id: "lowcode_deploy", name: "\u90E8\u7F72\u4F4E\u4EE3\u7801", description: "\u5141\u8BB8\u90E8\u7F72\u4F4E\u4EE3\u7801\u5E94\u7528" }
        ]
      });
    }, 500);
  });
};
const fetchPermissions = createAsyncThunk(
  "permissions/fetchPermissions",
  async (_, { rejectWithValue }) => {
    try {
      const response = await mockFetchPermissions();
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
const createPermissionGroup = createAsyncThunk(
  "permissions/createPermissionGroup",
  async (permissionGroup, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u6743\u9650\u7EC4\u521B\u5EFA\u6210\u529F", "success"));
      return {
        id: `pg${Date.now()}`,
        ...permissionGroup
      };
    } catch (error) {
      dispatch(displayToast("\u6743\u9650\u7EC4\u521B\u5EFA\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const updatePermissionGroup = createAsyncThunk(
  "permissions/updatePermissionGroup",
  async (permissionGroup, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u6743\u9650\u7EC4\u66F4\u65B0\u6210\u529F", "success"));
      return permissionGroup;
    } catch (error) {
      dispatch(displayToast("\u6743\u9650\u7EC4\u66F4\u65B0\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const deletePermissionGroup = createAsyncThunk(
  "permissions/deletePermissionGroup",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u6743\u9650\u7EC4\u5220\u9664\u6210\u529F", "success"));
      return id;
    } catch (error) {
      dispatch(displayToast("\u6743\u9650\u7EC4\u5220\u9664\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const createPermission = createAsyncThunk(
  "permissions/createPermission",
  async (permission, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u6743\u9650\u521B\u5EFA\u6210\u529F", "success"));
      return {
        id: `perm_${Date.now()}`,
        ...permission
      };
    } catch (error) {
      dispatch(displayToast("\u6743\u9650\u521B\u5EFA\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const updatePermission = createAsyncThunk(
  "permissions/updatePermission",
  async (permission, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u6743\u9650\u66F4\u65B0\u6210\u529F", "success"));
      return permission;
    } catch (error) {
      dispatch(displayToast("\u6743\u9650\u66F4\u65B0\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const deletePermission = createAsyncThunk(
  "permissions/deletePermission",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u6743\u9650\u5220\u9664\u6210\u529F", "success"));
      return id;
    } catch (error) {
      dispatch(displayToast("\u6743\u9650\u5220\u9664\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const initialState$2 = {
  permissionGroups: [],
  permissions: [],
  loading: false,
  error: null
};
const permissionSlice = createSlice({
  name: "permissions",
  initialState: initialState$2,
  reducers: {
    resetPermissionState: () => initialState$2
  },
  extraReducers: (builder) => {
    builder.addCase(fetchPermissions.pending, (state) => {
      state.loading = true;
      state.error = null;
    }).addCase(fetchPermissions.fulfilled, (state, action) => {
      state.loading = false;
      state.permissionGroups = action.payload.permissionGroups;
      state.permissions = action.payload.permissions;
    }).addCase(fetchPermissions.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    }).addCase(createPermissionGroup.fulfilled, (state, action) => {
      state.permissionGroups.push(action.payload);
    }).addCase(updatePermissionGroup.fulfilled, (state, action) => {
      const index = state.permissionGroups.findIndex((group) => group.id === action.payload.id);
      if (index !== -1) {
        state.permissionGroups[index] = action.payload;
      }
    }).addCase(deletePermissionGroup.fulfilled, (state, action) => {
      state.permissionGroups = state.permissionGroups.filter((group) => group.id !== action.payload);
    }).addCase(createPermission.fulfilled, (state, action) => {
      state.permissions.push(action.payload);
    }).addCase(updatePermission.fulfilled, (state, action) => {
      const index = state.permissions.findIndex((perm) => perm.id === action.payload.id);
      if (index !== -1) {
        state.permissions[index] = action.payload;
      }
    }).addCase(deletePermission.fulfilled, (state, action) => {
      state.permissions = state.permissions.filter((perm) => perm.id !== action.payload);
    });
  }
});
const { resetPermissionState } = permissionSlice.actions;
const selectAllPermissions = (state) => state.permissions.permissions;
const selectAllPermissionGroups = (state) => state.permissions.permissionGroups;
const selectPermissionLoading = (state) => state.permissions.loading;
const selectPermissionError = (state) => state.permissions.error;
var permissionReducer = permissionSlice.reducer;
const mockFetchUserGroups = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: "ug1",
          name: "\u7BA1\u7406\u5458",
          description: "\u7CFB\u7EDF\u7BA1\u7406\u5458\uFF0C\u62E5\u6709\u6240\u6709\u6743\u9650",
          permissionGroups: ["pg1", "pg2", "pg3"],
          permissions: [
            "user_view",
            "user_create",
            "user_edit",
            "user_delete",
            "api_view",
            "api_create",
            "api_edit",
            "api_delete",
            "lowcode_view",
            "lowcode_create",
            "lowcode_edit",
            "lowcode_deploy"
          ]
        },
        {
          id: "ug2",
          name: "API\u5F00\u53D1\u8005",
          description: "API\u5F00\u53D1\u4EBA\u5458\uFF0C\u53EF\u4EE5\u7BA1\u7406API",
          permissionGroups: ["pg2"],
          permissions: ["api_view", "api_create", "api_edit", "api_delete"]
        },
        {
          id: "ug3",
          name: "\u4F4E\u4EE3\u7801\u7528\u6237",
          description: "\u4F4E\u4EE3\u7801\u5E73\u53F0\u7528\u6237\uFF0C\u53EF\u4EE5\u4F7F\u7528\u4F4E\u4EE3\u7801\u529F\u80FD",
          permissionGroups: ["pg3"],
          permissions: ["lowcode_view", "lowcode_create", "lowcode_edit"]
        },
        {
          id: "ug4",
          name: "\u53EA\u8BFB\u7528\u6237",
          description: "\u53EA\u8BFB\u7528\u6237\uFF0C\u53EA\u80FD\u67E5\u770B\u4E0D\u80FD\u4FEE\u6539",
          permissionGroups: [],
          permissions: ["user_view", "api_view", "lowcode_view"]
        }
      ]);
    }, 500);
  });
};
const fetchUserGroups = createAsyncThunk(
  "userGroups/fetchUserGroups",
  async (_, { rejectWithValue }) => {
    try {
      const response = await mockFetchUserGroups();
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
const createUserGroup = createAsyncThunk(
  "userGroups/createUserGroup",
  async (userGroup, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u7528\u6237\u7EC4\u521B\u5EFA\u6210\u529F", "success"));
      return {
        id: `ug${Date.now()}`,
        ...userGroup
      };
    } catch (error) {
      dispatch(displayToast("\u7528\u6237\u7EC4\u521B\u5EFA\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const updateUserGroup = createAsyncThunk(
  "userGroups/updateUserGroup",
  async (userGroup, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u7528\u6237\u7EC4\u66F4\u65B0\u6210\u529F", "success"));
      return userGroup;
    } catch (error) {
      dispatch(displayToast("\u7528\u6237\u7EC4\u66F4\u65B0\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const deleteUserGroup = createAsyncThunk(
  "userGroups/deleteUserGroup",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u7528\u6237\u7EC4\u5220\u9664\u6210\u529F", "success"));
      return id;
    } catch (error) {
      dispatch(displayToast("\u7528\u6237\u7EC4\u5220\u9664\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const assignPermissions = createAsyncThunk(
  "userGroups/assignPermissions",
  async ({ userGroupId, permissions }, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u6743\u9650\u5206\u914D\u6210\u529F", "success"));
      return { userGroupId, permissions };
    } catch (error) {
      dispatch(displayToast("\u6743\u9650\u5206\u914D\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const assignPermissionGroups = createAsyncThunk(
  "userGroups/assignPermissionGroups",
  async ({ userGroupId, permissionGroups }, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u6743\u9650\u7EC4\u5206\u914D\u6210\u529F", "success"));
      return { userGroupId, permissionGroups };
    } catch (error) {
      dispatch(displayToast("\u6743\u9650\u7EC4\u5206\u914D\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const initialState$1 = {
  userGroups: [],
  loading: false,
  error: null
};
const userGroupSlice = createSlice({
  name: "userGroups",
  initialState: initialState$1,
  reducers: {
    resetUserGroupState: () => initialState$1
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUserGroups.pending, (state) => {
      state.loading = true;
      state.error = null;
    }).addCase(fetchUserGroups.fulfilled, (state, action) => {
      state.loading = false;
      state.userGroups = action.payload;
    }).addCase(fetchUserGroups.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    }).addCase(createUserGroup.fulfilled, (state, action) => {
      state.userGroups.push(action.payload);
    }).addCase(updateUserGroup.fulfilled, (state, action) => {
      const index = state.userGroups.findIndex((group) => group.id === action.payload.id);
      if (index !== -1) {
        state.userGroups[index] = action.payload;
      }
    }).addCase(deleteUserGroup.fulfilled, (state, action) => {
      state.userGroups = state.userGroups.filter((group) => group.id !== action.payload);
    }).addCase(assignPermissions.fulfilled, (state, action) => {
      const { userGroupId, permissions } = action.payload;
      const index = state.userGroups.findIndex((group) => group.id === userGroupId);
      if (index !== -1) {
        state.userGroups[index].permissions = permissions;
      }
    }).addCase(assignPermissionGroups.fulfilled, (state, action) => {
      const { userGroupId, permissionGroups } = action.payload;
      const index = state.userGroups.findIndex((group) => group.id === userGroupId);
      if (index !== -1) {
        state.userGroups[index].permissionGroups = permissionGroups;
      }
    });
  }
});
const { resetUserGroupState } = userGroupSlice.actions;
const selectAllUserGroups = (state) => state.userGroups.userGroups;
const selectUserGroupById = (state, id) => state.userGroups.userGroups.find((group) => group.id === id);
const selectUserGroupLoading = (state) => state.userGroups.loading;
const selectUserGroupError = (state) => state.userGroups.error;
var userGroupReducer = userGroupSlice.reducer;
const mockFetchUsers = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: "user1",
          username: "admin",
          name: "\u7CFB\u7EDF\u7BA1\u7406\u5458",
          email: "admin@example.com",
          avatar: "https://mui.com/static/images/avatar/1.jpg",
          userGroups: ["ug1"],
          directPermissions: [],
          status: "active",
          lastLogin: "2023-10-01T10:00:00Z",
          createdAt: "2023-01-01T00:00:00Z"
        },
        {
          id: "user2",
          username: "apidev",
          name: "API\u5F00\u53D1\u8005",
          email: "apidev@example.com",
          avatar: "https://mui.com/static/images/avatar/2.jpg",
          userGroups: ["ug2"],
          directPermissions: ["lowcode_view"],
          status: "active",
          lastLogin: "2023-10-05T14:30:00Z",
          createdAt: "2023-02-15T00:00:00Z"
        },
        {
          id: "user3",
          username: "lowcodeuser",
          name: "\u4F4E\u4EE3\u7801\u7528\u6237",
          email: "lowcode@example.com",
          avatar: "https://mui.com/static/images/avatar/3.jpg",
          userGroups: ["ug3"],
          directPermissions: ["api_view"],
          status: "active",
          lastLogin: "2023-10-10T09:15:00Z",
          createdAt: "2023-03-20T00:00:00Z"
        },
        {
          id: "user4",
          username: "readonly",
          name: "\u53EA\u8BFB\u7528\u6237",
          email: "readonly@example.com",
          avatar: "https://mui.com/static/images/avatar/4.jpg",
          userGroups: ["ug4"],
          directPermissions: [],
          status: "active",
          lastLogin: "2023-10-12T16:45:00Z",
          createdAt: "2023-04-10T00:00:00Z"
        },
        {
          id: "user5",
          username: "inactive",
          name: "\u5DF2\u7981\u7528\u7528\u6237",
          email: "inactive@example.com",
          avatar: "https://mui.com/static/images/avatar/5.jpg",
          userGroups: [],
          directPermissions: [],
          status: "inactive",
          lastLogin: "2023-08-01T11:20:00Z",
          createdAt: "2023-05-05T00:00:00Z"
        }
      ]);
    }, 500);
  });
};
const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await mockFetchUsers();
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
const createUser = createAsyncThunk(
  "users/createUser",
  async (user, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u7528\u6237\u521B\u5EFA\u6210\u529F", "success"));
      return {
        id: `user${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: "active",
        ...user
      };
    } catch (error) {
      dispatch(displayToast("\u7528\u6237\u521B\u5EFA\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const updateUser = createAsyncThunk(
  "users/updateUser",
  async (user, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u7528\u6237\u66F4\u65B0\u6210\u529F", "success"));
      return user;
    } catch (error) {
      dispatch(displayToast("\u7528\u6237\u66F4\u65B0\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const deleteUser = createAsyncThunk(
  "users/deleteUser",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u7528\u6237\u5220\u9664\u6210\u529F", "success"));
      return id;
    } catch (error) {
      dispatch(displayToast("\u7528\u6237\u5220\u9664\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const toggleUserStatus = createAsyncThunk(
  "users/toggleUserStatus",
  async ({ id, status }, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast(`\u7528\u6237${status === "active" ? "\u6FC0\u6D3B" : "\u7981\u7528"}\u6210\u529F`, "success"));
      return { id, status };
    } catch (error) {
      dispatch(displayToast("\u64CD\u4F5C\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const assignUserGroups = createAsyncThunk(
  "users/assignUserGroups",
  async ({ userId, userGroups }, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u7528\u6237\u7EC4\u5206\u914D\u6210\u529F", "success"));
      return { userId, userGroups };
    } catch (error) {
      dispatch(displayToast("\u7528\u6237\u7EC4\u5206\u914D\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const assignDirectPermissions = createAsyncThunk(
  "users/assignDirectPermissions",
  async ({ userId, permissions }, { dispatch, rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch(displayToast("\u6743\u9650\u5206\u914D\u6210\u529F", "success"));
      return { userId, permissions };
    } catch (error) {
      dispatch(displayToast("\u6743\u9650\u5206\u914D\u5931\u8D25", "error"));
      return rejectWithValue(error.message);
    }
  }
);
const initialState = {
  users: [],
  loading: false,
  error: null,
  currentUser: null
};
const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    resetUserState: () => initialState,
    setCurrentUser: (state, action) => {
      state.currentUser = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.pending, (state) => {
      state.loading = true;
      state.error = null;
    }).addCase(fetchUsers.fulfilled, (state, action) => {
      state.loading = false;
      state.users = action.payload;
    }).addCase(fetchUsers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    }).addCase(createUser.fulfilled, (state, action) => {
      state.users.push(action.payload);
    }).addCase(updateUser.fulfilled, (state, action) => {
      const index = state.users.findIndex((user) => user.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = action.payload;
      }
    }).addCase(deleteUser.fulfilled, (state, action) => {
      state.users = state.users.filter((user) => user.id !== action.payload);
    }).addCase(toggleUserStatus.fulfilled, (state, action) => {
      const index = state.users.findIndex((user) => user.id === action.payload.id);
      if (index !== -1) {
        state.users[index].status = action.payload.status;
      }
    }).addCase(assignUserGroups.fulfilled, (state, action) => {
      const index = state.users.findIndex((user) => user.id === action.payload.userId);
      if (index !== -1) {
        state.users[index].userGroups = action.payload.userGroups;
      }
    }).addCase(assignDirectPermissions.fulfilled, (state, action) => {
      const index = state.users.findIndex((user) => user.id === action.payload.userId);
      if (index !== -1) {
        state.users[index].directPermissions = action.payload.permissions;
      }
    });
  }
});
const { resetUserState, setCurrentUser } = userSlice.actions;
const selectAllUsers = (state) => state.users.users;
const selectUserById = (state, id) => state.users.users.find((user) => user.id === id);
const selectCurrentUser = (state) => state.users.currentUser;
const selectUserLoading = (state) => state.users.loading;
const selectUserError = (state) => state.users.error;
const selectUserPermissions = (state, userId) => {
  const user = state.users.users.find((user2) => user2.id === userId);
  if (!user)
    return [];
  const directPermissions = user.directPermissions || [];
  let groupPermissions = [];
  if (user.userGroups && user.userGroups.length > 0) {
    user.userGroups.forEach((groupId) => {
      const group = state.userGroups.userGroups.find((g) => g.id === groupId);
      if (group) {
        groupPermissions = [...groupPermissions, ...group.permissions || []];
        if (group.permissionGroups && group.permissionGroups.length > 0) {
          group.permissionGroups.forEach((pgId) => {
            const permGroup = state.permissions.permissionGroups.find((pg) => pg.id === pgId);
            if (permGroup && permGroup.permissions) {
              groupPermissions = [...groupPermissions, ...permGroup.permissions];
            }
          });
        }
      }
    });
  }
  return [.../* @__PURE__ */ new Set([...directPermissions, ...groupPermissions])];
};
const hasPermission = (permissions, permissionId) => {
  return permissions.includes(permissionId);
};
var userReducer = userSlice.reducer;
const initializeLocalStorage = () => {
  if (!localStorage.getItem("datasets")) {
    localStorage.setItem("datasets", JSON.stringify(initialState$8.datasets));
  }
  if (!localStorage.getItem("connections")) {
    localStorage.setItem("connections", JSON.stringify(initialState$3.connections));
  }
  if (!localStorage.getItem("apis")) {
    localStorage.setItem("apis", JSON.stringify(initialState$9.apis));
  }
};
initializeLocalStorage();
const store = configureStore({
  reducer: {
    api: apiReducer,
    datasets: datasetReducer,
    subscriptions: subscriptionReducer,
    ui: uiReducer,
    auth: authReducer,
    notifications: notificationReducer,
    connections: connectionReducer,
    permissions: permissionReducer,
    userGroups: userGroupReducer,
    users: userReducer
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: false
  }),
  devTools: false
});
export { API_STATUS, API_TYPES, DATASET_FORMATS, DATASET_SOURCES, DATASET_STATUS, DATASET_TYPES, SUBSCRIPTION_STATUS, addNotification, assignDirectPermissions, assignPermissionGroups, assignPermissions, assignUserGroups, authSlice, bindDatasetToApi, bindWhitelist, clearAllNotifications, clearApiFilters, clearDatasetFilters, closeDialog, createApi, createConnection, createDataset, createNotification, createPermission, createPermissionGroup, createSubscription, createUser, createUserGroup, deleteConnection, deleteNotification, deletePermission, deletePermissionGroup, deleteUser, deleteUserGroup, displayToast, fetchApis, fetchCategories, fetchConnections, fetchDatasets, fetchDbTableMappings, fetchNotifications, fetchNotificationsFailure, fetchNotificationsStart, fetchNotificationsSuccess, fetchPermissions, fetchSubscriptions, fetchUserGroups, fetchUsers, fetchWhitelistBindings, hasPermission, hideToast, linkApiToDataset, login, loginFailure, loginStart, loginSuccess, logout, mapDatasetToDbTable, markAllAsSeen, markAsSeen, notificationSlice, openDialog, resetPermissionState, resetUserGroupState, resetUserState, selectActiveConnections, selectActiveTab, selectAllApis, selectAllConnections, selectAllDatasets, selectAllPermissionGroups, selectAllPermissions, selectAllSubscriptions, selectAllUserGroups, selectAllUsers, selectApiById, selectApiIds, selectApiStats, selectApisByCategory, selectAuth, selectAuthError, selectAuthLoading, selectConnectionById, selectCurrentTheme, selectCurrentUser, selectDarkMode, selectDatasetApis, selectDatasetById, selectDatasetDbMappings, selectDatasetIds, selectDatasetStats, selectDialogs, selectDrawerOpen, selectFilteredApis, selectFilteredDatasets, selectIsAuthenticated, selectLanguage, selectNotificationError, selectNotificationLoading, selectNotifications, selectPermissionError, selectPermissionLoading, selectSubscriptionById, selectSubscriptionIds, selectSubscriptionStats, selectSubscriptionsByApiId, selectSubscriptionsByUserId, selectToast, selectUnseenCount, selectUser, selectUserById, selectUserError, selectUserGroupById, selectUserGroupError, selectUserGroupLoading, selectUserLoading, selectUserPermissions, selectWhitelistBindingsBySubscriptionId, setActiveTab, setApiFilters, setConnectionStatus, setCurrentUser, setDarkMode, setDatasetFilters, setDrawerOpen, setLanguage, setSelectedCategory, setSelectedDataset, setSelectedSubscription, setTheme, showToast, store, toggleDarkMode, toggleDrawer, toggleUserStatus, uiSlice, updateApiStatus, updateConnection, updateDataset, updatePermission, updatePermissionGroup, updateSubscriptionStatus, updateUser, updateUserGroup, updateUserProfile };
