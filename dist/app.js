'use strict';
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = function __defNormalProp(obj, key, value) {
  return key in obj ? __defProp(obj, key, {
    enumerable: true,
    configurable: true,
    writable: true,
    value: value
  }) : obj[key] = value;
};
var __spreadValues = function __spreadValues(a, b) {
  for (var prop in b || (b = {})) if (__hasOwnProp.call(b, prop)) __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols) {
    var _iterator = _createForOfIteratorHelper(__getOwnPropSymbols(b)),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var prop = _step.value;
        if (__propIsEnum.call(b, prop)) __defNormalProp(a, prop, b[prop]);
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  }
  return a;
};
var __spreadProps = function __spreadProps(a, b) {
  return __defProps(a, __getOwnPropDescs(b));
};
var __async = function __async(__this, __arguments, generator) {
  return new Promise(function (resolve, reject) {
    var fulfilled = function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    };
    var rejected = function rejected(value) {
      try {
        step(generator.throw(value));
      } catch (e) {
        reject(e);
      }
    };
    var step = function step(x) {
      return x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    };
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
var strings = {
  app: {
    title: "Xtream TV",
    subtitle: "IPTV for Tizen"
  },
  nav: {
    home: "Home",
    live: "Live",
    movies: "Movies",
    series: "Series",
    settings: "Settings"
  },
  login: {
    title: "Sign in to your account",
    server: "Server (URL)",
    username: "Username",
    password: "Password",
    submit: "Connect",
    errorInvalid: "Enter the server, username and password.",
    errorConnection: "Could not connect to the server. Check your details.",
    autoSplitTip: "Tip: Paste the full URL into the Server field to fill everything in automatically."
  },
  home: {
    continueWatching: "Continue watching",
    recentChannels: "Recent channels",
    sections: "Main sections",
    noContinue: "No recent videos."
  },
  live: {
    title: "Live Channels",
    favoritesCategory: "★ Favorites",
    allCategories: "All categories",
    noEPG: "No schedule information",
    now: "NOW",
    next: "NEXT"
  },
  vod: {
    moviesTitle: "Movies",
    seriesTitle: "Series",
    seasons: "Seasons",
    episodes: "Episodes",
    duration: "Duration",
    genre: "Genre",
    cast: "Cast",
    director: "Director",
    rating: "Rating",
    play: "Play",
    resume: "Continue watching",
    seasonPrefix: "Season",
    episodePrefix: "Episode",
    nextEpisode: "Next Episode",
    playbackError: "This episode could not be played.",
    playbackErrorRetry: "Trying alternate format (.mkv)..."
  },
  player: {
    audioTracks: "Audio",
    subtitleTracks: "Subtitles",
    buffering: "Loading stream...",
    live: "LIVE"
  },
  keys: {
    red: "Favorite",
    green: "Info",
    yellow: "Audio",
    blue: "Actions"
  },
  settings: {
    title: "Settings & Diagnostics",
    accountInfo: "Account Info",
    accountStatus: "Account Status",
    expirationDate: "Expiration Date",
    maxConnections: "Max Connections",
    activeConnections: "Active Connections",
    clearCache: "Clear Cache & Data",
    logout: "Sign Out",
    diagnostics: "Diagnostic Logs",
    noLogs: "No events logged.",
    copyLogs: "Copy Logs"
  },
  errors: {
    network: "Network error or connection refused.",
    authFailed: "Incorrect username or password.",
    streamFailed: "Error loading video. Try another channel."
  }
};
var KEYS = {
  CREDENTIALS: "xtreamtv_credentials",
  FAVORITES: "xtreamtv_favorites",
  RECENTS: "xtreamtv_recents",
  CONTINUE_WATCHING: "xtreamtv_continue_watching"
};
var AppState = /*#__PURE__*/function () {
  "use strict";

  function AppState() {
    _classCallCheck(this, AppState);
    this.credentials = null;
    this.favoriteChannelIds = /* @__PURE__ */new Set();
    this.recentChannels = [];
    this.continueWatchingItems = /* @__PURE__ */new Map();
    this.lastTimestamp = 0;
    this.loadFromStorage();
  }
  return _createClass(AppState, [{
    key: "getUniqueTimestamp",
    value: function getUniqueTimestamp() {
      var now = Date.now();
      if (now <= this.lastTimestamp) {
        now = this.lastTimestamp + 1;
      }
      this.lastTimestamp = now;
      return now;
    }
  }, {
    key: "loadFromStorage",
    value: function loadFromStorage() {
      var _this = this;
      try {
        var rawCreds = localStorage.getItem(KEYS.CREDENTIALS);
        if (rawCreds) {
          this.credentials = JSON.parse(rawCreds);
        }
      } catch (e) {
        this.credentials = null;
      }
      try {
        var rawFavs = localStorage.getItem(KEYS.FAVORITES);
        if (rawFavs) {
          var arr = JSON.parse(rawFavs);
          if (Array.isArray(arr)) {
            this.favoriteChannelIds = new Set(arr);
          }
        }
      } catch (e) {
        this.favoriteChannelIds = /* @__PURE__ */new Set();
      }
      try {
        var rawRecents = localStorage.getItem(KEYS.RECENTS);
        if (rawRecents) {
          var _arr = JSON.parse(rawRecents);
          if (Array.isArray(_arr)) {
            this.recentChannels = _arr;
          }
        }
      } catch (e) {
        this.recentChannels = [];
      }
      try {
        var rawCw = localStorage.getItem(KEYS.CONTINUE_WATCHING);
        if (rawCw) {
          var _arr2 = JSON.parse(rawCw);
          if (Array.isArray(_arr2)) {
            _arr2.forEach(function (item) {
              _this.continueWatchingItems.set(String(item.streamId), item);
            });
          }
        }
      } catch (e) {
        this.continueWatchingItems.clear();
      }
    }
    // Credentials
  }, {
    key: "getCredentials",
    value: function getCredentials() {
      return this.credentials ? __spreadValues({}, this.credentials) : null;
    }
  }, {
    key: "saveCredentials",
    value: function saveCredentials(creds) {
      this.credentials = __spreadValues({}, creds);
      try {
        localStorage.setItem(KEYS.CREDENTIALS, JSON.stringify(creds));
      } catch (e) {}
    }
  }, {
    key: "clearCredentials",
    value: function clearCredentials() {
      this.credentials = null;
      try {
        localStorage.removeItem(KEYS.CREDENTIALS);
      } catch (e) {}
    }
    // Favorites (D26)
  }, {
    key: "isFavoriteChannel",
    value: function isFavoriteChannel(streamId) {
      return this.favoriteChannelIds.has(String(streamId)) || this.favoriteChannelIds.has(Number(streamId));
    }
  }, {
    key: "toggleFavoriteChannel",
    value: function toggleFavoriteChannel(streamId) {
      var keyStr = String(streamId);
      var keyNum = Number(streamId);
      if (this.favoriteChannelIds.has(keyStr) || this.favoriteChannelIds.has(keyNum)) {
        this.favoriteChannelIds.delete(keyStr);
        this.favoriteChannelIds.delete(keyNum);
      } else {
        this.favoriteChannelIds.add(keyStr);
      }
      this.saveFavorites();
      return this.isFavoriteChannel(streamId);
    }
  }, {
    key: "saveFavorites",
    value: function saveFavorites() {
      try {
        localStorage.setItem(KEYS.FAVORITES, JSON.stringify(Array.from(this.favoriteChannelIds)));
      } catch (e) {}
    }
  }, {
    key: "getFavoriteChannelIds",
    value: function getFavoriteChannelIds() {
      return Array.from(this.favoriteChannelIds);
    }
    // Recents
  }, {
    key: "addRecentChannel",
    value: function addRecentChannel(channel) {
      this.recentChannels = this.recentChannels.filter(function (c) {
        return String(c.stream_id) !== String(channel.stream_id);
      });
      this.recentChannels.unshift(channel);
      if (this.recentChannels.length > 10) {
        this.recentChannels.pop();
      }
      try {
        localStorage.setItem(KEYS.RECENTS, JSON.stringify(this.recentChannels));
      } catch (e) {}
    }
  }, {
    key: "getRecentChannels",
    value: function getRecentChannels() {
      return _toConsumableArray(this.recentChannels);
    }
    // Continue Watching
  }, {
    key: "updateContinueWatching",
    value: function updateContinueWatching(item) {
      if (item.durationSec > 0 && item.positionSec / item.durationSec > 0.95) {
        this.continueWatchingItems.delete(String(item.streamId));
      } else {
        var fullItem = __spreadProps(__spreadValues({}, item), {
          updatedAt: this.getUniqueTimestamp()
        });
        this.continueWatchingItems.set(String(item.streamId), fullItem);
      }
      this.saveContinueWatching();
    }
  }, {
    key: "getContinueWatchingList",
    value: function getContinueWatchingList() {
      var list = Array.from(this.continueWatchingItems.values());
      list.sort(function (a, b) {
        return b.updatedAt - a.updatedAt;
      });
      return list;
    }
  }, {
    key: "getContinueWatchingItem",
    value: function getContinueWatchingItem(streamId) {
      return this.continueWatchingItems.get(String(streamId));
    }
  }, {
    key: "saveContinueWatching",
    value: function saveContinueWatching() {
      try {
        var list = this.getContinueWatchingList().slice(0, 20);
        localStorage.setItem(KEYS.CONTINUE_WATCHING, JSON.stringify(list));
      } catch (e) {}
    }
  }, {
    key: "clearAllState",
    value: function clearAllState() {
      this.clearCredentials();
      this.favoriteChannelIds.clear();
      this.recentChannels = [];
      this.continueWatchingItems.clear();
      try {
        localStorage.removeItem(KEYS.FAVORITES);
        localStorage.removeItem(KEYS.RECENTS);
        localStorage.removeItem(KEYS.CONTINUE_WATCHING);
      } catch (e) {}
    }
  }], [{
    key: "getInstance",
    value: function getInstance() {
      if (!AppState.instance) {
        AppState.instance = new AppState();
      }
      return AppState.instance;
    }
  }]);
}();
var store = AppState.getInstance();
var STORAGE_KEY = "xtreamtv_diag_logs";
var MAX_MEMORY_LOGS = 200;
var MAX_STORAGE_LOGS = 30;
function stripQueryForDiagnostics(url) {
  var queryIndex = url.indexOf("?");
  return queryIndex === -1 ? url : url.slice(0, queryIndex);
}
function sanitizeDiagnosticLogUrls(logs) {
  var changed = false;
  logs.forEach(function (entry) {
    if (entry && entry.context && typeof entry.context.url === "string") {
      var safeUrl = stripQueryForDiagnostics(entry.context.url);
      if (safeUrl !== entry.context.url) {
        entry.context.url = safeUrl;
        changed = true;
      }
    }
  });
  return changed;
}
var DiagnosticCollector = /*#__PURE__*/function () {
  "use strict";

  function DiagnosticCollector() {
    _classCallCheck(this, DiagnosticCollector);
    this.memoryLogs = [];
    this.listeners = [];
    this.loadFromStorage();
  }
  return _createClass(DiagnosticCollector, [{
    key: "loadFromStorage",
    value: function loadFromStorage() {
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            this.memoryLogs = parsed;
            if (sanitizeDiagnosticLogUrls(this.memoryLogs)) this.saveToStorage();
          }
        }
      } catch (e) {
        this.memoryLogs = [];
      }
    }
  }, {
    key: "saveToStorage",
    value: function saveToStorage() {
      try {
        var lastLogs = this.memoryLogs.slice(-MAX_STORAGE_LOGS);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lastLogs));
      } catch (e) {}
    }
  }, {
    key: "log",
    value: function log(level, code, message, context) {
      var entry = {
        timestamp: (/* @__PURE__ */new Date()).toISOString(),
        level: level,
        code: code,
        message: message,
        context: context
      };
      this.memoryLogs.push(entry);
      if (this.memoryLogs.length > MAX_MEMORY_LOGS) {
        this.memoryLogs.shift();
      }
      this.saveToStorage();
      this.notifyListeners(entry);
      return entry;
    }
  }, {
    key: "reportError",
    value: function reportError(code, message, context) {
      return this.log("error", code, message, context);
    }
  }, {
    key: "logInfo",
    value: function logInfo(code, message, context) {
      return this.log("info", code, message, context);
    }
  }, {
    key: "getLogs",
    value: function getLogs() {
      return _toConsumableArray(this.memoryLogs);
    }
  }, {
    key: "clearLogs",
    value: function clearLogs() {
      this.memoryLogs = [];
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
    }
  }, {
    key: "subscribe",
    value: function subscribe(listener) {
      var _this2 = this;
      this.listeners.push(listener);
      return function () {
        _this2.listeners = _this2.listeners.filter(function (l) {
          return l !== listener;
        });
      };
    }
  }, {
    key: "notifyListeners",
    value: function notifyListeners(entry) {
      for (var i = 0; i < this.listeners.length; i++) {
        try {
          this.listeners[i](entry);
        } catch (e) {}
      }
    }
  }], [{
    key: "getInstance",
    value: function getInstance() {
      if (!DiagnosticCollector.instance) {
        DiagnosticCollector.instance = new DiagnosticCollector();
      }
      return DiagnosticCollector.instance;
    }
  }]);
}();
var logger = DiagnosticCollector.getInstance();
function objectValues(obj) {
  var out = [];
  Object.keys(obj).forEach(function (k) {
    out.push(obj[k]);
  });
  return out;
}
function safeArray(data) {
  if (Array.isArray(data)) return data;
  if (data && _typeof(data) === "object") {
    return objectValues(data);
  }
  return [];
}
function parseCredentialsFromUrl(inputServer, inputUser, inputPass) {
  var server = (inputServer || "").trim();
  var user = (inputUser || "").trim();
  var pass = (inputPass || "").trim();
  if (server.indexOf("?") !== -1) {
    var parts = server.split("?");
    server = parts[0];
    var query = parts.slice(1).join("?");
    query.split("&").forEach(function (pair) {
      if (!pair) return;
      var eq = pair.indexOf("=");
      if (eq === -1) return;
      var key = decodeURIComponent(pair.slice(0, eq).replace(/\+/g, " "));
      var value = decodeURIComponent(pair.slice(eq + 1).replace(/\+/g, " "));
      if (key === "username" && value) user = value;
      if (key === "password" && value) pass = value;
    });
    var schemeEnd = server.indexOf("://");
    var afterScheme = schemeEnd === -1 ? server : server.slice(schemeEnd + 3);
    var slash = afterScheme.indexOf("/");
    if (slash !== -1) {
      server = (schemeEnd === -1 ? "" : server.slice(0, schemeEnd + 3)) + afterScheme.slice(0, slash);
    }
  }
  if (server && !/^https?:\/\//i.test(server)) {
    server = "http://".concat(server);
  }
  server = server.replace(/\/+$/, "");
  return {
    serverUrl: server,
    username: user,
    password: pass
  };
}
var XtreamClient = /*#__PURE__*/function () {
  "use strict";

  function XtreamClient(credentials) {
    _classCallCheck(this, XtreamClient);
    this.credentials = parseCredentialsFromUrl(credentials.serverUrl, credentials.username, credentials.password);
  }
  return _createClass(XtreamClient, [{
    key: "getCredentials",
    value: function getCredentials() {
      return __spreadValues({}, this.credentials);
    }
  }, {
    key: "updateCredentials",
    value: function updateCredentials(credentials) {
      this.credentials = parseCredentialsFromUrl(credentials.serverUrl, credentials.username, credentials.password);
    }
  }, {
    key: "getApiUrl",
    value: function getApiUrl(action, params) {
      var serverUrl = this.credentials.serverUrl;
      var username = this.credentials.username;
      var password = this.credentials.password;
      var query = ["username=" + encodeURIComponent(username), "password=" + encodeURIComponent(password)];
      if (action) {
        query.push("action=" + encodeURIComponent(action));
      }
      var p = params || {};
      Object.keys(p).forEach(function (key) {
        query.push(encodeURIComponent(key) + "=" + encodeURIComponent(String(p[key])));
      });
      return serverUrl + "/player_api.php?" + query.join("&");
    }
  }, {
    key: "fetchJson",
    value: function fetchJson(url) {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee() {
        var res, _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              _context.p = 0;
              _context.n = 1;
              return fetch(url);
            case 1:
              res = _context.v;
              if (res.ok) {
                _context.n = 2;
                break;
              }
              throw new Error("HTTP Error ".concat(res.status, ": ").concat(res.statusText));
            case 2:
              _context.n = 3;
              return res.json();
            case 3:
              return _context.a(2, _context.v);
            case 4:
              _context.p = 4;
              _t = _context.v;
              logger.reportError("API_FETCH_ERR", _t.message || "Error fetching API", {
                url: stripQueryForDiagnostics(url)
              });
              throw _t;
            case 5:
              return _context.a(2);
          }
        }, _callee, null, [[0, 4]]);
      }));
    }
  }, {
    key: "authenticate",
    value: function authenticate() {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee2() {
        var url, data;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              url = this.getApiUrl();
              _context2.n = 1;
              return this.fetchJson(url);
            case 1:
              data = _context2.v;
              if (!(!data || !data.user_info)) {
                _context2.n = 2;
                break;
              }
              throw new Error("Invalid authentication response.");
            case 2:
              if (!(data.user_info.auth === 0 || data.user_info.status === "Disabled")) {
                _context2.n = 3;
                break;
              }
              throw new Error("Incorrect username or password, or account disabled.");
            case 3:
              return _context2.a(2, data);
          }
        }, _callee2, this);
      }));
    }
  }, {
    key: "getLiveCategories",
    value: function getLiveCategories() {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee3() {
        var url, data;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              url = this.getApiUrl("get_live_categories");
              _context3.n = 1;
              return this.fetchJson(url);
            case 1:
              data = _context3.v;
              return _context3.a(2, safeArray(data));
          }
        }, _callee3, this);
      }));
    }
  }, {
    key: "getLiveStreams",
    value: function getLiveStreams(categoryId) {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee4() {
        var params, url, data;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.n) {
            case 0:
              params = {};
              if (categoryId && categoryId !== "all") {
                params.category_id = categoryId;
              }
              url = this.getApiUrl("get_live_streams", params);
              _context4.n = 1;
              return this.fetchJson(url);
            case 1:
              data = _context4.v;
              return _context4.a(2, safeArray(data));
          }
        }, _callee4, this);
      }));
    }
  }, {
    key: "getVodCategories",
    value: function getVodCategories() {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee5() {
        var url, data;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.n) {
            case 0:
              url = this.getApiUrl("get_vod_categories");
              _context5.n = 1;
              return this.fetchJson(url);
            case 1:
              data = _context5.v;
              return _context5.a(2, safeArray(data));
          }
        }, _callee5, this);
      }));
    }
  }, {
    key: "getVodStreams",
    value: function getVodStreams(categoryId) {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee6() {
        var params, url, data;
        return _regenerator().w(function (_context6) {
          while (1) switch (_context6.n) {
            case 0:
              params = {};
              if (categoryId && categoryId !== "all") {
                params.category_id = categoryId;
              }
              url = this.getApiUrl("get_vod_streams", params);
              _context6.n = 1;
              return this.fetchJson(url);
            case 1:
              data = _context6.v;
              return _context6.a(2, safeArray(data));
          }
        }, _callee6, this);
      }));
    }
  }, {
    key: "getVodInfo",
    value: function getVodInfo(vodId) {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee7() {
        var url;
        return _regenerator().w(function (_context7) {
          while (1) switch (_context7.n) {
            case 0:
              url = this.getApiUrl("get_vod_info", {
                vod_id: vodId
              });
              _context7.n = 1;
              return this.fetchJson(url);
            case 1:
              return _context7.a(2, _context7.v);
          }
        }, _callee7, this);
      }));
    }
  }, {
    key: "getSeriesCategories",
    value: function getSeriesCategories() {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee8() {
        var url, data;
        return _regenerator().w(function (_context8) {
          while (1) switch (_context8.n) {
            case 0:
              url = this.getApiUrl("get_series_categories");
              _context8.n = 1;
              return this.fetchJson(url);
            case 1:
              data = _context8.v;
              return _context8.a(2, safeArray(data));
          }
        }, _callee8, this);
      }));
    }
    /**
     * Action for series list in Xtream Codes API is `get_series` (NOT `get_series_streams`).
     */
  }, {
    key: "getSeriesStreams",
    value: function getSeriesStreams(categoryId) {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee9() {
        var params, url, data;
        return _regenerator().w(function (_context9) {
          while (1) switch (_context9.n) {
            case 0:
              params = {};
              if (categoryId && categoryId !== "all") {
                params.category_id = categoryId;
              }
              url = this.getApiUrl("get_series", params);
              _context9.n = 1;
              return this.fetchJson(url);
            case 1:
              data = _context9.v;
              return _context9.a(2, safeArray(data));
          }
        }, _callee9, this);
      }));
    }
  }, {
    key: "getSeriesInfo",
    value: function getSeriesInfo(seriesId) {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee0() {
        var url, data;
        return _regenerator().w(function (_context0) {
          while (1) switch (_context0.n) {
            case 0:
              url = this.getApiUrl("get_series_info", {
                series_id: seriesId
              });
              _context0.n = 1;
              return this.fetchJson(url);
            case 1:
              data = _context0.v;
              if (data && data.episodes && _typeof(data.episodes) === "object") {
                Object.keys(data.episodes).forEach(function (seasonKey) {
                  if (!Array.isArray(data.episodes[seasonKey]) && _typeof(data.episodes[seasonKey]) === "object") {
                    data.episodes[seasonKey] = objectValues(data.episodes[seasonKey]);
                  }
                });
              }
              return _context0.a(2, data || {
                info: {},
                seasons: [],
                episodes: {}
              });
          }
        }, _callee0, this);
      }));
    }
  }, {
    key: "getShortEPG",
    value: function getShortEPG(streamId, limit) {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee1() {
        var lim, url, data;
        return _regenerator().w(function (_context1) {
          while (1) switch (_context1.n) {
            case 0:
              lim = limit || 4;
              url = this.getApiUrl("get_short_epg", {
                stream_id: streamId,
                limit: lim
              });
              _context1.n = 1;
              return this.fetchJson(url);
            case 1:
              data = _context1.v;
              return _context1.a(2, data && Array.isArray(data.epg_listings) ? data : {
                epg_listings: []
              });
          }
        }, _callee1, this);
      }));
    }
    // Stream URL Builders
  }, {
    key: "buildLiveStreamUrl",
    value: function buildLiveStreamUrl(streamId, extension) {
      var ext = extension || "m3u8";
      var _this$credentials = this.credentials,
        serverUrl = _this$credentials.serverUrl,
        username = _this$credentials.username,
        password = _this$credentials.password;
      return "".concat(serverUrl, "/live/").concat(username, "/").concat(password, "/").concat(streamId, ".").concat(ext);
    }
  }, {
    key: "buildVodStreamUrl",
    value: function buildVodStreamUrl(streamId, extension) {
      var _this$credentials2 = this.credentials,
        serverUrl = _this$credentials2.serverUrl,
        username = _this$credentials2.username,
        password = _this$credentials2.password;
      var ext = (extension || "mp4").replace(/^\./, "");
      return "".concat(serverUrl, "/movie/").concat(username, "/").concat(password, "/").concat(streamId, ".").concat(ext);
    }
  }, {
    key: "buildSeriesStreamUrl",
    value: function buildSeriesStreamUrl(streamId, extension) {
      var _this$credentials3 = this.credentials,
        serverUrl = _this$credentials3.serverUrl,
        username = _this$credentials3.username,
        password = _this$credentials3.password;
      var ext = (extension || "mp4").replace(/^\./, "");
      return "".concat(serverUrl, "/series/").concat(username, "/").concat(password, "/").concat(streamId, ".").concat(ext);
    }
  }]);
}();
var loadPromise = null;
function loadHls() {
  if (window.Hls) {
    return Promise.resolve(window.Hls);
  }
  if (loadPromise) {
    return loadPromise;
  }
  loadPromise = new Promise(function (resolve, reject) {
    var script = document.createElement("script");
    script.src = "./hls.min.js";
    script.async = true;
    script.onload = function () {
      if (window.Hls) {
        logger.logInfo("HLS_JS_LOADED", "hls.js loaded on demand");
        resolve(window.Hls);
      } else {
        var err = new Error("hls.js loaded but did not expose window.Hls");
        logger.reportError("HLS_JS_NO_GLOBAL", err.message, {});
        reject(err);
      }
    };
    script.onerror = function () {
      var err = new Error("Failed to load ./hls.min.js");
      logger.reportError("HLS_JS_LOAD_FAIL", err.message, {});
      loadPromise = null;
      reject(err);
    };
    document.head.appendChild(script);
  });
  return loadPromise;
}
var VideoPlayer = /*#__PURE__*/function () {
  "use strict";

  function VideoPlayer() {
    _classCallCheck(this, VideoPlayer);
    this.videoElement = null;
    this.hlsInstance = null;
    this.currentUrl = null;
    this.currentType = "live";
    this.ghostSeekTime = 0;
    this.seekTimer = null;
    this.isSeeking = false;
    this.zapTimer = null;
    this.pendingZapIndex = null;
    this.currentAudioTrackIndex = 0;
    this.hasRetriedMkv = false;
  }
  return _createClass(VideoPlayer, [{
    key: "init",
    value: function init() {
      var elementId = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "video-player";
      this.videoElement = document.getElementById(elementId);
      if (!this.videoElement) {
        this.videoElement = document.createElement("video");
        this.videoElement.id = elementId;
        document.body.appendChild(this.videoElement);
      }
      this.attachMediaEvents();
      try {
        var ve = this.videoElement;
        var cp = function (t) { return ve.canPlayType(t) || "no"; };
        logger.logInfo("ENV", "m3u8=" + cp("application/vnd.apple.mpegurl") + " ts=" + cp("video/mp2t") + " mp4=" + cp("video/mp4") + " mkv=" + cp("video/x-matroska") + " MSE=" + (typeof window.MediaSource !== "undefined") + " AVPlay=" + !!(window.webapis && window.webapis.avplay), { ua: navigator.userAgent });
      } catch (e) {}
    }
  }, {
    key: "setVideoElement",
    value: function setVideoElement(element) {
      this.videoElement = element;
      this.attachMediaEvents();
    }
  }, {
    key: "attachMediaEvents",
    value: function attachMediaEvents() {
      var _this3 = this;
      if (!this.videoElement) return;
      this.videoElement.onended = function () {
        logger.logInfo("PLAYER_ENDED", "Playback ended");
      };
      this.videoElement.onerror = null;
      if (this._errListenerAttached === this.videoElement) return;
      this._errListenerAttached = this.videoElement;
      this.videoElement.addEventListener("error", function () {
        var v = _this3.videoElement;
        if (!v || !_this3.currentUrl) return;
        var err = v.error;
        var code = err ? err.code : 0;
        var names = { 1: "ABORTED", 2: "NETWORK", 3: "DECODE", 4: "FORMAT NOT SUPPORTED" };
        var label = "code " + code + " " + (names[code] || "UNKNOWN");
        var cur = _this3.currentUrl;
        var ext = (cur.match(/\.([a-z0-9]+)(\?|$)/i) || [])[1] || "?";
        logger.reportError("PLAYER_ERR", "HTML5 Video Error (" + label + ", ." + ext + ", " + _this3.currentType + ")", {
          code: code,
          message: err && err.message ? err.message : "",
          format: ext
        });
        if (_this3.currentType !== "live") return;
        if (/\.m3u8(\?|$)/i.test(cur) && !_this3.triedTs) {
          _this3.triedTs = true;
          _this3.liveM3u8Url = cur;
          var tsUrl = cur.replace(/\.m3u8(\?|$)/i, ".ts$1");
          logger.logInfo("LIVE_RETRY_TS", "Retrying live channel as .ts");
          _this3.currentUrl = tsUrl;
          _this3.playNative(tsUrl);
          return;
        }
        if (_this3.triedTs && !_this3.triedHlsJs && _this3.liveM3u8Url && typeof window.MediaSource !== "undefined") {
          _this3.triedHlsJs = true;
          logger.logInfo("LIVE_RETRY_HLSJS", "Retrying live channel with hls.js");
          _this3.currentUrl = _this3.liveM3u8Url;
          v.removeAttribute("src");
          _this3.playWithHlsJs(_this3.liveM3u8Url);
          return;
        }
        try { showToast(strings.errors.streamFailed + " (" + label + ")"); } catch (e) {}
      });
    }
    /**
     * Release video player stream (D7, D9)
     * Must use pause() + removeAttribute('src') + load()
     */
  }, {
    key: "release",
    value: function release() {
      if (this.seekTimer) clearTimeout(this.seekTimer);
      if (this.zapTimer) clearTimeout(this.zapTimer);
      if (this.hlsInstance) {
        try {
          this.hlsInstance.destroy();
        } catch (e) {}
        this.hlsInstance = null;
      }
      if (this.videoElement) {
        try {
          this.videoElement.pause();
        } catch (e) {}
        this.videoElement.removeAttribute("src");
        try {
          this.videoElement.load();
        } catch (e) {}
        this.videoElement.classList.remove("active");
        this.videoElement.style.display = "none";
      }
      this.currentUrl = null;
      this.isSeeking = false;
      this.hasRetriedMkv = false;
      logger.logInfo("PLAYER_RELEASED", "Video stream released cleanly");
    }
    /**
     * Play stream safely by releasing existing stream first.
     */
  }, {
    key: "playStream",
    value: function playStream(url) {
      var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "live";
      this.release();
      this.currentUrl = url;
      this.currentType = type;
      this.hasRetriedMkv = false;
      this.triedTs = false;
      this.triedHlsJs = false;
      this.liveM3u8Url = null;
      if (!this.videoElement) return;
      this.videoElement.classList.add("active");
      this.videoElement.style.display = "block";
      var isHls = /\.m3u8(\?|$)/i.test(url);
      var nativeHls = this.videoElement.canPlayType("application/vnd.apple.mpegurl");
      var hasMediaSource = typeof window !== "undefined" && typeof window.MediaSource !== "undefined";
      if (isHls && !nativeHls && hasMediaSource) {
        this.playWithHlsJs(url);
      } else {
        this.playNative(url);
      }
      logger.logInfo("PLAYER_PLAYING", "Playing ".concat(type, " stream"), {
        url: url
      });
    }
    /** Só usado onde não há HLS nativo — na prática, o harness de navegador. */
  }, {
    key: "playWithHlsJs",
    value: function playWithHlsJs(url) {
      var _this4 = this;
      loadHls().then(function (Hls) {
        if (_this4.currentUrl !== url || !_this4.videoElement) return;
        if (!Hls.isSupported()) {
          logger.reportError("HLS_JS_UNSUPPORTED", "hls.js is not supported here", {
            url: url
          });
          _this4.playNative(url);
          return;
        }
        _this4.hlsInstance = new Hls({
          enableWorker: true,
          lowLatencyMode: true
        });
        _this4.hlsInstance.loadSource(url);
        _this4.hlsInstance.attachMedia(_this4.videoElement);
        _this4.hlsInstance.on(Hls.Events.MANIFEST_PARSED, function () {
          var playPromise = _this4.videoElement && _this4.videoElement.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(function (err) {
              logger.reportError("PLAYER_PLAY_FAIL", err.message || "HLS Play failed", {
                url: url
              });
            });
          }
        });
        _this4.hlsInstance.on(Hls.Events.ERROR, function (_, data) {
          if (data && data.fatal) {
            logger.reportError("HLS_FATAL_ERR", data.type + " / " + data.details, {
              details: data.details
            });
            try { showToast(strings.errors.streamFailed + " (hls.js: " + data.details + ")"); } catch (e) {}
          }
        });
      }).catch(function (err) {
        logger.reportError("HLS_JS_LOAD_FAIL", err.message || "Failed to load hls.js", {
          url: url
        });
        if (_this4.currentUrl === url) _this4.playNative(url);
      });
    }
  }, {
    key: "playNative",
    value: function playNative(url) {
      if (!this.videoElement) return;
      this.videoElement.src = url;
      var playPromise = this.videoElement.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function (err) {
          logger.reportError("PLAYER_PLAY_FAIL", err.message || "Play failed", {
            url: url
          });
        });
      }
    }
    /**
     * Seek with accumulation (D18)
     */
  }, {
    key: "seekAccumulated",
    value: function seekAccumulated(deltaSeconds, onGhostTimeUpdate) {
      var _this5 = this;
      if (!this.videoElement || this.currentType === "live") return 0;
      var duration = this.videoElement.duration || 0;
      if (duration <= 0) return 0;
      if (!this.isSeeking) {
        this.isSeeking = true;
        this.ghostSeekTime = this.videoElement.currentTime;
      }
      this.ghostSeekTime = Math.max(0, Math.min(duration, this.ghostSeekTime + deltaSeconds));
      if (onGhostTimeUpdate) {
        onGhostTimeUpdate(this.ghostSeekTime);
      }
      if (this.seekTimer) {
        clearTimeout(this.seekTimer);
      }
      this.seekTimer = setTimeout(function () {
        if (_this5.videoElement) {
          _this5.videoElement.currentTime = _this5.ghostSeekTime;
          logger.logInfo("PLAYER_SEEK_APPLIED", "Seek applied to ".concat(_this5.ghostSeekTime, "s"));
        }
        _this5.isSeeking = false;
      }, 400);
      return this.ghostSeekTime;
    }
    /**
     * Zap with accumulation (D17)
     */
  }, {
    key: "zapAccumulated",
    value: function zapAccumulated(targetIndex, executeZap) {
      var _this6 = this;
      this.pendingZapIndex = targetIndex;
      if (this.zapTimer) {
        clearTimeout(this.zapTimer);
      }
      this.zapTimer = setTimeout(function () {
        if (_this6.pendingZapIndex !== null) {
          executeZap(_this6.pendingZapIndex);
          logger.logInfo("PLAYER_ZAP_EXECUTED", "Zap executed to channel index ".concat(_this6.pendingZapIndex));
          _this6.pendingZapIndex = null;
        }
      }, 600);
    }
    /**
     * Audio track management (D4, D28)
     */
  }, {
    key: "getAudioTracks",
    value: function getAudioTracks() {
      if (!this.videoElement) return [];
      var tracks = [];
      var mediaTracks = this.videoElement.audioTracks;
      if (mediaTracks && mediaTracks.length > 0) {
        for (var i = 0; i < mediaTracks.length; i++) {
          var tr = mediaTracks[i];
          var lang = tr.language || tr.label || "Track ".concat(i + 1);
          if (/^(po|pt|por|portuguese)$/i.test(lang.trim())) {
            lang = "Portuguese";
          } else if (/^(en|eng|english)$/i.test(lang.trim())) {
            lang = "English";
          }
          tracks.push({
            index: i,
            label: tr.label || lang,
            language: lang
          });
        }
      }
      return tracks;
    }
  }, {
    key: "cycleAudioTrack",
    value: function cycleAudioTrack() {
      var tracks = this.getAudioTracks();
      if (tracks.length < 2 || !this.videoElement) return null;
      this.currentAudioTrackIndex = (this.currentAudioTrackIndex + 1) % tracks.length;
      var mediaTracks = this.videoElement.audioTracks;
      if (mediaTracks) {
        for (var i = 0; i < mediaTracks.length; i++) {
          mediaTracks[i].enabled = i === this.currentAudioTrackIndex;
        }
      }
      logger.logInfo("PLAYER_AUDIO_SWITCH", "Audio track switched to index ".concat(this.currentAudioTrackIndex));
      return tracks[this.currentAudioTrackIndex];
    }
    /**
     * Playback retry mechanism for Series MKV mislabeling (D25)
     */
  }, {
    key: "shouldRetryWithMkv",
    value: function shouldRetryWithMkv(url) {
      if (this.hasRetriedMkv) {
        return {
          shouldRetry: false,
          retryUrl: url
        };
      }
      if (/\.(mp4|ts|m3u8)(\?|$)/i.test(url)) {
        this.hasRetriedMkv = true;
        var retryUrl = url.replace(/\.(mp4|ts)(\?|$)/i, ".mkv$2");
        logger.logInfo("PLAYER_RETRY_MKV", "Retrying playback with .mkv fallback (D25)", {
          originalUrl: url,
          retryUrl: retryUrl
        });
        return {
          shouldRetry: true,
          retryUrl: retryUrl
        };
      }
      return {
        shouldRetry: false,
        retryUrl: url
      };
    }
  }, {
    key: "getCurrentTime",
    value: function getCurrentTime() {
      return this.videoElement ? this.videoElement.currentTime : 0;
    }
  }, {
    key: "getDuration",
    value: function getDuration() {
      return this.videoElement ? this.videoElement.duration || 0 : 0;
    }
  }, {
    key: "isPaused",
    value: function isPaused() {
      return this.videoElement ? this.videoElement.paused : true;
    }
  }, {
    key: "togglePlayPause",
    value: function togglePlayPause() {
      if (!this.videoElement) return false;
      if (this.videoElement.paused) {
        this.videoElement.play();
        return true;
      } else {
        this.videoElement.pause();
        return false;
      }
    }
  }], [{
    key: "getInstance",
    value: function getInstance() {
      if (!VideoPlayer.instance) {
        VideoPlayer.instance = new VideoPlayer();
      }
      return VideoPlayer.instance;
    }
  }]);
}();
var videoPlayer = VideoPlayer.getInstance();
var FocusManager = /*#__PURE__*/function () {
  "use strict";

  function FocusManager() {
    _classCallCheck(this, FocusManager);
    this.activeZoneId = null;
    this.zones = /* @__PURE__ */new Map();
    this.currentFocusedNodeId = null;
    this.keyListeners = [];
    this.handleKeyDown = this.handleKeyDown.bind(this);
  }
  return _createClass(FocusManager, [{
    key: "registerZone",
    value: function registerZone(zone) {
      var _this7 = this;
      this.zones.set(zone.id, zone);
      zone.nodes.forEach(function (node) {
        if (node.element && !node.element._fmClickAttached) {
          node.element._fmClickAttached = true;
          node.element.addEventListener("click", function (e) {
            e.stopPropagation();
            _this7.setActiveZone(zone.id, node.id);
            if (node.onSelect) {
              node.onSelect();
            }
          });
        }
      });
    }
  }, {
    key: "unregisterZone",
    value: function unregisterZone(zoneId) {
      this.zones.delete(zoneId);
      if (this.activeZoneId === zoneId) {
        this.activeZoneId = null;
        this.currentFocusedNodeId = null;
      }
    }
  }, {
    key: "setActiveZone",
    value: function setActiveZone(zoneId, initialNodeId) {
      var zone = this.zones.get(zoneId);
      if (!zone) return;
      this.activeZoneId = zoneId;
      if (initialNodeId && zone.nodes.some(function (n) {
        return n.id === initialNodeId;
      })) {
        this.focusNode(initialNodeId);
      } else if (zone.nodes.length > 0) {
        this.focusNode(zone.nodes[0].id);
      }
    }
  }, {
    key: "getCurrentFocusedNode",
    value: function getCurrentFocusedNode() {
      var _this8 = this;
      if (!this.activeZoneId || !this.currentFocusedNodeId) return null;
      var zone = this.zones.get(this.activeZoneId);
      if (!zone) return null;
      return zone.nodes.find(function (n) {
        return n.id === _this8.currentFocusedNodeId;
      }) || null;
    }
  }, {
    key: "focusNode",
    value: function focusNode(nodeId) {
      var _this9 = this;
      if (!this.activeZoneId) return;
      var zone = this.zones.get(this.activeZoneId);
      if (!zone) return;
      var target = zone.nodes.find(function (n) {
        return n.id === nodeId;
      });
      if (!target) return;
      if (this.currentFocusedNodeId) {
        var prev = zone.nodes.find(function (n) {
          return n.id === _this9.currentFocusedNodeId;
        });
        if (prev) {
          prev.element.classList.remove("focused");
          if (prev.onBlur) prev.onBlur();
        }
      }
      this.currentFocusedNodeId = target.id;
      target.element.classList.add("focused");
      target.element.focus({
        preventScroll: true
      });
      if (target.onFocus) {
        target.onFocus();
      }
    }
  }, {
    key: "handleKeyAction",
    value: function handleKeyAction(action, event) {
      if (!this.activeZoneId) return false;
      var zone = this.zones.get(this.activeZoneId);
      if (!zone || zone.nodes.length === 0) return false;
      var current = this.getCurrentFocusedNode();
      if (action === "SELECT") {
        if (current && current.onSelect) {
          current.onSelect();
        }
        return true;
      }
      if (action === "BACK") {
        if (zone.onBack) {
          zone.onBack();
        }
        return true;
      }
      if (["UP", "DOWN", "LEFT", "RIGHT"].indexOf(action) !== -1) {
        if (!current) {
          this.focusNode(zone.nodes[0].id);
          return true;
        }
        var nextRow = current.row;
        var nextCol = current.col;
        if (action === "UP") nextRow--;
        if (action === "DOWN") nextRow++;
        if (action === "LEFT") nextCol--;
        if (action === "RIGHT") nextCol++;
        var nextNode = zone.nodes.find(function (n) {
          return n.row === nextRow && n.col === nextCol;
        });
        if (!nextNode && (action === "UP" || action === "DOWN")) {
          var rowNodes = zone.nodes.filter(function (n) {
            return n.row === nextRow;
          });
          if (rowNodes.length > 0) {
            nextNode = rowNodes.reduce(function (prev, curr) {
              return Math.abs(curr.col - current.col) < Math.abs(prev.col - current.col) ? curr : prev;
            });
          }
        }
        if (nextNode) {
          this.focusNode(nextNode.id);
          return true;
        } else {
          if (zone.onLeaveBoundary) {
            zone.onLeaveBoundary(action);
          }
          return true;
        }
      }
      return false;
    }
  }, {
    key: "mapKeyCodeToAction",
    value: function mapKeyCodeToAction(keyCode, keyStr) {
      if (keyCode === 38 || keyStr === "ArrowUp") return "UP";
      if (keyCode === 40 || keyStr === "ArrowDown") return "DOWN";
      if (keyCode === 37 || keyStr === "ArrowLeft") return "LEFT";
      if (keyCode === 39 || keyStr === "ArrowRight") return "RIGHT";
      if (keyCode === 13 || keyStr === "Enter") return "SELECT";
      if (keyCode === 8 || keyCode === 27 || keyCode === 10009 || keyStr === "10009" || keyStr === "Escape" || keyStr === "Backspace") return "BACK";
      if (keyCode === 403 || keyStr === "ColorF0Red" || keyStr === "r" || keyStr === "R") return "RED";
      if (keyCode === 404 || keyStr === "ColorF1Green" || keyStr === "g" || keyStr === "G") return "GREEN";
      if (keyCode === 405 || keyStr === "ColorF2Yellow" || keyStr === "y" || keyStr === "Y") return "YELLOW";
      if (keyCode === 406 || keyStr === "ColorF3Blue" || keyStr === "b" || keyStr === "B") return "BLUE";
      if (keyCode === 33 || keyCode === 427 || keyStr === "ChannelUp" || keyStr === "XF86RaiseChannel") return "CH_UP";
      if (keyCode === 34 || keyCode === 428 || keyStr === "ChannelDown" || keyStr === "XF86LowerChannel") return "CH_DOWN";
      if (keyCode === 32 || keyCode === 10252 || keyCode === 415 || keyCode === 19 || keyStr === "MediaPlayPause" || keyStr === "MediaPlay" || keyStr === "MediaPause") return "MEDIA_PLAY_PAUSE";
      if (keyCode === 413 || keyStr === "MediaStop") return "BACK";
      return null;
    }
  }, {
    key: "handleKeyDown",
    value: function handleKeyDown(e) {
      var action = this.mapKeyCodeToAction(e.keyCode, e.key);
      if (action) {
        var handled = this.handleKeyAction(action, e);
        if (handled) {
          e.preventDefault();
          e.stopPropagation();
        }
      }
    }
  }, {
    key: "attachKeyListeners",
    value: function attachKeyListeners() {
      window.addEventListener("keydown", this.handleKeyDown);
    }
  }, {
    key: "detachKeyListeners",
    value: function detachKeyListeners() {
      window.removeEventListener("keydown", this.handleKeyDown);
    }
  }]);
}();
var focusManager = new FocusManager();
function createIcon(name) {
  var size = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 24;
  var s = size;
  var common = "width=\"".concat(s, "\" height=\"").concat(s, "\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"");
  switch (name) {
    case "home":
      return "<svg ".concat(common, "><path d=\"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"></path><polyline points=\"9 22 9 12 15 12 15 22\"></polyline></svg>");
    case "live":
      return "<svg ".concat(common, "><rect x=\"2\" y=\"7\" width=\"20\" height=\"14\" rx=\"2\" ry=\"2\"></rect><path d=\"M17 2l-5 5-5-5\"></path></svg>");
    case "movies":
      return "<svg ".concat(common, "><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"></rect><path d=\"M6 4v16M18 4v16M2 8h20M2 16h20\"></path></svg>");
    case "series":
      return "<svg ".concat(common, "><rect x=\"2\" y=\"7\" width=\"20\" height=\"14\" rx=\"2\"></rect><path d=\"M6 3h12M9 5h6\"></path></svg>");
    case "settings":
      return "<svg ".concat(common, "><circle cx=\"12\" cy=\"12\" r=\"3\"></circle><path d=\"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z\"></path></svg>");
    case "star":
      return "<svg ".concat(common, "><polygon points=\"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2\"></polygon></svg>");
    case "starFilled":
      return "<svg width=\"".concat(s, "\" height=\"").concat(s, "\" viewBox=\"0 0 24 24\" fill=\"#F59E0B\" stroke=\"#F59E0B\" stroke-width=\"2\"><polygon points=\"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2\"></polygon></svg>");
    case "play":
      return "<svg ".concat(common, "><polygon points=\"5 3 19 12 5 21 5 3\"></polygon></svg>");
    case "clock":
      return "<svg ".concat(common, "><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><polyline points=\"12 6 12 12 16 14\"></polyline></svg>");
    case "chevronRight":
      return "<svg ".concat(common, "><polyline points=\"9 18 15 12 9 6\"></polyline></svg>");
    default:
      return "";
  }
}
function escapeHtml(str) {
  if (str === null || str === void 0) return "";
  var s = String(str);
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
var AppShell = /*#__PURE__*/function () {
  "use strict";

  function AppShell(options) {
    _classCallCheck(this, AppShell);
    this.activeTab = "home";
    this.clockTimer = null;
    this.activeTab = options.activeTab || "home";
    this.onSelectTab = options.onSelectTab;
    this.element = document.createElement("div");
    this.element.id = "app-shell";
    this.element.style.width = "100%";
    this.element.style.height = "100%";
    this.element.style.display = "flex";
    this.element.style.flexDirection = "row";
    this.element.style.backgroundColor = "#0d1117";
    this.element.style.color = "#e8eaed";
    this.element.style.overflow = "hidden";
    this.sidebarContainer = document.createElement("nav");
    this.sidebarContainer.id = "shell-sidebar";
    this.sidebarContainer.style.width = "240px";
    this.sidebarContainer.style.minWidth = "240px";
    this.sidebarContainer.style.height = "100%";
    this.sidebarContainer.style.backgroundColor = "#161b22";
    this.sidebarContainer.style.borderRight = "1px solid #2a313c";
    this.sidebarContainer.style.display = "flex";
    this.sidebarContainer.style.flexDirection = "column";
    this.sidebarContainer.style.padding = "32px 16px";
    this.sidebarContainer.style.boxSizing = "border-box";
    this.sidebarContainer.style.flexShrink = "0";
    var rightLayout = document.createElement("div");
    rightLayout.style.flex = "1 1 auto";
    rightLayout.style.height = "100%";
    rightLayout.style.display = "flex";
    rightLayout.style.flexDirection = "column";
    rightLayout.style.overflow = "hidden";
    rightLayout.style.boxSizing = "border-box";
    rightLayout.style.padding = "32px 48px";
    var header = document.createElement("header");
    header.style.height = "88px";
    header.style.minHeight = "88px";
    header.style.display = "flex";
    header.style.alignItems = "center";
    header.style.justifyContent = "space-between";
    header.style.flexShrink = "0";
    this.headerTitleElement = document.createElement("h1");
    this.headerTitleElement.style.fontSize = "40px";
    this.headerTitleElement.style.fontWeight = "600";
    this.headerTitleElement.style.margin = "0";
    this.headerTitleElement.style.color = "#e8eaed";
    this.headerClockElement = document.createElement("div");
    this.headerClockElement.style.fontSize = "24px";
    this.headerClockElement.style.color = "#8b949e";
    this.headerClockElement.style.fontFamily = "monospace";
    header.appendChild(this.headerTitleElement);
    header.appendChild(this.headerClockElement);
    this.contentArea = document.createElement("main");
    this.contentArea.id = "shell-content";
    this.contentArea.style.flex = "1 1 auto";
    this.contentArea.style.minHeight = "0";
    this.contentArea.style.display = "flex";
    this.contentArea.style.flexDirection = "column";
    this.contentArea.style.overflow = "hidden";
    this.footerContainer = document.createElement("footer");
    this.footerContainer.id = "shell-footer";
    this.footerContainer.style.height = "72px";
    this.footerContainer.style.minHeight = "72px";
    this.footerContainer.style.display = "flex";
    this.footerContainer.style.alignItems = "center";
    this.footerContainer.style.gap = "32px";
    this.footerContainer.style.borderTop = "1px solid #2a313c";
    this.footerContainer.style.paddingTop = "16px";
    this.footerContainer.style.marginTop = "16px";
    this.footerContainer.style.flexShrink = "0";
    rightLayout.appendChild(header);
    rightLayout.appendChild(this.contentArea);
    rightLayout.appendChild(this.footerContainer);
    this.element.appendChild(this.sidebarContainer);
    this.element.appendChild(rightLayout);
    this.renderSidebar();
    this.startClock();
  }
  return _createClass(AppShell, [{
    key: "getElement",
    value: function getElement() {
      return this.element;
    }
  }, {
    key: "getContentArea",
    value: function getContentArea() {
      return this.contentArea;
    }
  }, {
    key: "setTitle",
    value: function setTitle(title) {
      this.headerTitleElement.textContent = title;
    }
  }, {
    key: "setActiveTab",
    value: function setActiveTab(tab) {
      this.activeTab = tab;
      var buttons = Array.from(this.sidebarContainer.querySelectorAll(".sidebar-nav-btn"));
      buttons.forEach(function (btn) {
        var t = btn.getAttribute("data-tab");
        if (t === tab) {
          btn.classList.add("active");
          btn.style.backgroundColor = "#1c2230";
          btn.style.borderLeft = "4px solid #3b82f6";
          btn.style.color = "#e8eaed";
        } else {
          btn.classList.remove("active");
          btn.style.backgroundColor = "transparent";
          btn.style.borderLeft = "4px solid transparent";
          btn.style.color = "#8b949e";
        }
      });
    }
  }, {
    key: "setFooterKeys",
    value: function setFooterKeys(keys) {
      this.footerContainer.innerHTML = keys.map(function (k) {
        var bgMap = {
          red: "#ef4444",
          green: "#10b981",
          yellow: "#f59e0b",
          blue: "#3b82f6"
        };
        var colorHex = bgMap[k.color];
        var textColor = k.color === "yellow" ? "#000000" : "#ffffff";
        return "\n          <div style=\"display:flex; align-items:center; gap:10px; font-size:20px;\">\n            <span style=\"background-color:".concat(colorHex, "; color:").concat(textColor, "; padding:2px 10px; border-radius:4px; font-weight:bold; font-size:16px;\">\n              ").concat(k.color.toUpperCase(), "\n            </span>\n            <span style=\"color:#e8eaed;\">").concat(escapeHtml(k.label), "</span>\n          </div>\n        ");
      }).join("");
    }
  }, {
    key: "startClock",
    value: function startClock() {
      var _this0 = this;
      var pad22 = function pad22(n) {
        return n < 10 ? "0" + n : String(n);
      };
      var update = function update() {
        var now = /* @__PURE__ */new Date();
        _this0.headerClockElement.textContent = pad22(now.getHours()) + ":" + pad22(now.getMinutes());
      };
      update();
      this.clockTimer = setInterval(update, 1e4);
    }
  }, {
    key: "registerSidebarFocusZone",
    value: function registerSidebarFocusZone() {
      var _this1 = this;
      var buttons = Array.from(this.sidebarContainer.querySelectorAll(".sidebar-nav-btn"));
      var nodes = buttons.map(function (btn, index) {
        var tab = btn.getAttribute("data-tab");
        return {
          id: "sidebar-".concat(tab),
          element: btn,
          row: index,
          col: 0,
          onSelect: function onSelect() {
            _this1.setActiveTab(tab);
            _this1.onSelectTab(tab);
          }
        };
      });
      focusManager.registerZone({
        id: "sidebar-zone",
        cols: 1,
        nodes: nodes,
        onLeaveBoundary: function onLeaveBoundary(dir) {
          if (dir === "RIGHT") {
            _this1.onSelectTab(_this1.activeTab);
          }
        }
      });
      focusManager.setActiveZone("sidebar-zone");
    }
  }, {
    key: "renderSidebar",
    value: function renderSidebar() {
      var _this10 = this;
      var tabs = [{
        id: "home",
        label: "Home",
        iconName: "home"
      }, {
        id: "live",
        label: "Live",
        iconName: "live"
      }, {
        id: "movies",
        label: "Movies",
        iconName: "movies"
      }, {
        id: "series",
        label: "Series",
        iconName: "series"
      }, {
        id: "settings",
        label: "Settings",
        iconName: "settings"
      }];
      this.sidebarContainer.innerHTML = "\n      <div style=\"height:48px; display:flex; align-items:center; margin-bottom:32px; overflow:visible;\">\n        <span style=\"font-size:26px; font-weight:bold; color:#3b82f6; white-space:nowrap;\">Xtream TV</span>\n      </div>\n      <div style=\"display:flex; flex-direction:column; gap:12px; width:100%;\">\n        ".concat(tabs.map(function (t) {
        return "\n          <button class=\"focusable sidebar-nav-btn ".concat(t.id === _this10.activeTab ? "active" : "", "\" data-tab=\"").concat(t.id, "\"\n            style=\"display:flex; align-items:center; gap:16px; width:100%; padding:14px 16px; border:none; border-left:4px solid ").concat(t.id === _this10.activeTab ? "#3b82f6" : "transparent", "; background-color:").concat(t.id === _this10.activeTab ? "#1c2230" : "transparent", "; color:").concat(t.id === _this10.activeTab ? "#e8eaed" : "#8b949e", "; border-radius:8px; font-size:24px; cursor:pointer; box-sizing:border-box;\">\n            <span style=\"display:flex; align-items:center; justify-content:center;\">").concat(createIcon(t.iconName, 24), "</span>\n            <span style=\"white-space:nowrap;\">").concat(t.label, "</span>\n          </button>\n        ");
      }).join(""), "\n      </div>\n    ");
      this.setActiveTab(this.activeTab);
    }
  }]);
}();
var LoginView = /*#__PURE__*/function () {
  "use strict";

  function LoginView(options) {
    _classCallCheck(this, LoginView);
    this.errorMessageElement = null;
    this.submitButton = null;
    this.onLogin = options.onLogin;
    this.initialCredentials = options.initialCredentials;
    this.element = document.createElement("div");
    this.element.className = "login-view-pane";
    this.element.style.width = "100%";
    this.element.style.height = "100%";
    this.element.style.display = "flex";
    this.element.style.alignItems = "center";
    this.element.style.justifyContent = "center";
    this.element.style.backgroundColor = "#0d1117";
    this.render();
  }
  return _createClass(LoginView, [{
    key: "getElement",
    value: function getElement() {
      return this.element;
    }
  }, {
    key: "render",
    value: function render() {
      var _a, _b, _c;
      var serverVal = ((_a = this.initialCredentials) == null ? void 0 : _a.serverUrl) || "";
      var userVal = ((_b = this.initialCredentials) == null ? void 0 : _b.username) || "";
      var passVal = ((_c = this.initialCredentials) == null ? void 0 : _c.password) || "";
      this.element.innerHTML = "\n      <div style=\"width:720px; padding:48px; background-color:#161b22; border:1px solid #2a313c; border-radius:16px; box-shadow:0 20px 50px rgba(0,0,0,0.8); display:flex; flex-direction:column; gap:24px;\">\n        <div style=\"text-align:center;\">\n          <h1 style=\"font-size:40px; font-weight:bold; margin:0; color:#3b82f6;\">".concat(strings.login.title, "</h1>\n          <p style=\"font-size:24px; color:#8b949e; margin:8px 0 0 0;\">").concat(strings.app.title, "</p>\n        </div>\n\n        <div style=\"display:flex; flex-direction:column; gap:20px;\">\n          <div style=\"display:flex; flex-direction:column; gap:8px;\">\n            <label style=\"font-size:20px; color:#8b949e;\">").concat(strings.login.server, "</label>\n            <input type=\"text\" id=\"login-server\" class=\"focusable\" value=\"").concat(escapeHtml(serverVal), "\" placeholder=\"http://example.com:8080\"\n              style=\"width:100%; padding:16px; font-size:24px; background:#0d1117; border:2px solid #2a313c; border-radius:8px; color:#e8eaed; box-sizing:border-box;\" />\n          </div>\n          <div style=\"display:flex; flex-direction:column; gap:8px;\">\n            <label style=\"font-size:20px; color:#8b949e;\">").concat(strings.login.username, "</label>\n            <input type=\"text\" id=\"login-username\" class=\"focusable\" value=\"").concat(escapeHtml(userVal), "\" placeholder=\"Username\"\n              style=\"width:100%; padding:16px; font-size:24px; background:#0d1117; border:2px solid #2a313c; border-radius:8px; color:#e8eaed; box-sizing:border-box;\" />\n          </div>\n          <div style=\"display:flex; flex-direction:column; gap:8px;\">\n            <label style=\"font-size:20px; color:#8b949e;\">").concat(strings.login.password, "</label>\n            <input type=\"password\" id=\"login-password\" class=\"focusable\" value=\"").concat(escapeHtml(passVal), "\" placeholder=\"Password\"\n              style=\"width:100%; padding:16px; font-size:24px; background:#0d1117; border:2px solid #2a313c; border-radius:8px; color:#e8eaed; box-sizing:border-box;\" />\n          </div>\n          \n          <div style=\"font-size:18px; color:#8b949e; line-height:1.4;\">").concat(strings.login.autoSplitTip, "</div>\n          <div id=\"login-error\" class=\"hidden\" style=\"padding:14px; background:rgba(239,68,68,0.2); border:1px solid #ef4444; color:#ef4444; border-radius:8px; font-size:20px;\"></div>\n\n          <button id=\"login-submit\" class=\"focusable\"\n            style=\"width:100%; padding:18px; font-size:26px; font-weight:bold; background-color:#3b82f6; border:2px solid #3b82f6; border-radius:8px; color:#ffffff; cursor:pointer;\">\n            ").concat(strings.login.submit, "\n          </button>\n        </div>\n      </div>\n    ");
      this.errorMessageElement = this.element.querySelector("#login-error");
      this.submitButton = this.element.querySelector("#login-submit");
      var serverInput = this.element.querySelector("#login-server");
      var userInput = this.element.querySelector("#login-username");
      var passInput = this.element.querySelector("#login-password");
      if (serverInput) {
        serverInput.addEventListener("input", function () {
          var val = serverInput.value;
          if (val.includes("?")) {
            var parsed = parseCredentialsFromUrl(val);
            serverInput.value = parsed.serverUrl;
            if (parsed.username && userInput) userInput.value = parsed.username;
            if (parsed.password && passInput) passInput.value = parsed.password;
          }
        });
      }
    }
  }, {
    key: "showError",
    value: function showError(msg) {
      if (this.errorMessageElement) {
        this.errorMessageElement.textContent = msg;
        this.errorMessageElement.classList.remove("hidden");
      }
    }
  }, {
    key: "clearError",
    value: function clearError() {
      if (this.errorMessageElement) {
        this.errorMessageElement.textContent = "";
        this.errorMessageElement.classList.add("hidden");
      }
    }
  }, {
    key: "registerFocusZone",
    value: function registerFocusZone() {
      var _this11 = this;
      var serverInput = this.element.querySelector("#login-server");
      var userInput = this.element.querySelector("#login-username");
      var passInput = this.element.querySelector("#login-password");
      var submitBtn = this.element.querySelector("#login-submit");
      var nodes = [{
        id: "login-input-server",
        element: serverInput,
        row: 0,
        col: 0
      }, {
        id: "login-input-user",
        element: userInput,
        row: 1,
        col: 0
      }, {
        id: "login-input-pass",
        element: passInput,
        row: 2,
        col: 0
      }, {
        id: "login-btn-submit",
        element: submitBtn,
        row: 3,
        col: 0,
        onSelect: function onSelect() {
          return _this11.handleFormSubmit();
        }
      }];
      focusManager.registerZone({
        id: "login-zone",
        cols: 1,
        nodes: nodes
      });
      focusManager.setActiveZone("login-zone", "login-input-server");
    }
  }, {
    key: "handleFormSubmit",
    value: function handleFormSubmit() {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee10() {
        var serverInput, userInput, passInput, creds, _t2;
        return _regenerator().w(function (_context10) {
          while (1) switch (_context10.p = _context10.n) {
            case 0:
              serverInput = this.element.querySelector("#login-server");
              userInput = this.element.querySelector("#login-username");
              passInput = this.element.querySelector("#login-password");
              creds = parseCredentialsFromUrl(serverInput.value, userInput.value, passInput.value);
              if (!(!creds.serverUrl || !creds.username || !creds.password)) {
                _context10.n = 1;
                break;
              }
              this.showError(strings.login.errorInvalid);
              return _context10.a(2);
            case 1:
              this.clearError();
              if (this.submitButton) {
                this.submitButton.textContent = "Conectando...";
                this.submitButton.disabled = true;
              }
              _context10.p = 2;
              _context10.n = 3;
              return this.onLogin(creds);
            case 3:
              _context10.n = 5;
              break;
            case 4:
              _context10.p = 4;
              _t2 = _context10.v;
              this.showError(_t2.message || strings.login.errorConnection);
            case 5:
              _context10.p = 5;
              if (this.submitButton) {
                this.submitButton.textContent = strings.login.submit;
                this.submitButton.disabled = false;
              }
              return _context10.f(5);
            case 6:
              return _context10.a(2);
          }
        }, _callee10, this, [[2, 4, 5, 6]]);
      }));
    }
  }]);
}();
var HomeView = /*#__PURE__*/function () {
  "use strict";

  function HomeView(options) {
    _classCallCheck(this, HomeView);
    this.options = options;
    this.element = document.createElement("div");
    this.element.className = "home-view-pane";
    this.element.style.display = "flex";
    this.element.style.flexDirection = "column";
    this.element.style.gap = "32px";
    this.element.style.width = "100%";
    this.element.style.height = "100%";
    this.element.style.overflowY = "auto";
    this.element.style.boxSizing = "border-box";
    this.render();
  }
  return _createClass(HomeView, [{
    key: "getElement",
    value: function getElement() {
      return this.element;
    }
  }, {
    key: "refresh",
    value: function refresh() {
      this.render();
    }
  }, {
    key: "ensureElementInView",
    value: function ensureElementInView(el) {
      var container = this.element;
      if (!container || !el) return;
      var elTop = el.offsetTop;
      var elHeight = el.offsetHeight + 16;
      var containerScrollTop = container.scrollTop;
      var containerHeight = container.clientHeight;
      if (elTop < containerScrollTop) {
        container.scrollTop = Math.max(0, elTop - 20);
      } else if (elTop + elHeight > containerScrollTop + containerHeight) {
        container.scrollTop = elTop + elHeight - containerHeight + 20;
      }
    }
  }, {
    key: "render",
    value: function render() {
      var continueList = store.getContinueWatchingList();
      var recents = store.getRecentChannels();
      this.element.innerHTML = "\n      <!-- Continue Watching Rail (D12) -->\n      <section style=\"display:flex; flex-direction:column; gap:16px;\">\n        <h2 style=\"font-size:30px; font-weight:600; color:#e8eaed; margin:0;\">".concat(strings.home.continueWatching, "</h2>\n        <div class=\"rail\" style=\"display:flex; gap:20px; overflow-x:auto; padding:10px 0;\">\n          ").concat(continueList.length > 0 ? continueList.map(function (item) {
        var pct = Math.min(100, Math.max(0, item.positionSec / (item.durationSec || 1) * 100));
        return "\n                <div class=\"focusable card continue-card\" data-stream-id=\"".concat(item.streamId, "\"\n                  style=\"width:320px; min-width:320px; height:180px; background-color:#161b22; border:2px solid #2a313c; border-radius:12px; overflow:hidden; display:flex; flex-direction:column; cursor:pointer; flex-shrink:0;\">\n                  <div style=\"height:130px; background:#000; position:relative;\">\n                    ").concat(item.poster ? "<img src=\"".concat(escapeHtml(item.poster), "\" style=\"width:100%; height:100%; object-fit:cover;\" />") : "<div style=\"width:100%; height:100%; display:flex; align-items:center; justify-content:center; background:linear-gradient(135deg, #1f2937, #111827); color:#3b82f6;\">".concat(createIcon("play", 40), "</div>"), "\n                    <div style=\"position:absolute; bottom:0; left:0; width:100%; height:6px; background:rgba(255,255,255,0.2);\">\n                      <div style=\"height:100%; width:").concat(pct, "%; background:#3b82f6;\"></div>\n                    </div>\n                  </div>\n                  <div style=\"padding:10px 14px; font-size:20px; color:#e8eaed; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;\">\n                    ").concat(escapeHtml(item.title), "\n                  </div>\n                </div>\n              ");
      }).join("") : "<div style=\"font-size:20px; color:#8b949e;\">".concat(strings.home.noContinue, "</div>"), "\n        </div>\n      </section>\n\n      <!-- 3 Main Section Cards (D12) -->\n      <section style=\"display:flex; flex-direction:column; gap:16px;\">\n        <h2 style=\"font-size:30px; font-weight:600; color:#e8eaed; margin:0;\">").concat(strings.home.sections, "</h2>\n        <div style=\"display:flex; gap:24px;\">\n          <div class=\"focusable main-section-card\" data-section=\"live\"\n            style=\"flex:1; height:160px; background-color:#161b22; border:2px solid #2a313c; border-radius:16px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; cursor:pointer;\">\n            <span style=\"color:#3b82f6;\">").concat(createIcon("live", 48), "</span>\n            <span style=\"font-size:26px; font-weight:600; color:#e8eaed;\">").concat(strings.nav.live, "</span>\n          </div>\n          <div class=\"focusable main-section-card\" data-section=\"movies\"\n            style=\"flex:1; height:160px; background-color:#161b22; border:2px solid #2a313c; border-radius:16px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; cursor:pointer;\">\n            <span style=\"color:#3b82f6;\">").concat(createIcon("movies", 48), "</span>\n            <span style=\"font-size:26px; font-weight:600; color:#e8eaed;\">").concat(strings.nav.movies, "</span>\n          </div>\n          <div class=\"focusable main-section-card\" data-section=\"series\"\n            style=\"flex:1; height:160px; background-color:#161b22; border:2px solid #2a313c; border-radius:16px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; cursor:pointer;\">\n            <span style=\"color:#3b82f6;\">").concat(createIcon("series", 48), "</span>\n            <span style=\"font-size:26px; font-weight:600; color:#e8eaed;\">").concat(strings.nav.series, "</span>\n          </div>\n        </div>\n      </section>\n\n      <!-- Recent Channels Rail -->\n      ").concat(recents.length > 0 ? "\n        <section style=\"display:flex; flex-direction:column; gap:16px;\">\n          <h2 style=\"font-size:30px; font-weight:600; color:#e8eaed; margin:0;\">".concat(strings.home.recentChannels, "</h2>\n          <div class=\"rail\" style=\"display:flex; gap:20px; overflow-x:auto; padding:10px 0;\">\n            ").concat(recents.map(function (ch) {
        return "\n              <div class=\"focusable card recent-card\" data-channel-id=\"".concat(ch.stream_id, "\"\n                style=\"width:240px; min-width:240px; height:120px; background-color:#161b22; border:2px solid #2a313c; border-radius:12px; display:flex; align-items:center; padding:16px; gap:16px; cursor:pointer; flex-shrink:0;\">\n                <div style=\"width:60px; height:60px; border-radius:8px; background:#000; display:flex; align-items:center; justify-content:center; flex-shrink:0;\">\n                  ").concat(ch.stream_icon ? "<img src=\"".concat(escapeHtml(ch.stream_icon), "\" style=\"width:100%; height:100%; object-fit:contain;\" />") : createIcon("live", 32), "\n                </div>\n                <span style=\"font-size:20px; font-weight:500; color:#e8eaed; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;\">").concat(escapeHtml(ch.name), "</span>\n              </div>\n            ");
      }).join(""), "\n          </div>\n        </section>\n      ") : "", "\n    ");
    }
  }, {
    key: "registerFocusZone",
    value: function registerFocusZone() {
      var _this12 = this;
      var nodes = [];
      var continueList = store.getContinueWatchingList();
      var recents = store.getRecentChannels();
      var currentRow = 0;
      var continueCards = Array.from(this.element.querySelectorAll(".continue-card"));
      continueCards.forEach(function (card, colIdx) {
        var streamId = card.getAttribute("data-stream-id");
        var item = continueList.find(function (c) {
          return String(c.streamId) === String(streamId);
        });
        nodes.push({
          id: "home-cw-".concat(streamId),
          element: card,
          row: currentRow,
          col: colIdx,
          onFocus: function onFocus() {
            return _this12.ensureElementInView(card);
          },
          onSelect: function onSelect() {
            if (item) _this12.options.onSelectContinueItem(item);
          }
        });
      });
      if (continueCards.length > 0) currentRow++;
      var sectionCards = Array.from(this.element.querySelectorAll(".main-section-card"));
      sectionCards.forEach(function (card, colIdx) {
        var section = card.getAttribute("data-section");
        nodes.push({
          id: "home-sec-".concat(section),
          element: card,
          row: currentRow,
          col: colIdx,
          onFocus: function onFocus() {
            return _this12.ensureElementInView(card);
          },
          onSelect: function onSelect() {
            return _this12.options.onSelectSection(section);
          }
        });
      });
      currentRow++;
      var recentCards = Array.from(this.element.querySelectorAll(".recent-card"));
      recentCards.forEach(function (card, colIdx) {
        var chId = card.getAttribute("data-channel-id");
        var ch = recents.find(function (r) {
          return String(r.stream_id) === String(chId);
        });
        nodes.push({
          id: "home-rec-".concat(chId),
          element: card,
          row: currentRow,
          col: colIdx,
          onFocus: function onFocus() {
            return _this12.ensureElementInView(card);
          },
          onSelect: function onSelect() {
            if (ch) _this12.options.onSelectRecentChannel(ch);
          }
        });
      });
      focusManager.registerZone({
        id: "home-zone",
        cols: 5,
        nodes: nodes,
        onLeaveBoundary: function onLeaveBoundary(dir) {
          if (dir === "LEFT") {
            _this12.options.onNavigateSidebar();
          }
        }
      });
      focusManager.setActiveZone("home-zone");
    }
  }]);
}();
function decodeBase64Utf8(str) {
  if (!str) return "";
  try {
    var raw = atob(str);
    var bytes = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) {
      bytes[i] = raw.charCodeAt(i);
    }
    if (typeof TextDecoder !== "undefined") {
      return new TextDecoder("utf-8").decode(bytes);
    }
    return decodeURIComponent(Array.prototype.map.call(bytes, function (byte) {
      return "%" + ("00" + byte.toString(16)).slice(-2);
    }).join(""));
  } catch (e) {
    return str;
  }
}
function parseEPGDate(val) {
  if (!val) return /* @__PURE__ */new Date();
  if (typeof val === "number") {
    return new Date(val > 1e11 ? val : val * 1e3);
  }
  var str = String(val).trim();
  if (!isNaN(Number(str))) {
    var num = Number(str);
    return new Date(num > 1e11 ? num : num * 1e3);
  }
  if (/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}$/.test(str)) {
    var isoStr = str.replace(" ", "T");
    return new Date(isoStr);
  }
  var d = new Date(str);
  return isNaN(d.getTime()) ? /* @__PURE__ */new Date() : d;
}
function decodeEPGItem(raw) {
  var decodedTitle = decodeBase64Utf8(raw.title);
  var decodedDesc = decodeBase64Utf8(raw.description);
  var startDate;
  var endDate;
  if (raw.start_timestamp) {
    startDate = parseEPGDate(raw.start_timestamp);
  } else {
    startDate = parseEPGDate(raw.start);
  }
  if (raw.stop_timestamp) {
    endDate = parseEPGDate(raw.stop_timestamp);
  } else {
    endDate = parseEPGDate(raw.end);
  }
  return {
    id: raw.id || raw.epg_id || String(Math.random()),
    title: decodedTitle,
    description: decodedDesc,
    start: startDate,
    end: endDate,
    startTimestamp: startDate.getTime(),
    endTimestamp: endDate.getTime()
  };
}
function getNowAndNextEPG(epgList) {
  if (!epgList || epgList.length === 0) {
    return {
      now: null,
      next: null
    };
  }
  var decoded = epgList.map(decodeEPGItem).sort(function (a, b) {
    return a.startTimestamp - b.startTimestamp;
  });
  var nowMs = Date.now();
  var nowProgram = null;
  var nextProgram = null;
  for (var i = 0; i < decoded.length; i++) {
    var item = decoded[i];
    if (item.startTimestamp <= nowMs && item.endTimestamp > nowMs) {
      nowProgram = item;
      nextProgram = decoded[i + 1] || null;
      break;
    } else if (item.startTimestamp > nowMs) {
      if (!nowProgram) {
        nowProgram = item;
        nextProgram = decoded[i + 1] || null;
      }
      break;
    }
  }
  if (!nowProgram && decoded.length > 0) {
    nowProgram = decoded[0];
    nextProgram = decoded[1] || null;
  }
  return {
    now: nowProgram,
    next: nextProgram
  };
}
var VirtualList = /*#__PURE__*/function () {
  "use strict";

  function VirtualList(options) {
    _classCallCheck(this, VirtualList);
    this.items = [];
    this.currentStartIndex = -1;
    this.currentEndIndex = -1;
    this.container = options.container;
    this.itemHeight = options.itemHeight;
    this.visibleCount = options.visibleCount;
    this.bufferCount = options.bufferCount || 3;
    this.renderItem = options.renderItem;
    this.container.innerHTML = "";
    this.spacerTop = document.createElement("div");
    this.spacerTop.className = "virtual-spacer-top";
    this.listContent = document.createElement("div");
    this.listContent.className = "virtual-list-content";
    this.spacerBottom = document.createElement("div");
    this.spacerBottom.className = "virtual-spacer-bottom";
    this.container.appendChild(this.spacerTop);
    this.container.appendChild(this.listContent);
    this.container.appendChild(this.spacerBottom);
  }
  return _createClass(VirtualList, [{
    key: "setItems",
    value: function setItems(items, focusedIndex) {
      this.items = items;
      var idx = focusedIndex || 0;
      this.updateWindow(idx);
    }
  }, {
    key: "updateWindow",
    value: function updateWindow(focusedIndex) {
      if (this.items.length === 0) {
        this.listContent.innerHTML = "";
        this.spacerTop.style.height = "0px";
        this.spacerBottom.style.height = "0px";
        this.currentStartIndex = -1;
        this.currentEndIndex = -1;
        return;
      }
      var halfVisible = Math.floor(this.visibleCount / 2);
      var startIndex = Math.max(0, focusedIndex - halfVisible - this.bufferCount);
      var endIndex = Math.min(this.items.length - 1, focusedIndex + halfVisible + this.bufferCount);
      if (startIndex === this.currentStartIndex && endIndex === this.currentEndIndex) {
        return;
      }
      this.currentStartIndex = startIndex;
      this.currentEndIndex = endIndex;
      var topHeight = startIndex * this.itemHeight;
      var bottomHeight = (this.items.length - 1 - endIndex) * this.itemHeight;
      this.spacerTop.style.height = "".concat(topHeight, "px");
      this.spacerBottom.style.height = "".concat(bottomHeight, "px");
      this.listContent.innerHTML = "";
      var fragment = document.createDocumentFragment();
      for (var i = startIndex; i <= endIndex; i++) {
        var itemEl = this.renderItem(this.items[i], i);
        fragment.appendChild(itemEl);
      }
      this.listContent.appendChild(fragment);
    }
  }, {
    key: "getVisibleRange",
    value: function getVisibleRange() {
      return {
        start: this.currentStartIndex,
        end: this.currentEndIndex
      };
    }
  }]);
}();
var ListComponent = /*#__PURE__*/function () {
  "use strict";

  function ListComponent(options) {
    var _this13 = this;
    _classCallCheck(this, ListComponent);
    this.items = [];
    this.focusedIndex = 0;
    this.container = options.container;
    this.itemHeight = options.itemHeight || 64;
    this.visibleCount = options.visibleCount || 8;
    this.onSelect = options.onSelect;
    this.onFocus = options.onFocus;
    this.container.classList.add("component-list-container");
    this.container.style.overflowY = "auto";
    this.container.style.position = "relative";
    this.virtualList = new VirtualList({
      container: this.container,
      itemHeight: this.itemHeight,
      visibleCount: this.visibleCount,
      renderItem: function renderItem(item, index) {
        return _this13.renderRow(item, index);
      }
    });
  }
  return _createClass(ListComponent, [{
    key: "setItems",
    value: function setItems(items) {
      var initialFocusedIndex = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      this.items = items;
      this.focusedIndex = Math.max(0, Math.min(items.length - 1, initialFocusedIndex));
      this.virtualList.setItems(items, this.focusedIndex);
      this.scrollToIndex(this.focusedIndex);
    }
  }, {
    key: "setFocusedIndex",
    value: function setFocusedIndex(index) {
      if (index < 0 || index >= this.items.length) return;
      this.focusedIndex = index;
      this.virtualList.updateWindow(index);
      this.updateRowFocusState();
      this.scrollToIndex(index);
      if (this.onFocus && this.items[index]) {
        this.onFocus(this.items[index], index);
      }
    }
  }, {
    key: "getFocusedItem",
    value: function getFocusedItem() {
      return this.items[this.focusedIndex] || null;
    }
  }, {
    key: "getElementForIndex",
    value: function getElementForIndex(index) {
      var rowElements = Array.from(this.container.querySelectorAll(".list-item-row"));
      var found = rowElements.find(function (el) {
        return Number(el.getAttribute("data-index")) === index;
      });
      if (found) return found;
      return rowElements[0] || this.container;
    }
  }, {
    key: "scrollToIndex",
    value: function scrollToIndex(index) {
      var targetScroll = Math.max(0, index * this.itemHeight - Math.floor(this.visibleCount / 2) * this.itemHeight);
      this.container.scrollTop = targetScroll;
    }
  }, {
    key: "updateRowFocusState",
    value: function updateRowFocusState() {
      var _this14 = this;
      var rowElements = Array.from(this.container.querySelectorAll(".list-item-row"));
      rowElements.forEach(function (el) {
        var idx = Number(el.getAttribute("data-index"));
        if (idx === _this14.focusedIndex) {
          el.classList.add("focused", "focus-row");
        } else {
          el.classList.remove("focused", "focus-row");
        }
      });
    }
  }, {
    key: "renderRow",
    value: function renderRow(item, index) {
      var row = document.createElement("div");
      row.className = "list-item-row focusable ".concat(index === this.focusedIndex ? "focused focus-row" : "", " ").concat(item.active ? "active" : "");
      row.style.height = "".concat(this.itemHeight, "px");
      row.style.minHeight = "".concat(this.itemHeight, "px");
      row.style.flexShrink = "0";
      row.style.boxSizing = "border-box";
      row.setAttribute("data-index", String(index));
      row.setAttribute("data-id", item.id);
      row.innerHTML = "\n      <div class=\"list-item-left\">\n        ".concat(item.icon ? "<span class=\"list-item-icon\">".concat(item.icon, "</span>") : "", "\n        <span class=\"list-item-title\">").concat(escapeHtml(item.title), "</span>\n      </div>\n      ").concat(item.badge ? "<span class=\"list-item-badge\">".concat(escapeHtml(item.badge), "</span>") : "", "\n    ");
      return row;
    }
  }]);
}();
var LiveView = /*#__PURE__*/function () {
  "use strict";

  function LiveView(options) {
    _classCallCheck(this, LiveView);
    this.categories = [];
    this.channels = [];
    this.selectedCategory = null;
    this.focusedChannel = null;
    this.currentEpg = {
      now: null,
      next: null
    };
    this.epgDebounceTimer = null;
    this.categoryListComponent = null;
    this.channelListComponent = null;
    this.client = options.client;
    this.onPlayChannel = options.onPlayChannel;
    this.onNavigateSidebar = options.onNavigateSidebar;
    this.element = document.createElement("div");
    this.element.className = "live-view-pane";
    this.element.style.display = "flex";
    this.element.style.flexDirection = "row";
    this.element.style.gap = "24px";
    this.element.style.width = "100%";
    this.element.style.height = "100%";
    this.element.style.overflow = "hidden";
    this.catContainer = document.createElement("div");
    this.catContainer.style.flex = "0 0 340px";
    this.catContainer.style.height = "100%";
    this.catContainer.style.backgroundColor = "#161b22";
    this.catContainer.style.border = "1px solid #2a313c";
    this.catContainer.style.borderRadius = "16px";
    this.catContainer.style.padding = "20px";
    this.catContainer.style.display = "flex";
    this.catContainer.style.flexDirection = "column";
    this.catContainer.style.boxSizing = "border-box";
    this.chContainer = document.createElement("div");
    this.chContainer.style.flex = "0 0 460px";
    this.chContainer.style.height = "100%";
    this.chContainer.style.backgroundColor = "#161b22";
    this.chContainer.style.border = "1px solid #2a313c";
    this.chContainer.style.borderRadius = "16px";
    this.chContainer.style.padding = "20px";
    this.chContainer.style.display = "flex";
    this.chContainer.style.flexDirection = "column";
    this.chContainer.style.boxSizing = "border-box";
    this.epgContainer = document.createElement("div");
    this.epgContainer.style.flex = "1 1 auto";
    this.epgContainer.style.height = "100%";
    this.epgContainer.style.backgroundColor = "#161b22";
    this.epgContainer.style.border = "1px solid #2a313c";
    this.epgContainer.style.borderRadius = "16px";
    this.epgContainer.style.padding = "24px";
    this.epgContainer.style.display = "flex";
    this.epgContainer.style.flexDirection = "column";
    this.epgContainer.style.boxSizing = "border-box";
    this.element.appendChild(this.catContainer);
    this.element.appendChild(this.chContainer);
    this.element.appendChild(this.epgContainer);
  }
  return _createClass(LiveView, [{
    key: "getElement",
    value: function getElement() {
      return this.element;
    }
  }, {
    key: "init",
    value: function init() {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee11() {
        var rawCategories, favCategory, _t3;
        return _regenerator().w(function (_context11) {
          while (1) switch (_context11.p = _context11.n) {
            case 0:
              this.catContainer.innerHTML = "<div style=\"font-size:20px; color:#8b949e;\">Loading...</div>";
              _context11.p = 1;
              _context11.n = 2;
              return this.client.getLiveCategories();
            case 2:
              rawCategories = _context11.v;
              favCategory = {
                category_id: "favs",
                category_name: strings.live.favoritesCategory
              };
              this.categories = [favCategory].concat(_toConsumableArray(rawCategories));
              this.selectedCategory = favCategory;
              this.renderCategoryCol();
              _context11.n = 3;
              return this.loadChannelsForCategory(this.selectedCategory);
            case 3:
              this.renderChannelCol();
              this.updateEPGPanel();
              _context11.n = 5;
              break;
            case 4:
              _context11.p = 4;
              _t3 = _context11.v;
              this.catContainer.innerHTML = "<div style=\"font-size:20px; color:#ef4444;\">".concat(strings.errors.network, "</div>");
            case 5:
              return _context11.a(2);
          }
        }, _callee11, this, [[1, 4]]);
      }));
    }
  }, {
    key: "loadChannelsForCategory",
    value: function loadChannelsForCategory(category) {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee12() {
        var favIds, allStreams;
        return _regenerator().w(function (_context12) {
          while (1) switch (_context12.n) {
            case 0:
              if (!(category.category_id === "favs")) {
                _context12.n = 2;
                break;
              }
              favIds = new Set(store.getFavoriteChannelIds().map(String));
              _context12.n = 1;
              return this.client.getLiveStreams();
            case 1:
              allStreams = _context12.v;
              this.channels = allStreams.filter(function (s) {
                return favIds.has(String(s.stream_id));
              });
              _context12.n = 4;
              break;
            case 2:
              _context12.n = 3;
              return this.client.getLiveStreams(category.category_id);
            case 3:
              this.channels = _context12.v;
            case 4:
              if (this.channels.length > 0) {
                this.focusedChannel = this.channels[0];
                this.fetchEPGForChannel(this.focusedChannel);
              } else {
                this.focusedChannel = null;
                this.currentEpg = {
                  now: null,
                  next: null
                };
              }
            case 5:
              return _context12.a(2);
          }
        }, _callee12, this);
      }));
    }
  }, {
    key: "fetchEPGForChannel",
    value: function fetchEPGForChannel(channel) {
      var _this15 = this;
      if (this.epgDebounceTimer) clearTimeout(this.epgDebounceTimer);
      this.epgDebounceTimer = setTimeout(function () {
        return __async(_this15, null, /*#__PURE__*/_regenerator().m(function _callee13() {
          var epgData, _t4;
          return _regenerator().w(function (_context13) {
            while (1) switch (_context13.p = _context13.n) {
              case 0:
                _context13.p = 0;
                _context13.n = 1;
                return this.client.getShortEPG(channel.stream_id, 4);
              case 1:
                epgData = _context13.v;
                this.currentEpg = getNowAndNextEPG(epgData.epg_listings || []);
                this.updateEPGPanel();
                _context13.n = 3;
                break;
              case 2:
                _context13.p = 2;
                _t4 = _context13.v;
                this.currentEpg = {
                  now: null,
                  next: null
                };
                this.updateEPGPanel();
              case 3:
                return _context13.a(2);
            }
          }, _callee13, this, [[0, 2]]);
        }));
      }, 250);
    }
  }, {
    key: "toggleFavoriteFocusedChannel",
    value: function toggleFavoriteFocusedChannel() {
      var _this16 = this;
      var _a;
      if (!this.focusedChannel) return;
      store.toggleFavoriteChannel(this.focusedChannel.stream_id);
      this.updateEPGPanel();
      if (((_a = this.selectedCategory) == null ? void 0 : _a.category_id) === "favs") {
        this.loadChannelsForCategory(this.selectedCategory).then(function () {
          _this16.renderChannelCol();
        });
      }
    }
  }, {
    key: "renderCategoryCol",
    value: function renderCategoryCol() {
      var _this17 = this;
      this.catContainer.innerHTML = "\n      <div style=\"font-size:26px; font-weight:600; color:#3b82f6; margin-bottom:16px; padding-bottom:10px; border-bottom:1px solid #2a313c;\">\n        ".concat(strings.live.allCategories, "\n      </div>\n      <div id=\"live-cat-list-wrapper\" style=\"flex:1 1 auto; min-height:0; overflow:hidden;\"></div>\n    ");
      var wrapper = this.catContainer.querySelector("#live-cat-list-wrapper");
      var listItems = this.categories.map(function (c) {
        var _a;
        return {
          id: c.category_id,
          title: c.category_name,
          active: ((_a = _this17.selectedCategory) == null ? void 0 : _a.category_id) === c.category_id
        };
      });
      this.categoryListComponent = new ListComponent({
        container: wrapper,
        itemHeight: 64,
        visibleCount: 10,
        onFocus: function onFocus(item, idx) {
          return __async(_this17, null, /*#__PURE__*/_regenerator().m(function _callee14() {
            var _a, cat;
            return _regenerator().w(function (_context14) {
              while (1) switch (_context14.n) {
                case 0:
                  cat = this.categories[idx];
                  if (!(cat && ((_a = this.selectedCategory) == null ? void 0 : _a.category_id) !== cat.category_id)) {
                    _context14.n = 2;
                    break;
                  }
                  this.selectedCategory = cat;
                  _context14.n = 1;
                  return this.loadChannelsForCategory(cat);
                case 1:
                  this.renderChannelCol();
                  this.registerChannelFocusZone();
                case 2:
                  return _context14.a(2);
              }
            }, _callee14, this);
          }));
        }
      });
      this.categoryListComponent.setItems(listItems, 0);
    }
  }, {
    key: "renderChannelCol",
    value: function renderChannelCol() {
      var _this18 = this;
      var _a;
      this.chContainer.innerHTML = "\n      <div style=\"font-size:26px; font-weight:600; color:#3b82f6; margin-bottom:16px; padding-bottom:10px; border-bottom:1px solid #2a313c;\">\n        ".concat(escapeHtml(((_a = this.selectedCategory) == null ? void 0 : _a.category_name) || "Canais"), "\n      </div>\n      <div id=\"live-ch-list-wrapper\" style=\"flex:1 1 auto; min-height:0; overflow:hidden;\"></div>\n    ");
      var wrapper = this.chContainer.querySelector("#live-ch-list-wrapper");
      if (this.channels.length === 0) {
        wrapper.innerHTML = "<div style=\"font-size:20px; color:#8b949e; padding:20px 0;\">No channels in this category.</div>";
        return;
      }
      var listItems = this.channels.map(function (ch) {
        return {
          id: String(ch.stream_id),
          title: ch.name,
          badge: store.isFavoriteChannel(ch.stream_id) ? "★" : ""
        };
      });
      this.channelListComponent = new ListComponent({
        container: wrapper,
        itemHeight: 64,
        visibleCount: 10,
        onFocus: function onFocus(item, idx) {
          var ch = _this18.channels[idx];
          if (ch) {
            _this18.focusedChannel = ch;
            _this18.fetchEPGForChannel(ch);
          }
        },
        onSelect: function onSelect(item, idx) {
          var ch = _this18.channels[idx];
          if (ch) {
            store.addRecentChannel(ch);
            _this18.onPlayChannel(ch, _this18.channels, idx);
          }
        }
      });
      this.channelListComponent.setItems(listItems, 0);
    }
  }, {
    key: "updateEPGPanel",
    value: function updateEPGPanel() {
      if (!this.focusedChannel) {
        this.epgContainer.innerHTML = "\n        <div style=\"display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; color:#8b949e; gap:16px;\">\n          ".concat(createIcon("live", 64), "\n          <span style=\"font-size:24px;\">Select a channel to see its schedule</span>\n        </div>\n      ");
        return;
      }
      var isFav = store.isFavoriteChannel(this.focusedChannel.stream_id);
      var nowProg = this.currentEpg.now;
      var nowProgressPct = 0;
      if (nowProg && nowProg.startTimestamp && nowProg.endTimestamp) {
        var total = nowProg.endTimestamp - nowProg.startTimestamp;
        var elapsed = Date.now() - nowProg.startTimestamp;
        if (total > 0) {
          nowProgressPct = Math.min(100, Math.max(0, elapsed / total * 100));
        }
      }
      this.epgContainer.innerHTML = "\n      <div style=\"display:flex; align-items:center; gap:24px; padding-bottom:20px; border-bottom:1px solid #2a313c;\">\n        <div style=\"width:120px; height:120px; border-radius:12px; background-color:#1c2230; display:flex; align-items:center; justify-content:center; overflow:hidden; flex-shrink:0;\">\n          ".concat(this.focusedChannel.stream_icon ? "<img src=\"".concat(escapeHtml(this.focusedChannel.stream_icon), "\" style=\"width:100%; height:100%; object-fit:contain; padding:8px;\" />") : createIcon("live", 48), "\n        </div>\n        <div style=\"display:flex; flex-direction:column; gap:8px;\">\n          <h2 style=\"font-size:36px; font-weight:600; margin:0; color:#e8eaed;\">").concat(escapeHtml(this.focusedChannel.name), "</h2>\n          ").concat(isFav ? "<span style=\"color:#f59e0b; font-size:20px; display:flex; align-items:center; gap:6px;\">".concat(createIcon("starFilled", 20), " Favorite</span>") : "", "\n        </div>\n      </div>\n\n      <div style=\"display:flex; flex-direction:column; gap:20px; margin-top:24px; flex:1 1 auto; overflow-y:auto;\">\n        <!-- AGORA slot -->\n        <div style=\"background-color:#0d1117; border:1px solid #2a313c; border-radius:12px; padding:20px; display:flex; flex-direction:column; gap:10px;\">\n          <span style=\"background-color:#3b82f6; color:#ffffff; padding:4px 12px; border-radius:4px; font-size:16px; font-weight:bold; width:fit-content;\">\n            ").concat(strings.live.now, "\n          </span>\n          ").concat(nowProg ? "\n            <div style=\"font-size:26px; font-weight:bold; color:#e8eaed;\">".concat(escapeHtml(nowProg.title), "</div>\n            <div style=\"font-size:20px; color:#8b949e; line-height:1.4;\">").concat(escapeHtml(nowProg.description), "</div>\n            <div style=\"width:100%; height:6px; background-color:#2a313c; border-radius:3px; margin-top:8px; overflow:hidden;\">\n              <div style=\"height:100%; width:").concat(nowProgressPct, "%; background-color:#3b82f6;\"></div>\n            </div>\n          ") : "<div style=\"font-size:20px; color:#8b949e;\">".concat(strings.live.noEPG, "</div>"), "\n        </div>\n\n        <!-- DEPOIS slot -->\n        <div style=\"background-color:#0d1117; border:1px solid #2a313c; border-radius:12px; padding:20px; display:flex; flex-direction:column; gap:10px;\">\n          <span style=\"background-color:#2a313c; color:#8b949e; padding:4px 12px; border-radius:4px; font-size:16px; font-weight:bold; width:fit-content;\">\n            ").concat(strings.live.next, "\n          </span>\n          ").concat(this.currentEpg.next ? "\n            <div style=\"font-size:26px; font-weight:bold; color:#e8eaed;\">".concat(escapeHtml(this.currentEpg.next.title), "</div>\n            <div style=\"font-size:20px; color:#8b949e; line-height:1.4;\">").concat(escapeHtml(this.currentEpg.next.description), "</div>\n          ") : "<div style=\"font-size:20px; color:#8b949e;\">".concat(strings.live.noEPG, "</div>"), "\n        </div>\n      </div>\n    ");
    }
  }, {
    key: "registerFocusZone",
    value: function registerFocusZone() {
      this.registerCategoryFocusZone();
      this.registerChannelFocusZone();
      focusManager.setActiveZone("live-cat-zone");
    }
  }, {
    key: "registerCategoryFocusZone",
    value: function registerCategoryFocusZone() {
      var self = this;
      var nodes = this.categories.map(function (c, idx) {
        return {
          id: "cat-row-".concat(idx),
          get element() {
            var _a;
            return ((_a = self.categoryListComponent) == null ? void 0 : _a.getElementForIndex(idx)) || self.catContainer;
          },
          row: idx,
          col: 0,
          onFocus: function onFocus() {
            if (self.categoryListComponent) {
              self.categoryListComponent.setFocusedIndex(idx);
            }
          }
        };
      });
      focusManager.registerZone({
        id: "live-cat-zone",
        cols: 1,
        nodes: nodes,
        onLeaveBoundary: function onLeaveBoundary(dir) {
          if (dir === "RIGHT" && self.channels.length > 0) {
            focusManager.setActiveZone("live-ch-zone");
          } else if (dir === "LEFT") {
            self.onNavigateSidebar();
          }
        }
      });
    }
  }, {
    key: "registerChannelFocusZone",
    value: function registerChannelFocusZone() {
      var self = this;
      var nodes = this.channels.map(function (ch, idx) {
        return {
          id: "ch-row-".concat(idx),
          get element() {
            var _a;
            return ((_a = self.channelListComponent) == null ? void 0 : _a.getElementForIndex(idx)) || self.chContainer;
          },
          row: idx,
          col: 0,
          onFocus: function onFocus() {
            if (self.channelListComponent) {
              self.channelListComponent.setFocusedIndex(idx);
            }
          },
          onSelect: function onSelect() {
            var c = self.channels[idx];
            if (c) {
              store.addRecentChannel(c);
              self.onPlayChannel(c, self.channels, idx);
            }
          }
        };
      });
      focusManager.registerZone({
        id: "live-ch-zone",
        cols: 1,
        nodes: nodes,
        onLeaveBoundary: function onLeaveBoundary(dir) {
          if (dir === "LEFT") {
            focusManager.setActiveZone("live-cat-zone");
          }
        }
      });
    }
  }]);
}();
var ImageQueue = /*#__PURE__*/function () {
  "use strict";

  function ImageQueue() {
    _classCallCheck(this, ImageQueue);
    this.queue = [];
    this.activeCount = 0;
    this.maxConcurrent = 4;
    this.failedUrls = /* @__PURE__ */new Set();
    this.focusRowIndex = 0;
  }
  return _createClass(ImageQueue, [{
    key: "isBlacklisted",
    value: function isBlacklisted(src) {
      return this.failedUrls.has(src);
    }
  }, {
    key: "setFocusRowIndex",
    value: function setFocusRowIndex(rowIndex) {
      this.focusRowIndex = rowIndex;
      this.reorderQueue();
    }
  }, {
    key: "enqueue",
    value: function enqueue(element, src, index, onSuccess, onError) {
      if (!src || this.failedUrls.has(src)) {
        element.style.display = "none";
        if (onError) onError();
        return;
      }
      if (element.src === src) return;
      this.queue = this.queue.filter(function (req) {
        return req.element !== element;
      });
      this.queue.push({
        element: element,
        src: src,
        index: index,
        onSuccess: onSuccess,
        onError: onError
      });
      this.reorderQueue();
      this.processQueue();
    }
  }, {
    key: "reorderQueue",
    value: function reorderQueue() {
      var _this19 = this;
      this.queue.sort(function (a, b) {
        var distA = Math.abs(a.index - _this19.focusRowIndex);
        var distB = Math.abs(b.index - _this19.focusRowIndex);
        return distA - distB;
      });
    }
  }, {
    key: "processQueue",
    value: function processQueue() {
      while (this.activeCount < this.maxConcurrent && this.queue.length > 0) {
        var request = this.queue.shift();
        if (!request) break;
        this.activeCount++;
        this.loadImage(request);
      }
    }
  }, {
    key: "loadImage",
    value: function loadImage(request) {
      var _this20 = this;
      var element = request.element,
        src = request.src,
        onError = request.onError,
        onSuccess = request.onSuccess;
      if (this.failedUrls.has(src)) {
        this.activeCount--;
        element.style.display = "none";
        if (onError) onError();
        this.processQueue();
        return;
      }
      var tempImg = new Image();
      tempImg.onload = function () {
        _this20.activeCount--;
        element.src = src;
        element.style.display = "block";
        if (onSuccess) onSuccess();
        _this20.processQueue();
      };
      tempImg.onerror = function () {
        _this20.activeCount--;
        _this20.failedUrls.add(src);
        element.style.display = "none";
        if (onError) onError();
        _this20.processQueue();
      };
      tempImg.src = src;
    }
  }, {
    key: "clearQueue",
    value: function clearQueue() {
      this.queue = [];
    }
  }, {
    key: "resetBlacklist",
    value: function resetBlacklist() {
      this.failedUrls.clear();
    }
  }], [{
    key: "getInstance",
    value: function getInstance() {
      if (!ImageQueue.instance) {
        ImageQueue.instance = new ImageQueue();
      }
      return ImageQueue.instance;
    }
  }]);
}();
var imageQueue = ImageQueue.getInstance();
function createPosterCard(data, index, isFocused) {
  var card = document.createElement("div");
  card.className = "focusable poster-card ";
  card.setAttribute("data-id", String(data.id));
  card.setAttribute("data-index", String(index));
  card.style.width = "204px";
  card.style.height = "306px";
  card.style.minWidth = "204px";
  card.style.minHeight = "306px";
  card.style.flexShrink = "0";
  card.style.position = "relative";
  var initial = data.title ? data.title.trim()[0].toUpperCase() : "?";
  var rVal = data.rating ? Number(data.rating) : 0;
  card.innerHTML = "\n    <div class=\"poster-media\" style=\"width:100%; height:100%; position:relative; overflow:hidden; border-radius:12px; background-color:#1c2230;\">\n      <img data-src=\"".concat(escapeHtml(data.posterUrl || ""), "\" class=\"poster-img lazy-img\" style=\"width:100%; height:100%; object-fit:cover; display:").concat(data.posterUrl ? "block" : "none", ";\" />\n      <div class=\"poster-placeholder\" style=\"width:100%; height:100%; display:").concat(data.posterUrl ? "none" : "flex", "; align-items:center; justify-content:center; background:linear-gradient(135deg, #1f2937, #111827); font-size:48px; font-weight:bold; color:#3b82f6;\">").concat(initial, "</div>\n      <div class=\"poster-card-rating\" style=\"position:absolute; top:8px; right:8px; background:rgba(0,0,0,0.75); color:#f59e0b; padding:2px 8px; border-radius:4px; font-size:14px; font-weight:bold; display:").concat(rVal > 0 ? "block" : "none", ";\">").concat(rVal > 0 ? "\u2605 ".concat(rVal.toFixed(1)) : "", "</div>\n      <div class=\"poster-title-overlay\" style=\"position:absolute; bottom:0; left:0; width:100%; padding:10px; background:rgba(0,0,0,0.9); font-size:18px; color:#e8eaed; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;\">\n        ").concat(escapeHtml(data.title), "\n      </div>\n    </div>\n  ");
  return card;
}
var VodView = /*#__PURE__*/function () {
  "use strict";

  function VodView(options) {
    _classCallCheck(this, VodView);
    this.categories = [];
    this.movies = [];
    this.selectedCategory = null;
    this.selectedMovie = null;
    this.categoryListComponent = null;
    this.client = options.client;
    this.onPlayMovie = options.onPlayMovie;
    this.onNavigateSidebar = options.onNavigateSidebar;
    this.element = document.createElement("div");
    this.element.className = "vod-view-pane";
    this.element.style.display = "flex";
    this.element.style.flexDirection = "row";
    this.element.style.gap = "24px";
    this.element.style.width = "100%";
    this.element.style.height = "100%";
    this.element.style.overflow = "hidden";
    this.element.style.position = "relative";
    this.catContainer = document.createElement("div");
    this.catContainer.style.flex = "0 0 340px";
    this.catContainer.style.height = "100%";
    this.catContainer.style.backgroundColor = "#161b22";
    this.catContainer.style.border = "1px solid #2a313c";
    this.catContainer.style.borderRadius = "16px";
    this.catContainer.style.padding = "20px";
    this.catContainer.style.display = "flex";
    this.catContainer.style.flexDirection = "column";
    this.catContainer.style.boxSizing = "border-box";
    this.gridContainer = document.createElement("div");
    this.gridContainer.style.flex = "1 1 auto";
    this.gridContainer.style.height = "100%";
    this.gridContainer.style.backgroundColor = "#161b22";
    this.gridContainer.style.border = "1px solid #2a313c";
    this.gridContainer.style.borderRadius = "16px";
    this.gridContainer.style.padding = "24px";
    this.gridContainer.style.display = "flex";
    this.gridContainer.style.flexDirection = "column";
    this.gridContainer.style.boxSizing = "border-box";
    this.gridContainer.style.overflow = "hidden";
    this.element.appendChild(this.catContainer);
    this.element.appendChild(this.gridContainer);
  }
  return _createClass(VodView, [{
    key: "getElement",
    value: function getElement() {
      return this.element;
    }
  }, {
    key: "init",
    value: function init() {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee15() {
        var _t5;
        return _regenerator().w(function (_context15) {
          while (1) switch (_context15.p = _context15.n) {
            case 0:
              this.catContainer.innerHTML = "<div style=\"font-size:20px; color:#8b949e;\">Loading...</div>";
              _context15.p = 1;
              _context15.n = 2;
              return this.client.getVodCategories();
            case 2:
              this.categories = _context15.v;
              if (!(this.categories.length > 0)) {
                _context15.n = 4;
                break;
              }
              this.selectedCategory = this.categories[0];
              this.renderCategoryCol();
              _context15.n = 3;
              return this.loadMoviesAndRender(this.selectedCategory);
            case 3:
              _context15.n = 5;
              break;
            case 4:
              this.catContainer.innerHTML = "<div style=\"font-size:20px; color:#8b949e; padding:20px;\">No movie categories.</div>";
            case 5:
              _context15.n = 7;
              break;
            case 6:
              _context15.p = 6;
              _t5 = _context15.v;
              this.catContainer.innerHTML = "<div style=\"font-size:20px; color:#ef4444;\">".concat(strings.errors.network, "</div>");
            case 7:
              return _context15.a(2);
          }
        }, _callee15, this, [[1, 6]]);
      }));
    }
  }, {
    key: "loadMoviesAndRender",
    value: function loadMoviesAndRender(cat) {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee16() {
        var _t6, _t7;
        return _regenerator().w(function (_context16) {
          while (1) switch (_context16.p = _context16.n) {
            case 0:
              this.gridContainer.innerHTML = "<div style=\"font-size:20px; color:#8b949e; padding:20px;\">Loading movies...</div>";
              _context16.p = 1;
              _context16.n = 2;
              return this.client.getVodStreams(cat.category_id);
            case 2:
              _t6 = _context16.v;
              if (_t6) {
                _context16.n = 3;
                break;
              }
              _t6 = [];
            case 3:
              this.movies = _t6;
              this.renderGridCol();
              this.registerGridFocusZone();
              _context16.n = 5;
              break;
            case 4:
              _context16.p = 4;
              _t7 = _context16.v;
              this.movies = [];
              this.renderGridError(cat.category_name, (_t7 == null ? void 0 : _t7.message) || strings.errors.network);
            case 5:
              return _context16.a(2);
          }
        }, _callee16, this, [[1, 4]]);
      }));
    }
  }, {
    key: "renderCategoryCol",
    value: function renderCategoryCol() {
      var _this21 = this;
      this.catContainer.innerHTML = "\n      <div style=\"font-size:26px; font-weight:600; color:#3b82f6; margin-bottom:16px; padding-bottom:10px; border-bottom:1px solid #2a313c;\">\n        ".concat(strings.vod.moviesTitle, "\n      </div>\n      <div id=\"vod-cat-list-wrapper\" style=\"flex:1 1 auto; min-height:0; overflow:hidden;\"></div>\n    ");
      var wrapper = this.catContainer.querySelector("#vod-cat-list-wrapper");
      var listItems = this.categories.map(function (c) {
        var _a;
        return {
          id: c.category_id,
          title: c.category_name,
          active: ((_a = _this21.selectedCategory) == null ? void 0 : _a.category_id) === c.category_id
        };
      });
      this.categoryListComponent = new ListComponent({
        container: wrapper,
        itemHeight: 64,
        visibleCount: 10,
        onFocus: function onFocus(item, idx) {
          return __async(_this21, null, /*#__PURE__*/_regenerator().m(function _callee17() {
            var _a, cat;
            return _regenerator().w(function (_context17) {
              while (1) switch (_context17.n) {
                case 0:
                  cat = this.categories[idx];
                  if (!(cat && ((_a = this.selectedCategory) == null ? void 0 : _a.category_id) !== cat.category_id)) {
                    _context17.n = 1;
                    break;
                  }
                  this.selectedCategory = cat;
                  _context17.n = 1;
                  return this.loadMoviesAndRender(cat);
                case 1:
                  return _context17.a(2);
              }
            }, _callee17, this);
          }));
        }
      });
      this.categoryListComponent.setItems(listItems, 0);
    }
  }, {
    key: "renderGridError",
    value: function renderGridError(categoryName, errorMsg) {
      this.gridContainer.innerHTML = "\n      <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; padding-bottom:12px; border-bottom:1px solid #2a313c;\">\n        <span style=\"font-size:30px; font-weight:600; color:#e8eaed;\">".concat(escapeHtml(categoryName), "</span>\n        <span style=\"font-size:20px; color:#8b949e;\">0 titles</span>\n      </div>\n      <div style=\"font-size:20px; color:#ef4444; padding:20px; background:rgba(239,68,68,0.1); border:1px solid #ef4444; border-radius:8px;\">\n        Could not load movies in this category (").concat(escapeHtml(errorMsg), ").\n      </div>\n    ");
    }
  }, {
    key: "renderGridCol",
    value: function renderGridCol() {
      var _a;
      var totalCount = Array.isArray(this.movies) ? this.movies.length : 0;
      this.gridContainer.innerHTML = "\n      <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; padding-bottom:12px; border-bottom:1px solid #2a313c;\">\n        <span style=\"font-size:30px; font-weight:600; color:#e8eaed;\">".concat(escapeHtml(((_a = this.selectedCategory) == null ? void 0 : _a.category_name) || ""), "</span>\n        <span style=\"font-size:20px; color:#8b949e;\">").concat(totalCount, " titles</span>\n      </div>\n      <div id=\"poster-flex-grid\" style=\"display:flex; flex-wrap:wrap; margin:-8px; flex:1 1 auto; min-height:0; overflow-y:auto; position:relative; align-content:flex-start;\"></div>\n    ");
      var flexGrid = this.gridContainer.querySelector("#poster-flex-grid");
      if (totalCount === 0) {
        flexGrid.innerHTML = "<div style=\"font-size:20px; color:#8b949e; padding:20px;\">No movies in this category.</div>";
        return;
      }
      var fragment = document.createDocumentFragment();
      this.movies.forEach(function (movie, idx) {
        var card = createPosterCard({
          id: movie.stream_id,
          title: movie.name,
          posterUrl: movie.stream_icon,
          rating: movie.rating
        }, idx);
        card.style.margin = "8px";
        fragment.appendChild(card);
      });
      flexGrid.appendChild(fragment);
      this.triggerLazyImages();
    }
  }, {
    key: "triggerLazyImages",
    value: function triggerLazyImages() {
      var lazyImgs = Array.from(this.gridContainer.querySelectorAll(".lazy-img"));
      lazyImgs.forEach(function (img, idx) {
        var src = img.getAttribute("data-src");
        if (src) {
          imageQueue.enqueue(img, src, Math.floor(idx / 5));
        }
      });
    }
  }, {
    key: "ensureCardInView",
    value: function ensureCardInView(card) {
      var container = this.gridContainer.querySelector("#poster-flex-grid") || this.gridContainer;
      if (!container || !card) return;
      var cardTop = card.offsetTop;
      var cardHeight = card.offsetHeight + 16;
      var containerScrollTop = container.scrollTop;
      var containerHeight = container.clientHeight;
      if (cardTop < containerScrollTop) {
        container.scrollTop = Math.max(0, cardTop - 20);
      } else if (cardTop + cardHeight > containerScrollTop + containerHeight) {
        container.scrollTop = cardTop + cardHeight - containerHeight + 20;
      }
    }
  }, {
    key: "registerFocusZone",
    value: function registerFocusZone() {
      this.registerCategoryFocusZone();
      this.registerGridFocusZone();
      focusManager.setActiveZone("vod-cat-zone");
    }
  }, {
    key: "registerCategoryFocusZone",
    value: function registerCategoryFocusZone() {
      var self = this;
      var nodes = this.categories.map(function (c, idx) {
        return {
          id: "vod-cat-row-".concat(idx),
          get element() {
            var _a;
            return ((_a = self.categoryListComponent) == null ? void 0 : _a.getElementForIndex(idx)) || self.catContainer;
          },
          row: idx,
          col: 0,
          onFocus: function onFocus() {
            if (self.categoryListComponent) {
              self.categoryListComponent.setFocusedIndex(idx);
            }
          }
        };
      });
      focusManager.registerZone({
        id: "vod-cat-zone",
        cols: 1,
        nodes: nodes,
        onLeaveBoundary: function onLeaveBoundary(dir) {
          if (dir === "RIGHT" && self.movies.length > 0) {
            focusManager.setActiveZone("vod-grid-zone");
          } else if (dir === "LEFT") {
            self.onNavigateSidebar();
          }
        }
      });
    }
  }, {
    key: "registerGridFocusZone",
    value: function registerGridFocusZone() {
      var _this22 = this;
      var cards = Array.from(this.gridContainer.querySelectorAll(".poster-card"));
      var nodes = cards.map(function (card, idx) {
        var movie = _this22.movies[idx];
        var row = Math.floor(idx / 5);
        var col = idx % 5;
        return {
          id: "vod-movie-".concat((movie == null ? void 0 : movie.stream_id) || idx),
          element: card,
          row: row,
          col: col,
          onFocus: function onFocus() {
            imageQueue.setFocusRowIndex(row);
            _this22.ensureCardInView(card);
          },
          onSelect: function onSelect() {
            if (movie) {
              _this22.openDetailOverlay(movie);
            }
          }
        };
      });
      focusManager.registerZone({
        id: "vod-grid-zone",
        cols: 5,
        nodes: nodes,
        onLeaveBoundary: function onLeaveBoundary(dir) {
          if (dir === "LEFT") {
            focusManager.setActiveZone("vod-cat-zone");
          }
        }
      });
    }
  }, {
    key: "openDetailOverlay",
    value: function openDetailOverlay(movie) {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee18() {
        var overlay, info, res, backdrop, plot, genre, durationStr, resumeSec, cw, _t8;
        return _regenerator().w(function (_context18) {
          while (1) switch (_context18.p = _context18.n) {
            case 0:
              this.selectedMovie = movie;
              overlay = this.element.querySelector("#vod-detail-overlay");
              if (!overlay) {
                overlay = document.createElement("div");
                overlay.id = "vod-detail-overlay";
                overlay.style.position = "absolute";
                overlay.style.top = "0";
                overlay.style.left = "0";
                overlay.style.width = "100%";
                overlay.style.height = "100%";
                overlay.style.zIndex = "100";
                overlay.style.backgroundColor = "#0d1117";
                overlay.style.display = "flex";
                this.element.appendChild(overlay);
              }
              overlay.classList.remove("hidden");
              overlay.innerHTML = "<div style=\"font-size:24px; color:#8b949e; padding:60px;\">Loading movie details...</div>";
              info = null;
              _context18.p = 1;
              _context18.n = 2;
              return this.client.getVodInfo(movie.stream_id);
            case 2:
              res = _context18.v;
              info = res.info;
              _context18.n = 4;
              break;
            case 3:
              _context18.p = 3;
              _t8 = _context18.v;
              info = null;
            case 4:
              backdrop = (info == null ? void 0 : info.cover_big) || movie.stream_icon || "";
              plot = (info == null ? void 0 : info.plot) || "No synopsis available.";
              genre = (info == null ? void 0 : info.genre) || "";
              durationStr = (info == null ? void 0 : info.duration) || "";
              resumeSec = 0;
              cw = store.getContinueWatchingList().find(function (item) {
                return String(item.streamId) === String(movie.stream_id);
              });
              if (cw && cw.positionSec > 0) {
                resumeSec = cw.positionSec;
              }
              overlay.innerHTML = "\n      <div style=\"position:absolute; top:0; left:0; width:100%; height:100%; background-image:url('".concat(escapeHtml(backdrop), "'); background-size:cover; background-position:center; opacity:0.35;\">\n        <div style=\"width:100%; height:100%; background:linear-gradient(to right, #0d1117 40%, transparent 100%), linear-gradient(to top, #0d1117 30%, transparent 100%);\"></div>\n      </div>\n      <div style=\"position:relative; z-index:10; padding:60px; max-width:800px; display:flex; flex-direction:column; gap:20px; height:100%; box-sizing:border-box;\">\n        <h1 style=\"font-size:48px; font-weight:bold; margin:0; color:#e8eaed;\">").concat(escapeHtml(movie.name), "</h1>\n        <div style=\"display:flex; gap:16px;\">\n          ").concat(genre ? "<span style=\"font-size:20px; color:#8b949e; background:#161b22; padding:4px 12px; border-radius:4px;\">".concat(escapeHtml(genre), "</span>") : "", "\n          ").concat(durationStr ? "<span style=\"font-size:20px; color:#8b949e; background:#161b22; padding:4px 12px; border-radius:4px;\">".concat(escapeHtml(durationStr), "</span>") : "", "\n          ").concat(movie.rating ? "<span style=\"font-size:20px; color:#f59e0b; background:#161b22; padding:4px 12px; border-radius:4px;\">\u2605 ".concat(escapeHtml(String(movie.rating)), "</span>") : "", "\n        </div>\n        <p style=\"font-size:22px; color:#8b949e; line-height:1.5;\">").concat(escapeHtml(plot), "</p>\n\n        <div style=\"display:flex; gap:20px; margin-top:auto;\">\n          <button id=\"btn-play-movie\" class=\"focusable\" style=\"padding:16px 36px; font-size:26px; font-weight:bold; background-color:#3b82f6; border:2px solid #3b82f6; border-radius:8px; color:#ffffff; cursor:pointer;\">\n            ").concat(resumeSec > 0 ? strings.vod.resume : strings.vod.play, "\n          </button>\n          <button id=\"btn-close-vod-detail\" class=\"focusable\" style=\"padding:16px 36px; font-size:26px; background-color:#1c2230; border:2px solid #2a313c; border-radius:8px; color:#e8eaed; cursor:pointer;\">\n            Back\n          </button>\n        </div>\n      </div>\n    ");
              this.registerVodDetailFocusZone(resumeSec);
            case 5:
              return _context18.a(2);
          }
        }, _callee18, this, [[1, 3]]);
      }));
    }
  }, {
    key: "registerVodDetailFocusZone",
    value: function registerVodDetailFocusZone(resumeSec) {
      var _this23 = this;
      var playBtn = this.element.querySelector("#btn-play-movie");
      var closeBtn = this.element.querySelector("#btn-close-vod-detail");
      var nodes = [{
        id: "vod-detail-play",
        element: playBtn,
        row: 0,
        col: 0,
        onSelect: function onSelect() {
          if (_this23.selectedMovie) {
            _this23.closeDetailOverlay();
            _this23.onPlayMovie(_this23.selectedMovie, resumeSec);
          }
        }
      }, {
        id: "vod-detail-close",
        element: closeBtn,
        row: 0,
        col: 1,
        onSelect: function onSelect() {
          return _this23.closeDetailOverlay();
        }
      }];
      focusManager.registerZone({
        id: "vod-detail-zone",
        cols: 2,
        nodes: nodes,
        onBack: function onBack() {
          return _this23.closeDetailOverlay();
        }
      });
      focusManager.setActiveZone("vod-detail-zone", "vod-detail-play");
    }
  }, {
    key: "closeDetailOverlay",
    value: function closeDetailOverlay() {
      var overlay = this.element.querySelector("#vod-detail-overlay");
      if (overlay) overlay.classList.add("hidden");
      focusManager.unregisterZone("vod-detail-zone");
      focusManager.setActiveZone("vod-grid-zone");
    }
  }]);
}();
function pad2(num) {
  return num < 10 ? "0".concat(num) : "".concat(num);
}
function cleanEpisodeTitle(rawTitle, seriesTitle, season, episode) {
  var title = String(rawTitle || "").trim();
  var code = "S".concat(pad2(season), "E").concat(pad2(episode));
  var codeIdx = title.toUpperCase().indexOf(code);
  if (codeIdx !== -1) {
    title = title.slice(codeIdx + code.length);
  }
  title = title.replace(/^[\s\-–—:]+/, "").trim();
  if (!title) {
    title = "Episode ".concat(episode);
  }
  return title;
}
function normalizeEpisode(ep, seasonNumber) {
  var epNum = Number(ep.episode_num || 1);
  var info = ep.info || {};
  var relDate = info.release_date || info.releasedate || ep.added || "";
  var plot = info.plot || "";
  var thumbUrl = info.movie_image || info.cover_big || "";
  var durSec = Number(info.duration_secs || 0);
  var ext = ep.container_extension || "mp4";
  return {
    id: String(ep.id),
    seasonNumber: seasonNumber,
    episodeNumber: epNum,
    title: cleanEpisodeTitle(ep.title, "", seasonNumber, epNum),
    extension: ext,
    plot: plot,
    thumbUrl: thumbUrl,
    durationSec: durSec,
    releaseDate: relDate
  };
}
function normalizeSeriesInfo(raw, fallback) {
  var info = raw && raw.info || {};
  var seriesId = Number(info.series_id || (fallback == null ? void 0 : fallback.series_id) || 0);
  var title = info.title || info.name || (fallback == null ? void 0 : fallback.title) || (fallback == null ? void 0 : fallback.name) || "Untitled Series";
  var year = String(info.year || (fallback == null ? void 0 : fallback.year) || "");
  var plot = info.plot || (fallback == null ? void 0 : fallback.plot) || "";
  var genre = info.genre || (fallback == null ? void 0 : fallback.genre) || "";
  var director = info.director || (fallback == null ? void 0 : fallback.director) || "";
  var rating5 = Number(info.rating_5based || (fallback == null ? void 0 : fallback.rating_5based) || Number(info.rating || (fallback == null ? void 0 : fallback.rating) || 0) / 2);
  var coverUrl = info.cover || (fallback == null ? void 0 : fallback.cover) || "";
  var backdropUrl = Array.isArray(info.backdrop_path) && info.backdrop_path.length > 0 ? info.backdrop_path[0] : coverUrl;
  var runtimeMin = Number(info.episode_run_time || (fallback == null ? void 0 : fallback.episode_run_time) || 0);
  var castRaw = info.cast || (fallback == null ? void 0 : fallback.cast) || "";
  var cast = castRaw.split(",").map(function (s) {
    return s.trim();
  }).filter(function (s) {
    return s.length > 0;
  });
  var seasonMetaMap = {};
  if (raw && Array.isArray(raw.seasons)) {
    raw.seasons.forEach(function (s) {
      if (s && typeof s.season_number === "number") {
        seasonMetaMap[String(s.season_number)] = s;
      }
    });
  }
  var episodesMap = raw && raw.episodes || {};
  var seasonKeys = Object.keys(episodesMap).filter(function (k) {
    return /^\d+$/.test(k);
  });
  var seasons = seasonKeys.map(function (k) {
    return Number(k);
  }).filter(function (seasonNum) {
    var rawEps = episodesMap[String(seasonNum)];
    return Array.isArray(rawEps) && rawEps.length > 0;
  }).sort(function (a, b) {
    return a - b;
  }).map(function (seasonNum) {
    var meta = seasonMetaMap[String(seasonNum)] || {};
    var rawEps = episodesMap[String(seasonNum)] || [];
    var normalizedEps = rawEps.map(function (ep) {
      return normalizeEpisode(ep, seasonNum);
    }).sort(function (a, b) {
      return a.episodeNumber - b.episodeNumber;
    });
    var label = meta.name || (seasonNum === 0 ? "Especiais" : "Season ".concat(seasonNum));
    var cover = meta.cover_big || meta.cover || "";
    var overview = meta.overview || "";
    return {
      number: seasonNum,
      label: label,
      episodeCount: normalizedEps.length,
      coverUrl: cover,
      overview: overview,
      episodes: normalizedEps
    };
  });
  var totalEpisodes = seasons.reduce(function (acc, s) {
    return acc + s.episodeCount;
  }, 0);
  return {
    id: seriesId,
    title: title,
    year: year,
    plot: plot,
    genre: genre,
    cast: cast,
    director: director,
    rating5: rating5,
    coverUrl: coverUrl,
    backdropUrl: backdropUrl,
    runtimeMin: runtimeMin,
    seasons: seasons,
    totalEpisodes: totalEpisodes
  };
}
function createChip(data) {
  var isFocused = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  var chip = document.createElement("button");
  chip.className = "focusable ui-chip ".concat(data.active ? "active" : "", " ").concat(isFocused ? "focused" : "");
  chip.setAttribute("data-id", String(data.id));
  chip.style.padding = "10px 20px";
  chip.style.fontSize = "20px";
  chip.style.fontWeight = "500";
  chip.style.backgroundColor = data.active ? "#3b82f6" : "#1c2230";
  chip.style.border = "2px solid " + (data.active ? "#3b82f6" : "#2a313c");
  chip.style.borderRadius = "20px";
  chip.style.color = data.active ? "#ffffff" : "#8b949e";
  chip.style.cursor = "pointer";
  chip.style.whiteSpace = "nowrap";
  chip.style.flexShrink = "0";
  chip.innerHTML = escapeHtml(data.label);
  return chip;
}
var VirtualGrid = /*#__PURE__*/function () {
  "use strict";

  function VirtualGrid(options) {
    var _this24 = this;
    _classCallCheck(this, VirtualGrid);
    this.items = [];
    this.pool = [];
    this.visibleRange = {
      startRow: 0,
      endRow: 0
    };
    this.focusedIndex = 0;
    this.options = options;
    this.container = options.container;
    this.cols = options.cols || 5;
    this.rowHeight = options.rowHeight || 322;
    this.colWidth = options.colWidth || 220;
    this.bufferRows = options.bufferRows || 2;
    this.container.style.position = "relative";
    this.container.style.overflowY = "auto";
    this.spacer = document.createElement("div");
    this.spacer.className = "virtual-grid-spacer";
    this.spacer.style.width = "100%";
    this.spacer.style.pointerEvents = "none";
    this.contentArea = document.createElement("div");
    this.contentArea.className = "virtual-grid-content";
    this.contentArea.style.position = "absolute";
    this.contentArea.style.top = "0";
    this.contentArea.style.left = "0";
    this.contentArea.style.width = "100%";
    this.contentArea.style.height = "100%";
    this.contentArea.style.pointerEvents = "none";
    this.container.innerHTML = "";
    this.container.appendChild(this.spacer);
    this.container.appendChild(this.contentArea);
    this.initPool();
    this.container.addEventListener("scroll", function () {
      return _this24.handleScroll();
    });
  }
  return _createClass(VirtualGrid, [{
    key: "initPool",
    value: function initPool() {
      var visibleRows = Math.ceil(1080 / this.rowHeight) + 1;
      var poolRows = visibleRows + this.bufferRows * 2;
      var poolSize = poolRows * this.cols;
      for (var i = 0; i < poolSize; i++) {
        var el = this.options.createCardElement();
        el.style.position = "absolute";
        el.style.display = "none";
        el.style.pointerEvents = "auto";
        this.pool.push(el);
        this.contentArea.appendChild(el);
      }
    }
  }, {
    key: "setItems",
    value: function setItems(items, initialFocusedIndex) {
      this.items = items;
      this.focusedIndex = initialFocusedIndex || 0;
      var totalRows = Math.ceil(this.items.length / this.cols);
      this.spacer.style.height = "".concat(totalRows * this.rowHeight, "px");
      this.render();
    }
  }, {
    key: "setFocusedIndex",
    value: function setFocusedIndex(index) {
      if (index < 0 || index >= this.items.length) return;
      this.focusedIndex = index;
      this.ensureIndexInView(index);
      this.render();
      if (this.options.onFocusItem && this.items[index]) {
        this.options.onFocusItem(this.items[index], index);
      }
    }
  }, {
    key: "getFocusedIndex",
    value: function getFocusedIndex() {
      return this.focusedIndex;
    }
  }, {
    key: "getVisibleElements",
    value: function getVisibleElements() {
      var result = [];
      var totalRows = Math.ceil(this.items.length / this.cols);
      var startRow = Math.max(0, this.visibleRange.startRow);
      var endRow = Math.min(totalRows - 1, this.visibleRange.endRow);
      var poolIdx = 0;
      for (var r = startRow; r <= endRow; r++) {
        for (var c = 0; c < this.cols; c++) {
          var itemIdx = r * this.cols + c;
          if (itemIdx < this.items.length) {
            var el = this.pool[poolIdx % this.pool.length];
            if (el) {
              result.push({
                element: el,
                index: itemIdx,
                row: r,
                col: c
              });
              poolIdx++;
            }
          }
        }
      }
      return result;
    }
  }, {
    key: "getElementForIndex",
    value: function getElementForIndex(index) {
      var visible = this.getVisibleElements();
      var found = visible.find(function (v) {
        return v.index === index;
      });
      if (found) {
        return found.element;
      }
      return this.pool[0] || this.container;
    }
  }, {
    key: "ensureIndexInView",
    value: function ensureIndexInView(index) {
      var targetRow = Math.floor(index / this.cols);
      var targetTop = targetRow * this.rowHeight;
      var targetBottom = targetTop + this.rowHeight;
      var scrollTop = this.container.scrollTop;
      var clientHeight = this.container.clientHeight || 700;
      if (targetTop < scrollTop) {
        this.container.scrollTop = Math.max(0, targetTop - 16);
      } else if (targetBottom > scrollTop + clientHeight) {
        this.container.scrollTop = targetBottom - clientHeight + 16;
      }
    }
  }, {
    key: "handleScroll",
    value: function handleScroll() {
      this.render();
    }
  }, {
    key: "render",
    value: function render() {
      if (this.items.length === 0) {
        this.pool.forEach(function (el) {
          return el.style.display = "none";
        });
        return;
      }
      var scrollTop = this.container.scrollTop;
      var clientHeight = this.container.clientHeight || 700;
      var startRow = Math.max(0, Math.floor(scrollTop / this.rowHeight) - this.bufferRows);
      var endRow = Math.max(0, Math.ceil((scrollTop + clientHeight) / this.rowHeight) + this.bufferRows);
      this.visibleRange = {
        startRow: startRow,
        endRow: endRow
      };
      this.pool.forEach(function (el) {
        return el.style.display = "none";
      });
      var poolIdx = 0;
      for (var r = startRow; r <= endRow; r++) {
        for (var c = 0; c < this.cols; c++) {
          var itemIdx = r * this.cols + c;
          if (itemIdx < this.items.length) {
            var el = this.pool[poolIdx % this.pool.length];
            if (el) {
              el.style.display = "block";
              el.style.top = "".concat(r * this.rowHeight, "px");
              el.style.left = "".concat(c * this.colWidth, "px");
              this.options.renderItem(this.items[itemIdx], itemIdx, el);
              if (itemIdx === this.focusedIndex) {
                el.classList.add("focused", "focus-card");
              } else {
                el.classList.remove("focused", "focus-card");
              }
              poolIdx++;
            }
          }
        }
      }
    }
  }]);
}();
var SeriesView = /*#__PURE__*/function () {
  "use strict";

  function SeriesView(options) {
    _classCallCheck(this, SeriesView);
    this.categories = [];
    this.seriesList = [];
    this.selectedCategory = null;
    this.normalizedSeries = null;
    this.categoryListComponent = null;
    this.episodeListComponent = null;
    this.virtualGrid = null;
    this.categoryCache = /* @__PURE__ */new Map();
    this.seriesInfoCache = /* @__PURE__ */new Map();
    this.categoryDebounceTimer = null;
    this.currentRequestToken = 0;
    this.activeSeasonNumber = 1;
    this.client = options.client;
    this.onPlayEpisode = options.onPlayEpisode;
    this.onNavigateSidebar = options.onNavigateSidebar;
    this.element = document.createElement("div");
    this.element.className = "series-view-pane";
    this.element.style.display = "flex";
    this.element.style.flexDirection = "row";
    this.element.style.gap = "24px";
    this.element.style.width = "100%";
    this.element.style.height = "100%";
    this.element.style.overflow = "hidden";
    this.element.style.position = "relative";
    this.catContainer = document.createElement("div");
    this.catContainer.style.flex = "0 0 340px";
    this.catContainer.style.height = "100%";
    this.catContainer.style.backgroundColor = "#161b22";
    this.catContainer.style.border = "1px solid #2a313c";
    this.catContainer.style.borderRadius = "16px";
    this.catContainer.style.padding = "20px";
    this.catContainer.style.display = "flex";
    this.catContainer.style.flexDirection = "column";
    this.catContainer.style.boxSizing = "border-box";
    this.gridContainer = document.createElement("div");
    this.gridContainer.style.flex = "1 1 auto";
    this.gridContainer.style.height = "100%";
    this.gridContainer.style.backgroundColor = "#161b22";
    this.gridContainer.style.border = "1px solid #2a313c";
    this.gridContainer.style.borderRadius = "16px";
    this.gridContainer.style.padding = "24px";
    this.gridContainer.style.display = "flex";
    this.gridContainer.style.flexDirection = "column";
    this.gridContainer.style.boxSizing = "border-box";
    this.gridContainer.style.overflow = "hidden";
    this.element.appendChild(this.catContainer);
    this.element.appendChild(this.gridContainer);
  }
  return _createClass(SeriesView, [{
    key: "getElement",
    value: function getElement() {
      return this.element;
    }
  }, {
    key: "init",
    value: function init() {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee19() {
        var _t9;
        return _regenerator().w(function (_context19) {
          while (1) switch (_context19.p = _context19.n) {
            case 0:
              this.catContainer.innerHTML = "<div style=\"font-size:20px; color:#8b949e;\">Loading...</div>";
              _context19.p = 1;
              _context19.n = 2;
              return this.client.getSeriesCategories();
            case 2:
              this.categories = _context19.v;
              if (!(this.categories.length > 0)) {
                _context19.n = 4;
                break;
              }
              this.selectedCategory = this.categories[0];
              this.renderCategoryCol();
              _context19.n = 3;
              return this.loadSeriesAndRender(this.selectedCategory);
            case 3:
              _context19.n = 5;
              break;
            case 4:
              this.catContainer.innerHTML = "<div style=\"font-size:20px; color:#8b949e; padding:20px;\">No series categories.</div>";
            case 5:
              _context19.n = 7;
              break;
            case 6:
              _context19.p = 6;
              _t9 = _context19.v;
              this.catContainer.innerHTML = "<div style=\"font-size:20px; color:#ef4444;\">".concat(strings.errors.network, "</div>");
            case 7:
              return _context19.a(2);
          }
        }, _callee19, this, [[1, 6]]);
      }));
    }
  }, {
    key: "loadSeriesAndRender",
    value: function loadSeriesAndRender(cat) {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee20() {
        var token, items, firstKey, _t0, _t1;
        return _regenerator().w(function (_context20) {
          while (1) switch (_context20.p = _context20.n) {
            case 0:
              token = ++this.currentRequestToken;
              if (!this.categoryCache.has(cat.category_id)) {
                _context20.n = 1;
                break;
              }
              this.seriesList = this.categoryCache.get(cat.category_id);
              this.renderGridCol();
              this.registerGridFocusZone();
              return _context20.a(2);
            case 1:
              this.gridContainer.innerHTML = "<div style=\"font-size:20px; color:#8b949e; padding:20px;\">Loading series...</div>";
              _context20.p = 2;
              _context20.n = 3;
              return this.client.getSeriesStreams(cat.category_id);
            case 3:
              _t0 = _context20.v;
              if (_t0) {
                _context20.n = 4;
                break;
              }
              _t0 = [];
            case 4:
              items = _t0;
              if (!(token !== this.currentRequestToken)) {
                _context20.n = 5;
                break;
              }
              return _context20.a(2);
            case 5:
              this.seriesList = items;
              if (this.categoryCache.size >= 3) {
                firstKey = this.categoryCache.keys().next().value;
                if (firstKey) this.categoryCache.delete(firstKey);
              }
              this.categoryCache.set(cat.category_id, items);
              this.renderGridCol();
              this.registerGridFocusZone();
              _context20.n = 8;
              break;
            case 6:
              _context20.p = 6;
              _t1 = _context20.v;
              if (!(token !== this.currentRequestToken)) {
                _context20.n = 7;
                break;
              }
              return _context20.a(2);
            case 7:
              this.seriesList = [];
              this.renderGridError(cat.category_name, (_t1 == null ? void 0 : _t1.message) || strings.errors.network);
            case 8:
              return _context20.a(2);
          }
        }, _callee20, this, [[2, 6]]);
      }));
    }
  }, {
    key: "renderCategoryCol",
    value: function renderCategoryCol() {
      var _this25 = this;
      this.catContainer.innerHTML = "\n      <div style=\"font-size:26px; font-weight:600; color:#3b82f6; margin-bottom:16px; padding-bottom:10px; border-bottom:1px solid #2a313c;\">\n        ".concat(strings.vod.seriesTitle, "\n      </div>\n      <div id=\"series-cat-list-wrapper\" style=\"flex:1 1 auto; min-height:0; overflow:hidden;\"></div>\n    ");
      var wrapper = this.catContainer.querySelector("#series-cat-list-wrapper");
      var listItems = this.categories.map(function (c) {
        var _a;
        return {
          id: c.category_id,
          title: c.category_name,
          active: ((_a = _this25.selectedCategory) == null ? void 0 : _a.category_id) === c.category_id
        };
      });
      this.categoryListComponent = new ListComponent({
        container: wrapper,
        itemHeight: 64,
        visibleCount: 10,
        onFocus: function onFocus(item, idx) {
          var _a;
          var cat = _this25.categories[idx];
          if (cat && ((_a = _this25.selectedCategory) == null ? void 0 : _a.category_id) !== cat.category_id) {
            _this25.selectedCategory = cat;
            if (_this25.categoryDebounceTimer) clearTimeout(_this25.categoryDebounceTimer);
            _this25.categoryDebounceTimer = setTimeout(function () {
              _this25.loadSeriesAndRender(cat);
            }, 300);
          }
        }
      });
      this.categoryListComponent.setItems(listItems, 0);
    }
  }, {
    key: "renderGridError",
    value: function renderGridError(categoryName, errorMsg) {
      this.gridContainer.innerHTML = "\n      <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; padding-bottom:12px; border-bottom:1px solid #2a313c;\">\n        <span style=\"font-size:30px; font-weight:600; color:#e8eaed;\">".concat(escapeHtml(categoryName), "</span>\n        <span style=\"font-size:20px; color:#8b949e;\">0 titles</span>\n      </div>\n      <div style=\"font-size:20px; color:#ef4444; padding:20px; background:rgba(239,68,68,0.1); border:1px solid #ef4444; border-radius:8px;\">\n        Could not load series in this category (").concat(escapeHtml(errorMsg), ").\n      </div>\n    ");
    }
  }, {
    key: "renderGridCol",
    value: function renderGridCol() {
      var _a;
      var totalCount = this.seriesList.length;
      this.gridContainer.innerHTML = "\n      <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; padding-bottom:12px; border-bottom:1px solid #2a313c;\">\n        <span style=\"font-size:30px; font-weight:600; color:#e8eaed;\">".concat(escapeHtml(((_a = this.selectedCategory) == null ? void 0 : _a.category_name) || ""), "</span>\n        <span style=\"font-size:20px; color:#8b949e;\">").concat(totalCount, " titles</span>\n      </div>\n      <div id=\"series-virtual-grid-host\" style=\"flex:1 1 auto; min-height:0; width:100%; position:relative;\"></div>\n    ");
      var host = this.gridContainer.querySelector("#series-virtual-grid-host");
      if (totalCount === 0) {
        host.innerHTML = "<div style=\"font-size:20px; color:#8b949e; padding:20px;\">No series in this category.</div>";
        return;
      }
      this.virtualGrid = new VirtualGrid({
        container: host,
        cols: 5,
        rowHeight: 322,
        colWidth: 220,
        createCardElement: function createCardElement() {
          return createPosterCard({
            id: 0,
            title: "",
            posterUrl: ""
          }, 0);
        },
        renderItem: function renderItem(series, idx, cardEl) {
          var _a2;
          cardEl.setAttribute("data-id", String(series.series_id));
          cardEl.setAttribute("data-index", String(idx));
          var titleEl = cardEl.querySelector(".poster-title-overlay");
          if (titleEl) {
            titleEl.textContent = series.name || series.title || "";
          }
          var imgEl = cardEl.querySelector(".poster-img");
          var placeholderEl = cardEl.querySelector(".poster-placeholder");
          var posterUrl = series.cover;
          if (posterUrl) {
            if (imgEl) {
              imgEl.style.display = "block";
              imgEl.setAttribute("data-src", posterUrl);
              imageQueue.enqueue(imgEl, posterUrl, Math.floor(idx / 5));
            }
            if (placeholderEl) placeholderEl.style.display = "none";
          } else {
            if (imgEl) imgEl.style.display = "none";
            if (placeholderEl) {
              placeholderEl.style.display = "flex";
              var initial = ((_a2 = (series.name || series.title || "?").trim()[0]) == null ? void 0 : _a2.toUpperCase()) || "?";
              placeholderEl.textContent = initial;
            }
          }
          var ratingEl = cardEl.querySelector(".poster-card-rating");
          if (ratingEl) {
            var r = series.rating_5based || (series.rating ? Number(series.rating) / 2 : 0);
            if (r > 0) {
              ratingEl.style.display = "block";
              ratingEl.textContent = "\u2605 ".concat(r.toFixed(1));
            } else {
              ratingEl.style.display = "none";
            }
          }
        }
      });
      this.virtualGrid.setItems(this.seriesList, 0);
    }
  }, {
    key: "registerFocusZone",
    value: function registerFocusZone() {
      this.registerCategoryFocusZone();
      this.registerGridFocusZone();
      focusManager.setActiveZone("series-cat-zone");
    }
  }, {
    key: "registerCategoryFocusZone",
    value: function registerCategoryFocusZone() {
      var self = this;
      var nodes = this.categories.map(function (c, idx) {
        return {
          id: "series-cat-row-".concat(idx),
          get element() {
            var _a;
            return ((_a = self.categoryListComponent) == null ? void 0 : _a.getElementForIndex(idx)) || self.catContainer;
          },
          row: idx,
          col: 0,
          onFocus: function onFocus() {
            if (self.categoryListComponent) {
              self.categoryListComponent.setFocusedIndex(idx);
            }
          }
        };
      });
      focusManager.registerZone({
        id: "series-cat-zone",
        cols: 1,
        nodes: nodes,
        onLeaveBoundary: function onLeaveBoundary(dir) {
          if (dir === "RIGHT" && self.seriesList.length > 0) {
            focusManager.setActiveZone("series-grid-zone");
          } else if (dir === "LEFT") {
            self.onNavigateSidebar();
          }
        }
      });
    }
  }, {
    key: "registerGridFocusZone",
    value: function registerGridFocusZone() {
      if (!this.virtualGrid) return;
      var self = this;
      var nodes = this.seriesList.map(function (series, idx) {
        var row = Math.floor(idx / 5);
        var col = idx % 5;
        return {
          id: "series-item-".concat((series == null ? void 0 : series.series_id) || idx),
          get element() {
            var _a;
            return ((_a = self.virtualGrid) == null ? void 0 : _a.getElementForIndex(idx)) || self.gridContainer;
          },
          row: row,
          col: col,
          onFocus: function onFocus() {
            imageQueue.setFocusRowIndex(row);
            if (self.virtualGrid) {
              self.virtualGrid.setFocusedIndex(idx);
            }
          },
          onSelect: function onSelect() {
            if (series) {
              self.openSeriesDetailOverlay(series);
            }
          }
        };
      });
      focusManager.registerZone({
        id: "series-grid-zone",
        cols: 5,
        nodes: nodes,
        onLeaveBoundary: function onLeaveBoundary(dir) {
          if (dir === "LEFT") {
            focusManager.setActiveZone("series-cat-zone");
          }
        }
      });
    }
  }, {
    key: "openSeriesDetailOverlay",
    value: function openSeriesDetailOverlay(series) {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee21() {
        var overlay, raw, firstKey, seasons, _t10;
        return _regenerator().w(function (_context21) {
          while (1) switch (_context21.p = _context21.n) {
            case 0:
              overlay = this.element.querySelector("#series-detail-overlay");
              if (!overlay) {
                overlay = document.createElement("div");
                overlay.id = "series-detail-overlay";
                overlay.style.position = "absolute";
                overlay.style.top = "0";
                overlay.style.left = "0";
                overlay.style.width = "100%";
                overlay.style.height = "100%";
                overlay.style.zIndex = "100";
                overlay.style.backgroundColor = "#0d1117";
                overlay.style.display = "flex";
                this.element.appendChild(overlay);
              }
              overlay.classList.remove("hidden");
              overlay.innerHTML = "<div style=\"font-size:24px; color:#8b949e; padding:60px;\">Loading episodes...</div>";
              if (!this.seriesInfoCache.has(series.series_id)) {
                _context21.n = 1;
                break;
              }
              this.normalizedSeries = this.seriesInfoCache.get(series.series_id);
              _context21.n = 6;
              break;
            case 1:
              raw = null;
              _context21.p = 2;
              _context21.n = 3;
              return this.client.getSeriesInfo(series.series_id);
            case 3:
              raw = _context21.v;
              _context21.n = 5;
              break;
            case 4:
              _context21.p = 4;
              _t10 = _context21.v;
              raw = null;
            case 5:
              this.normalizedSeries = normalizeSeriesInfo(raw, series);
              if (this.seriesInfoCache.size >= 20) {
                firstKey = this.seriesInfoCache.keys().next().value;
                if (firstKey) this.seriesInfoCache.delete(firstKey);
              }
              this.seriesInfoCache.set(series.series_id, this.normalizedSeries);
            case 6:
              seasons = this.normalizedSeries.seasons;
              this.activeSeasonNumber = seasons.length > 0 ? seasons[0].number : 1;
              this.renderDetailOverlayContent();
            case 7:
              return _context21.a(2);
          }
        }, _callee21, this, [[2, 4]]);
      }));
    }
  }, {
    key: "renderDetailOverlayContent",
    value: function renderDetailOverlayContent() {
      var _this26 = this;
      var overlay = this.element.querySelector("#series-detail-overlay");
      if (!overlay || !this.normalizedSeries) return;
      var series = this.normalizedSeries;
      var backdrop = series.backdropUrl || series.coverUrl || "";
      var seasons = series.seasons;
      var activeSeason = seasons.find(function (s) {
        return s.number === _this26.activeSeasonNumber;
      }) || seasons[0];
      var episodes = activeSeason ? activeSeason.episodes : [];
      overlay.innerHTML = "\n      <div style=\"position:absolute; top:0; left:0; width:100%; height:100%; background-image:url('".concat(escapeHtml(backdrop), "'); background-size:cover; background-position:center; opacity:0.3;\">\n        <div style=\"width:100%; height:100%; background:linear-gradient(to right, #0d1117 35%, transparent 100%), linear-gradient(to top, #0d1117 25%, transparent 100%);\"></div>\n      </div>\n      <div style=\"position:relative; z-index:10; padding:60px; max-width:900px; display:flex; flex-direction:column; gap:20px; height:100%; box-sizing:border-box;\">\n        <h1 style=\"font-size:48px; font-weight:bold; margin:0; color:#e8eaed;\">").concat(escapeHtml(series.title), "</h1>\n        <div style=\"display:flex; gap:16px;\">\n          ").concat(series.year ? "<span style=\"font-size:20px; color:#8b949e; background:#161b22; padding:4px 12px; border-radius:4px;\">".concat(escapeHtml(series.year), "</span>") : "", "\n          ").concat(series.genre ? "<span style=\"font-size:20px; color:#8b949e; background:#161b22; padding:4px 12px; border-radius:4px;\">".concat(escapeHtml(series.genre), "</span>") : "", "\n          ").concat(series.rating5 > 0 ? "<span style=\"font-size:20px; color:#f59e0b; background:#161b22; padding:4px 12px; border-radius:4px;\">\u2605 ".concat(series.rating5.toFixed(1), "</span>") : "", "\n        </div>\n        <p style=\"font-size:20px; color:#8b949e; line-height:1.4;\">").concat(escapeHtml(series.plot || "No synopsis available."), "</p>\n\n        <!-- Season Chips Row (D2: Don't render chips row if only 1 season) -->\n        ").concat(seasons.length > 1 ? "<div id=\"season-chips-row\" style=\"display:flex; gap:12px; overflow-x:auto; padding:6px 0;\"></div>" : "", "\n\n        <!-- Episodes List Container -->\n        <div id=\"episodes-list-wrapper\" style=\"flex:1 1 auto; min-height:0; overflow:hidden; background:#161b22; border:1px solid #2a313c; border-radius:12px; padding:12px;\"></div>\n\n        <div style=\"margin-top:auto;\">\n          <button id=\"btn-close-series-detail\" class=\"focusable\" style=\"padding:14px 28px; font-size:24px; background-color:#1c2230; border:2px solid #2a313c; border-radius:8px; color:#e8eaed; cursor:pointer;\">Back</button>\n        </div>\n      </div>\n    ");
      if (seasons.length > 1) {
        var chipsRow = overlay.querySelector("#season-chips-row");
        seasons.forEach(function (s) {
          var chip = createChip({
            id: s.number,
            label: s.label,
            active: s.number === _this26.activeSeasonNumber
          });
          chipsRow.appendChild(chip);
        });
      }
      var epWrapper = overlay.querySelector("#episodes-list-wrapper");
      this.updateEpisodeList(epWrapper, episodes);
      this.registerSeriesDetailFocusZone();
    }
    // C4: Fast Season Tab Switching (No background rebuild, update list items directly!)
  }, {
    key: "switchSeasonTab",
    value: function switchSeasonTab(seasonNumber) {
      if (!this.normalizedSeries) return;
      this.activeSeasonNumber = seasonNumber;
      var overlay = this.element.querySelector("#series-detail-overlay");
      if (!overlay) return;
      var chips = Array.from(overlay.querySelectorAll(".ui-chip"));
      chips.forEach(function (c) {
        var num = Number(c.getAttribute("data-id") || 1);
        if (num === seasonNumber) {
          c.classList.add("active", "focused");
        } else {
          c.classList.remove("active", "focused");
        }
      });
      var activeSeason = this.normalizedSeries.seasons.find(function (s) {
        return s.number === seasonNumber;
      });
      var episodes = activeSeason ? activeSeason.episodes : [];
      var epWrapper = overlay.querySelector("#episodes-list-wrapper");
      if (epWrapper) {
        this.updateEpisodeList(epWrapper, episodes);
      }
    }
  }, {
    key: "updateEpisodeList",
    value: function updateEpisodeList(wrapper, episodes) {
      var _this27 = this;
      wrapper.innerHTML = "";
      var listItems = episodes.map(function (ep) {
        var durStr = ep.durationSec > 0 ? " \xB7 ".concat(Math.floor(ep.durationSec / 60), " min") : "";
        return {
          id: ep.id,
          title: "E".concat(ep.episodeNumber, " - ").concat(ep.title).concat(durStr)
        };
      });
      this.episodeListComponent = new ListComponent({
        container: wrapper,
        itemHeight: 64,
        visibleCount: 6,
        onSelect: function onSelect(item, idx) {
          var ep = episodes[idx];
          if (ep && _this27.normalizedSeries) {
            var rawSeriesItem = {
              series_id: _this27.normalizedSeries.id,
              name: _this27.normalizedSeries.title,
              category_id: "0"
            };
            var rawEpList = episodes.map(function (e) {
              return {
                id: e.id,
                episode_num: e.episodeNumber,
                title: e.title,
                container_extension: e.extension
              };
            });
            _this27.closeDetailOverlay();
            _this27.onPlayEpisode(rawEpList[idx], rawSeriesItem, rawEpList, idx);
          }
        }
      });
      this.episodeListComponent.setItems(listItems, 0);
    }
  }, {
    key: "registerSeriesDetailFocusZone",
    value: function registerSeriesDetailFocusZone() {
      var _this28 = this;
      var seasonChips = Array.from(this.element.querySelectorAll(".ui-chip"));
      var epRows = Array.from(this.element.querySelectorAll("#episodes-list-wrapper .list-item-row"));
      var closeBtn = this.element.querySelector("#btn-close-series-detail");
      var seasonNodes = seasonChips.map(function (chip, colIdx) {
        var seasonNum = Number(chip.getAttribute("data-id") || 1);
        return {
          id: "season-chip-".concat(seasonNum),
          element: chip,
          row: 0,
          col: colIdx,
          onSelect: function onSelect() {
            return _this28.switchSeasonTab(seasonNum);
          }
        };
      });
      if (seasonNodes.length > 0) {
        focusManager.registerZone({
          id: "series-season-zone",
          cols: seasonNodes.length,
          nodes: seasonNodes,
          onLeaveBoundary: function onLeaveBoundary(dir) {
            if (dir === "DOWN" && epRows.length > 0) {
              focusManager.setActiveZone("series-episodes-zone");
            }
          }
        });
      }
      var epNodes = epRows.map(function (rowEl, idx) {
        return {
          id: "ep-row-".concat(idx),
          element: rowEl,
          row: idx,
          col: 0,
          onFocus: function onFocus() {
            if (_this28.episodeListComponent) _this28.episodeListComponent.setFocusedIndex(idx);
          },
          onSelect: function onSelect() {
            var _a;
            var activeSeason = (_a = _this28.normalizedSeries) == null ? void 0 : _a.seasons.find(function (s) {
              return s.number === _this28.activeSeasonNumber;
            });
            var eps = activeSeason ? activeSeason.episodes : [];
            var ep = eps[idx];
            if (ep && _this28.normalizedSeries) {
              var rawSeriesItem = {
                series_id: _this28.normalizedSeries.id,
                name: _this28.normalizedSeries.title,
                category_id: "0"
              };
              var rawEpList = eps.map(function (e) {
                return {
                  id: e.id,
                  episode_num: e.episodeNumber,
                  title: e.title,
                  container_extension: e.extension
                };
              });
              _this28.closeDetailOverlay();
              _this28.onPlayEpisode(rawEpList[idx], rawSeriesItem, rawEpList, idx);
            }
          }
        };
      });
      focusManager.registerZone({
        id: "series-episodes-zone",
        cols: 1,
        nodes: epNodes,
        onLeaveBoundary: function onLeaveBoundary(dir) {
          if (dir === "UP" && seasonChips.length > 0) {
            focusManager.setActiveZone("series-season-zone");
          } else if (dir === "DOWN" && closeBtn) {
            focusManager.setActiveZone("series-close-zone");
          }
        }
      });
      focusManager.registerZone({
        id: "series-close-zone",
        cols: 1,
        nodes: [{
          id: "series-btn-close",
          element: closeBtn,
          row: 0,
          col: 0,
          onSelect: function onSelect() {
            return _this28.closeDetailOverlay();
          }
        }],
        onLeaveBoundary: function onLeaveBoundary(dir) {
          if (dir === "UP" && epRows.length > 0) {
            focusManager.setActiveZone("series-episodes-zone");
          }
        },
        onBack: function onBack() {
          return _this28.closeDetailOverlay();
        }
      });
      if (epNodes.length > 0) {
        focusManager.setActiveZone("series-episodes-zone");
      } else if (seasonNodes.length > 0) {
        focusManager.setActiveZone("series-season-zone");
      } else {
        focusManager.setActiveZone("series-close-zone");
      }
    }
  }, {
    key: "closeDetailOverlay",
    value: function closeDetailOverlay() {
      var overlay = this.element.querySelector("#series-detail-overlay");
      if (overlay) overlay.classList.add("hidden");
      focusManager.unregisterZone("series-season-zone");
      focusManager.unregisterZone("series-episodes-zone");
      focusManager.unregisterZone("series-close-zone");
      focusManager.setActiveZone("series-grid-zone");
    }
  }]);
}();
function showToast(message) {
  var durationMs = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 5e3;
  var toastContainer = document.getElementById("toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toast-container";
    toastContainer.style.position = "absolute";
    toastContainer.style.bottom = "100px";
    toastContainer.style.right = "60px";
    toastContainer.style.zIndex = "999";
    toastContainer.style.display = "flex";
    toastContainer.style.flexDirection = "column";
    toastContainer.style.gap = "10px";
    document.body.appendChild(toastContainer);
  }
  var toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.style.backgroundColor = "#1c2230";
  toast.style.border = "2px solid #3b82f6";
  toast.style.color = "#e8eaed";
  toast.style.padding = "14px 24px";
  toast.style.borderRadius = "8px";
  toast.style.fontSize = "22px";
  toast.style.boxShadow = "0 10px 25px rgba(0,0,0,0.8)";
  toast.innerHTML = escapeHtml(message);
  toastContainer.appendChild(toast);
  setTimeout(function () {
    toast.remove();
  }, durationMs);
}
var SettingsView = /*#__PURE__*/function () {
  "use strict";

  function SettingsView(options) {
    _classCallCheck(this, SettingsView);
    this.options = options;
    this.element = document.createElement("div");
    this.element.className = "settings-view-pane";
    this.element.style.display = "flex";
    this.element.style.flexDirection = "row";
    this.element.style.gap = "24px";
    this.element.style.width = "100%";
    this.element.style.height = "100%";
    this.element.style.overflow = "hidden";
    this.render();
  }
  return _createClass(SettingsView, [{
    key: "getElement",
    value: function getElement() {
      return this.element;
    }
  }, {
    key: "refresh",
    value: function refresh() {
      this.render();
    }
  }, {
    key: "render",
    value: function render() {
      var creds = store.getCredentials();
      var logs = logger.getLogs();
      this.element.innerHTML = "\n      <!-- 2 Flex Columns (F4) -->\n      <div style=\"flex:1; background-color:#161b22; border:1px solid #2a313c; border-radius:16px; padding:24px; display:flex; flex-direction:column; gap:20px;\">\n        <h3 style=\"font-size:30px; font-weight:600; color:#3b82f6; margin:0; padding-bottom:12px; border-bottom:1px solid #2a313c;\">\n          ".concat(strings.settings.accountInfo, "\n        </h3>\n        <div style=\"display:flex; flex-direction:column; gap:14px; font-size:24px;\">\n          <div style=\"display:flex; justify-content:space-between;\">\n            <span style=\"color:#8b949e;\">").concat(strings.login.server, ":</span>\n            <span style=\"color:#e8eaed; font-family:monospace;\">").concat(escapeHtml((creds == null ? void 0 : creds.serverUrl) || "—"), "</span>\n          </div>\n          <div style=\"display:flex; justify-content:space-between;\">\n            <span style=\"color:#8b949e;\">").concat(strings.login.username, ":</span>\n            <span style=\"color:#e8eaed; font-family:monospace;\">").concat(escapeHtml((creds == null ? void 0 : creds.username) || "—"), "</span>\n          </div>\n        </div>\n\n        <div style=\"display:flex; flex-direction:column; gap:16px; margin-top:auto;\">\n          <button id=\"btn-clear-cache\" class=\"focusable\"\n            style=\"padding:16px 24px; font-size:24px; background-color:#1c2230; border:2px solid #2a313c; border-radius:8px; color:#e8eaed; cursor:pointer;\">\n            ").concat(strings.settings.clearCache, "\n          </button>\n          <button id=\"btn-logout\" class=\"focusable\"\n            style=\"padding:16px 24px; font-size:24px; background-color:rgba(239,68,68,0.8); border:2px solid #ef4444; border-radius:8px; color:#ffffff; cursor:pointer;\">\n            ").concat(strings.settings.logout, "\n          </button>\n        </div>\n      </div>\n\n      <!-- Diagnostic Logs Panel (D23) -->\n      <div style=\"flex:1; background-color:#161b22; border:1px solid #2a313c; border-radius:16px; padding:24px; display:flex; flex-direction:column; gap:16px; overflow:hidden;\">\n        <h3 style=\"font-size:30px; font-weight:600; color:#3b82f6; margin:0; padding-bottom:12px; border-bottom:1px solid #2a313c;\">\n          ").concat(strings.settings.diagnostics, " (").concat(logs.length, "/200)\n        </h3>\n        <div style=\"flex:1 1 auto; min-height:0; overflow-y:auto; font-family:monospace; font-size:18px; display:flex; flex-direction:column; gap:8px;\">\n          ").concat(logs.length > 0 ? logs.slice().reverse().map(function (l) {
        var colorMap = {
          error: "#ef4444",
          warn: "#f59e0b",
          info: "#3b82f6"
        };
        var c = colorMap[l.level] || "#8b949e";
        var timeStr = l.timestamp ? l.timestamp.split("T")[1].slice(0, 8) : "";
        return "\n                <div style=\"padding:8px 12px; border-radius:6px; background-color:#0d1117; color:".concat(c, "; border:1px solid #2a313c; word-break:break-all;\">\n                  [").concat(timeStr, "] <strong>").concat(escapeHtml(l.code), ":</strong> ").concat(escapeHtml(l.message), "\n                </div>\n              ");
      }).join("") : "<div style=\"color:#8b949e;\">".concat(strings.settings.noLogs, "</div>"), "\n        </div>\n      </div>\n    ");
    }
  }, {
    key: "registerFocusZone",
    value: function registerFocusZone() {
      var _this29 = this;
      var clearBtn = this.element.querySelector("#btn-clear-cache");
      var logoutBtn = this.element.querySelector("#btn-logout");
      var nodes = [{
        id: "settings-btn-clear",
        element: clearBtn,
        row: 0,
        col: 0,
        onSelect: function onSelect() {
          store.clearAllState();
          logger.clearLogs();
          showToast("Cache e dados locais foram limpos com sucesso.");
          _this29.options.onLogout();
        }
      }, {
        id: "settings-btn-logout",
        element: logoutBtn,
        row: 1,
        col: 0,
        onSelect: function onSelect() {
          store.clearCredentials();
          _this29.options.onLogout();
        }
      }];
      focusManager.registerZone({
        id: "settings-zone",
        cols: 1,
        nodes: nodes,
        onLeaveBoundary: function onLeaveBoundary(dir) {
          if (dir === "LEFT") {
            _this29.options.onNavigateSidebar();
          }
        }
      });
      focusManager.setActiveZone("settings-zone");
    }
  }]);
}();
var PlayerOverlay = /*#__PURE__*/function () {
  "use strict";

  function PlayerOverlay(options) {
    var _this30 = this;
    _classCallCheck(this, PlayerOverlay);
    this.type = "live";
    this.title = "";
    this.currentEpg = {
      now: null,
      next: null
    };
    this.liveChannelsList = [];
    this.currentChannelIndex = 0;
    this.currentEpisodeIndex = 0;
    this.episodesList = [];
    this.isOsdVisible = true;
    this.osdHideTimer = null;
    this.isTranslucentListOpen = false;
    this.ghostSeekTime = 0;
    this.isSeeking = false;
    this.options = options;
    this.element = document.createElement("div");
    this.element.id = "player-overlay";
    this.element.className = "player-overlay";
    this.element.addEventListener("mousemove", function () {
      if (!_this30.isOsdVisible) {
        _this30.showOsdAuto();
      } else {
        _this30.resetOsdHideTimer();
      }
    });
    this.render();
  }
  return _createClass(PlayerOverlay, [{
    key: "getElement",
    value: function getElement() {
      return this.element;
    }
  }, {
    key: "setupLivePlayback",
    value: function setupLivePlayback(title, epg, channels, index) {
      this.type = "live";
      this.title = title;
      this.currentEpg = epg;
      this.liveChannelsList = channels;
      this.currentChannelIndex = index;
      this.isTranslucentListOpen = false;
      this.showOsdAuto();
    }
  }, {
    key: "setupVodPlayback",
    value: function setupVodPlayback(title) {
      this.type = "vod";
      this.title = title;
      this.isTranslucentListOpen = false;
      this.showOsdAuto();
    }
  }, {
    key: "setupSeriesPlayback",
    value: function setupSeriesPlayback(title, episodes, index) {
      this.type = "series";
      this.title = title;
      this.episodesList = episodes;
      this.currentEpisodeIndex = index;
      this.isTranslucentListOpen = false;
      this.showOsdAuto();
    }
  }, {
    key: "showOsdAuto",
    value: function showOsdAuto() {
      this.isOsdVisible = true;
      this.element.classList.remove("hidden-osd");
      this.render();
      this.resetOsdHideTimer();
    }
  }, {
    key: "resetOsdHideTimer",
    value: function resetOsdHideTimer() {
      var _this31 = this;
      if (this.osdHideTimer) clearTimeout(this.osdHideTimer);
      this.osdHideTimer = setTimeout(function () {
        if (!_this31.isTranslucentListOpen && !_this31.isSeeking) {
          _this31.hideOsd();
        }
      }, 4e3);
    }
  }, {
    key: "hideOsd",
    value: function hideOsd() {
      this.isOsdVisible = false;
      this.element.classList.add("hidden-osd");
    }
  }, {
    key: "toggleTranslucentList",
    value: function toggleTranslucentList() {
      if (this.type !== "live") return;
      this.isTranslucentListOpen = !this.isTranslucentListOpen;
      if (this.isTranslucentListOpen) {
        this.showOsdAuto();
        this.registerTranslucentListFocusZone();
      } else {
        this.render();
        focusManager.setActiveZone("player-control-zone");
      }
    }
  }, {
    key: "updateGhostSeekTime",
    value: function updateGhostSeekTime(ghostTimeSec) {
      this.ghostSeekTime = ghostTimeSec;
      this.isSeeking = true;
      this.showOsdAuto();
      var seekIndicator = this.element.querySelector(".ghost-seek-indicator");
      if (seekIndicator) {
        var dur = videoPlayer.getDuration() || 1;
        var formattedGhost = this.formatTime(ghostTimeSec);
        var formattedDur = this.formatTime(dur);
        seekIndicator.textContent = "Seek: ".concat(formattedGhost, " / ").concat(formattedDur);
      }
    }
  }, {
    key: "formatTime",
    value: function formatTime(sec) {
      var s = Math.floor(sec);
      var m = Math.floor(s / 60);
      var h = Math.floor(m / 60);
      var remainingSec = s % 60;
      var remainingMin = m % 60;
      if (h > 0) {
        return "".concat(h, ":").concat(remainingMin < 10 ? "0" : "").concat(remainingMin, ":").concat(remainingSec < 10 ? "0" : "").concat(remainingSec);
      }
      return "".concat(remainingMin, ":").concat(remainingSec < 10 ? "0" : "").concat(remainingSec);
    }
  }, {
    key: "render",
    value: function render() {
      var _this32 = this;
      var audioTracks = videoPlayer.getAudioTracks();
      var hasMultipleAudio = audioTracks.length >= 2;
      var isFav = this.type === "live" && this.liveChannelsList[this.currentChannelIndex] ? store.isFavoriteChannel(this.liveChannelsList[this.currentChannelIndex].stream_id) : false;
      if (!this.isOsdVisible) {
        this.element.classList.add("hidden-osd");
      } else {
        this.element.classList.remove("hidden-osd");
      }
      this.element.innerHTML = "\n      <!-- OSD Container -->\n      <div class=\"osd-container\">\n        <!-- Top Bar -->\n        <div class=\"osd-top\">\n          <h1 class=\"osd-title\">".concat(this.title, "</h1>\n          <span class=\"osd-badge\">").concat(this.type.toUpperCase(), "</span>\n        </div>\n\n        <!-- Middle Translucent Channel Overlay (D16) -->\n        ").concat(this.isTranslucentListOpen ? "\n          <div class=\"translucent-channel-list\">\n            <h3 class=\"translucent-title\">".concat(strings.nav.live, "</h3>\n            <div class=\"translucent-items\">\n              ").concat(this.liveChannelsList.map(function (ch, idx) {
        return "\n                <div class=\"focusable translucent-item ".concat(idx === _this32.currentChannelIndex ? "active" : "", "\" data-index=\"").concat(idx, "\">\n                  ").concat(ch.name, "\n                </div>\n              ");
      }).join(""), "\n            </div>\n          </div>\n        ") : "", "\n\n        <!-- Bottom Seek / EPG Bar -->\n        <div class=\"osd-bottom\">\n          ").concat(this.type === "live" ? "\n            <div class=\"osd-epg\">\n              <div class=\"epg-now\">NOW: ".concat(this.currentEpg.now ? this.currentEpg.now.title : strings.live.noEPG, "</div>\n              <div class=\"epg-next\">NEXT: ").concat(this.currentEpg.next ? this.currentEpg.next.title : "—", "</div>\n            </div>\n          ") : "\n            <div class=\"osd-seek-bar\">\n              <div class=\"ghost-seek-indicator\">\n                ".concat(this.formatTime(videoPlayer.getCurrentTime()), " / ").concat(this.formatTime(videoPlayer.getDuration()), "\n              </div>\n              <div class=\"seek-progress-track\">\n                <div class=\"seek-progress-fill\" style=\"width: ").concat(videoPlayer.getCurrentTime() / (videoPlayer.getDuration() || 1) * 100, "%\"></div>\n              </div>\n            </div>\n          "), "\n\n          <!-- Contextual Color Keys Footer (D28) -->\n          <div class=\"context-footer player-footer\">\n            ").concat(this.type === "live" ? "<span class=\"key-item\"><span class=\"key-badge key-red\">VERMELHO</span> ".concat(isFav ? "Unfavorite" : strings.keys.red, "</span>") : "", "\n            ").concat(hasMultipleAudio ? "<span class=\"key-item\"><span class=\"key-badge key-yellow\">AMARELO</span> ".concat(strings.keys.yellow, " (").concat(audioTracks.length, ")</span>") : "", "\n            ").concat(this.type === "series" ? "<span class=\"key-item\"><span class=\"key-badge key-blue\">AZUL</span> ".concat(strings.vod.nextEpisode, "</span>") : "", "\n          </div>\n        </div>\n      </div>\n    ");
    }
  }, {
    key: "registerFocusZone",
    value: function registerFocusZone() {
      var _this33 = this;
      var dummyBtn = document.createElement("button");
      dummyBtn.className = "focusable hidden";
      this.element.appendChild(dummyBtn);
      focusManager.registerZone({
        id: "player-control-zone",
        cols: 1,
        nodes: [{
          id: "player-dummy-node",
          element: dummyBtn,
          row: 0,
          col: 0
        }],
        onBack: function onBack() {
          if (_this33.isTranslucentListOpen) {
            _this33.toggleTranslucentList();
          } else {
            _this33.options.onBack();
          }
        }
      });
      focusManager.setActiveZone("player-control-zone");
    }
  }, {
    key: "registerTranslucentListFocusZone",
    value: function registerTranslucentListFocusZone() {
      var _this34 = this;
      var items = Array.from(this.element.querySelectorAll(".translucent-item"));
      var nodes = items.map(function (item, idx) {
        var ch = _this34.liveChannelsList[idx];
        return {
          id: "translucent-ch-".concat(idx),
          element: item,
          row: idx,
          col: 0,
          onSelect: function onSelect() {
            _this34.currentChannelIndex = idx;
            if (ch && _this34.options.onSelectChannelFromOverlay) {
              _this34.options.onSelectChannelFromOverlay(ch, idx);
            }
            _this34.toggleTranslucentList();
          }
        };
      });
      focusManager.registerZone({
        id: "player-translucent-zone",
        cols: 1,
        nodes: nodes,
        onBack: function onBack() {
          return _this34.toggleTranslucentList();
        }
      });
      focusManager.setActiveZone("player-translucent-zone", "translucent-ch-".concat(this.currentChannelIndex));
    }
  }]);
}();
var AppController = /*#__PURE__*/function () {
  "use strict";

  function AppController() {
    _classCallCheck(this, AppController);
    this.client = null;
    this.appShell = null;
    this.loginView = null;
    this.homeView = null;
    this.liveView = null;
    this.vodView = null;
    this.seriesView = null;
    this.settingsView = null;
    this.playerOverlay = null;
    this.currentTab = "home";
    this.isPlayerActive = false;
    this.currentLiveChannelIndex = 0;
    this.currentLiveChannelsList = [];
    this.currentSeriesEpisodeIndex = 0;
    this.currentSeriesEpisodesList = [];
    this.currentSeriesObj = null;
    this.appContainer = document.getElementById("app");
  }
  return _createClass(AppController, [{
    key: "init",
    value: function init() {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee22() {
        var _this35 = this;
        var savedCreds, _t11;
        return _regenerator().w(function (_context22) {
          while (1) switch (_context22.p = _context22.n) {
            case 0:
              logger.logInfo("APP_BOOT", "Xtream TV starting...");
              videoPlayer.init("video-player");
              focusManager.attachKeyListeners();
              window.addEventListener("keydown", function (e) {
                return _this35.handleGlobalKeys(e);
              });
              savedCreds = store.getCredentials();
              if (!(savedCreds && savedCreds.serverUrl && savedCreds.username && savedCreds.password)) {
                _context22.n = 4;
                break;
              }
              this.client = new XtreamClient(savedCreds);
              _context22.p = 1;
              _context22.n = 2;
              return this.client.authenticate();
            case 2:
              logger.logInfo("AUTH_AUTO_SUCCESS", "Auto-authenticated successfully");
              this.renderMainLayout();
              return _context22.a(2);
            case 3:
              _context22.p = 3;
              _t11 = _context22.v;
              logger.reportError("AUTH_AUTO_FAIL", "Auto-authentication failed", {
                error: _t11.message
              });
            case 4:
              this.renderLoginView();
            case 5:
              return _context22.a(2);
          }
        }, _callee22, this, [[1, 3]]);
      }));
    }
  }, {
    key: "handleGlobalKeys",
    value: function handleGlobalKeys(e) {
      var _this36 = this;
      var action = focusManager.mapKeyCodeToAction(e.keyCode, e.key);
      if (this.isPlayerActive && this.playerOverlay) {
        this.playerOverlay.showOsdAuto();
        if (action === "MEDIA_PLAY_PAUSE") {
          var pv = document.getElementById("video-player");
          if (pv) {
            if (pv.paused) { var pp = pv.play(); if (pp && pp.catch) pp.catch(function () {}); } else { pv.pause(); }
          }
          return;
        }
        if (action === "UP" || action === "DOWN" || action === "CH_UP" || action === "CH_DOWN") {
          if (this.currentLiveChannelsList.length > 0) {
            var delta = action === "UP" || action === "CH_UP" ? -1 : 1;
            var nextIdx = (this.currentLiveChannelIndex + delta + this.currentLiveChannelsList.length) % this.currentLiveChannelsList.length;
            this.currentLiveChannelIndex = nextIdx;
            var channel = this.currentLiveChannelsList[nextIdx];
            videoPlayer.zapAccumulated(nextIdx, function () {
              _this36.playLiveStream(channel);
            });
            return;
          }
        }
        if (action === "LEFT" || action === "RIGHT") {
          var _delta = action === "LEFT" ? -30 : 30;
          videoPlayer.seekAccumulated(_delta, function (ghostSec) {
            var _a;
            (_a = _this36.playerOverlay) == null ? void 0 : _a.updateGhostSeekTime(ghostSec);
          });
          return;
        }
        if (action === "RED") {
          if (this.currentLiveChannelsList.length > 0 && this.liveView) {
            this.liveView.toggleFavoriteFocusedChannel();
            this.playerOverlay.render();
          }
          return;
        }
        if (action === "YELLOW") {
          videoPlayer.cycleAudioTrack();
          this.playerOverlay.render();
          return;
        }
        if (action === "BLUE" && this.currentSeriesEpisodesList.length > 0) {
          this.playNextEpisode();
          return;
        }
        if (action === "SELECT") {
          this.playerOverlay.toggleTranslucentList();
          return;
        }
        if (action === "BACK") {
          this.closePlayer();
          return;
        }
      }
    }
  }, {
    key: "renderLoginView",
    value: function renderLoginView() {
      var _this37 = this;
      this.appContainer.innerHTML = "";
      this.loginView = new LoginView({
        initialCredentials: store.getCredentials(),
        onLogin: function onLogin(creds) {
          return __async(_this37, null, /*#__PURE__*/_regenerator().m(function _callee23() {
            return _regenerator().w(function (_context23) {
              while (1) switch (_context23.n) {
                case 0:
                  this.client = new XtreamClient(creds);
                  _context23.n = 1;
                  return this.client.authenticate();
                case 1:
                  store.saveCredentials(creds);
                  logger.logInfo("LOGIN_SUCCESS", "Logged in successfully");
                  this.renderMainLayout();
                case 2:
                  return _context23.a(2);
              }
            }, _callee23, this);
          }));
        }
      });
      this.appContainer.appendChild(this.loginView.getElement());
      this.loginView.registerFocusZone();
    }
  }, {
    key: "renderMainLayout",
    value: function renderMainLayout() {
      var _this38 = this;
      this.appContainer.innerHTML = "";
      this.appShell = new AppShell({
        activeTab: this.currentTab,
        onSelectTab: function onSelectTab(tab) {
          return _this38.switchTab(tab);
        }
      });
      this.appContainer.appendChild(this.appShell.getElement());
      this.switchTab("home");
    }
  }, {
    key: "switchTab",
    value: function switchTab(tab) {
      return __async(this, null, /*#__PURE__*/_regenerator().m(function _callee24() {
        var _this39 = this;
        var contentArea, footerKeys;
        return _regenerator().w(function (_context24) {
          while (1) switch (_context24.n) {
            case 0:
              this.currentTab = tab;
              if (!(!this.appShell || !this.client)) {
                _context24.n = 1;
                break;
              }
              return _context24.a(2);
            case 1:
              this.appShell.setActiveTab(tab);
              contentArea = this.appShell.getContentArea();
              contentArea.innerHTML = "";
              footerKeys = [];
              if (!(tab === "home")) {
                _context24.n = 2;
                break;
              }
              this.appShell.setTitle(strings.nav.home);
              if (!this.homeView) {
                this.homeView = new HomeView({
                  onSelectSection: function onSelectSection(section) {
                    return _this39.switchTab(section);
                  },
                  onSelectContinueItem: function onSelectContinueItem(item) {
                    return _this39.resumeContinueItem(item);
                  },
                  onSelectRecentChannel: function onSelectRecentChannel(ch) {
                    return _this39.playLiveStream(ch);
                  },
                  onNavigateSidebar: function onNavigateSidebar() {
                    if (_this39.appShell) _this39.appShell.registerSidebarFocusZone();
                  }
                });
              }
              this.homeView.refresh();
              contentArea.appendChild(this.homeView.getElement());
              this.homeView.registerFocusZone();
              _context24.n = 9;
              break;
            case 2:
              if (!(tab === "live")) {
                _context24.n = 4;
                break;
              }
              this.appShell.setTitle(strings.nav.live);
              footerKeys.push({
                color: "red",
                label: "Favorite"
              });
              if (this.liveView) {
                _context24.n = 3;
                break;
              }
              this.liveView = new LiveView({
                client: this.client,
                onNavigateSidebar: function onNavigateSidebar() {
                  if (_this39.appShell) _this39.appShell.registerSidebarFocusZone();
                },
                onPlayChannel: function onPlayChannel(channel, channelsList, index) {
                  _this39.currentLiveChannelsList = channelsList;
                  _this39.currentLiveChannelIndex = index;
                  _this39.playLiveStream(channel);
                }
              });
              _context24.n = 3;
              return this.liveView.init();
            case 3:
              contentArea.appendChild(this.liveView.getElement());
              this.liveView.registerFocusZone();
              _context24.n = 9;
              break;
            case 4:
              if (!(tab === "movies")) {
                _context24.n = 6;
                break;
              }
              this.appShell.setTitle(strings.nav.movies);
              if (this.vodView) {
                _context24.n = 5;
                break;
              }
              this.vodView = new VodView({
                client: this.client,
                onNavigateSidebar: function onNavigateSidebar() {
                  if (_this39.appShell) _this39.appShell.registerSidebarFocusZone();
                },
                onPlayMovie: function onPlayMovie(movie, resumePosSec) {
                  _this39.playVodMovie(movie, resumePosSec);
                }
              });
              _context24.n = 5;
              return this.vodView.init();
            case 5:
              contentArea.appendChild(this.vodView.getElement());
              this.vodView.registerFocusZone();
              _context24.n = 9;
              break;
            case 6:
              if (!(tab === "series")) {
                _context24.n = 8;
                break;
              }
              this.appShell.setTitle(strings.nav.series);
              if (this.seriesView) {
                _context24.n = 7;
                break;
              }
              this.seriesView = new SeriesView({
                client: this.client,
                onNavigateSidebar: function onNavigateSidebar() {
                  if (_this39.appShell) _this39.appShell.registerSidebarFocusZone();
                },
                onPlayEpisode: function onPlayEpisode(ep, series, episodes, index) {
                  _this39.currentSeriesObj = series;
                  _this39.currentSeriesEpisodesList = episodes;
                  _this39.currentSeriesEpisodeIndex = index;
                  _this39.playSeriesEpisode(ep, series);
                }
              });
              _context24.n = 7;
              return this.seriesView.init();
            case 7:
              contentArea.appendChild(this.seriesView.getElement());
              this.seriesView.registerFocusZone();
              _context24.n = 9;
              break;
            case 8:
              if (tab === "settings") {
                this.appShell.setTitle(strings.settings.title);
                if (!this.settingsView) {
                  this.settingsView = new SettingsView({
                    onLogout: function onLogout() {
                      return _this39.renderLoginView();
                    },
                    onNavigateSidebar: function onNavigateSidebar() {
                      if (_this39.appShell) _this39.appShell.registerSidebarFocusZone();
                    }
                  });
                }
                this.settingsView.refresh();
                contentArea.appendChild(this.settingsView.getElement());
                this.settingsView.registerFocusZone();
              }
            case 9:
              this.appShell.setFooterKeys(footerKeys);
            case 10:
              return _context24.a(2);
          }
        }, _callee24, this);
      }));
    }
  }, {
    key: "playLiveStream",
    value: function playLiveStream(channel) {
      if (!this.client) return;
      var url = this.client.buildLiveStreamUrl(channel.stream_id);
      this.isPlayerActive = true;
      videoPlayer.playStream(url, "live");
      if (this.appShell) {
        this.appShell.getElement().style.display = "none";
      }
      this.launchPlayerOverlay();
      if (this.playerOverlay) {
        this.playerOverlay.setupLivePlayback(channel.name, {
          now: null,
          next: null
        }, this.currentLiveChannelsList, this.currentLiveChannelIndex);
      }
    }
  }, {
    key: "playVodMovie",
    value: function playVodMovie(movie, resumePositionSec) {
      var _this40 = this;
      if (!this.client) return;
      var resumeSec = resumePositionSec || 0;
      var url = this.client.buildVodStreamUrl(movie.stream_id, movie.container_extension || "mp4");
      this.isPlayerActive = true;
      videoPlayer.playStream(url, "vod");
      if (this.appShell) {
        this.appShell.getElement().style.display = "none";
      }
      if (resumeSec > 0) {
        setTimeout(function () {
          videoPlayer.seekAccumulated(resumeSec);
        }, 500);
      }
      this.launchPlayerOverlay();
      if (this.playerOverlay) {
        this.playerOverlay.setupVodPlayback(movie.name);
      }
      var timer = setInterval(function () {
        if (!_this40.isPlayerActive) {
          clearInterval(timer);
          return;
        }
        var cur = videoPlayer.getCurrentTime();
        var dur = videoPlayer.getDuration();
        if (cur > 0 && dur > 0) {
          store.updateContinueWatching({
            streamId: movie.stream_id,
            type: "movie",
            title: movie.name,
            poster: movie.stream_icon,
            positionSec: cur,
            durationSec: dur
          });
        }
      }, 5e3);
    }
  }, {
    key: "playSeriesEpisode",
    value: function playSeriesEpisode(episode, series) {
      var _this41 = this;
      if (!this.client) return;
      var initialUrl = this.client.buildSeriesStreamUrl(episode.id, episode.container_extension || "mp4");
      this.isPlayerActive = true;
      videoPlayer.playStream(initialUrl, "series");
      if (this.appShell) {
        this.appShell.getElement().style.display = "none";
      }
      this.launchPlayerOverlay();
      if (this.playerOverlay) {
        this.playerOverlay.setupSeriesPlayback("".concat(series.name, " - E").concat(episode.episode_num), this.currentSeriesEpisodesList, this.currentSeriesEpisodeIndex);
      }
      var videoEl = document.getElementById("video-player");
      if (videoEl) {
        videoEl.onerror = function () {
          var retry = videoPlayer.shouldRetryWithMkv(initialUrl);
          if (retry.shouldRetry) {
            logger.logInfo("SERIES_RETRY_MKV", "Retrying episode with .mkv fallback (D25)");
            videoPlayer.playStream(retry.retryUrl, "series");
          } else {
            showToast(strings.vod.playbackError);
            _this41.closePlayer();
          }
        };
      }
    }
  }, {
    key: "playNextEpisode",
    value: function playNextEpisode() {
      if (this.currentSeriesEpisodesList.length > 0 && this.currentSeriesEpisodeIndex + 1 < this.currentSeriesEpisodesList.length) {
        this.currentSeriesEpisodeIndex++;
        var nextEp = this.currentSeriesEpisodesList[this.currentSeriesEpisodeIndex];
        this.playSeriesEpisode(nextEp, this.currentSeriesObj);
      }
    }
  }, {
    key: "resumeContinueItem",
    value: function resumeContinueItem(item) {
      if (item.type === "movie") {
        var vodItem = {
          stream_id: item.streamId,
          name: item.title,
          stream_icon: item.poster,
          category_id: "0"
        };
        this.playVodMovie(vodItem, item.positionSec);
      }
    }
  }, {
    key: "launchPlayerOverlay",
    value: function launchPlayerOverlay() {
      var _this42 = this;
      var existing = document.getElementById("player-overlay");
      if (existing) existing.remove();
      this.playerOverlay = new PlayerOverlay({
        onBack: function onBack() {
          return _this42.closePlayer();
        },
        onSelectChannelFromOverlay: function onSelectChannelFromOverlay(ch, idx) {
          _this42.currentLiveChannelIndex = idx;
          _this42.playLiveStream(ch);
        },
        onNextEpisode: function onNextEpisode() {
          return _this42.playNextEpisode();
        }
      });
      this.appContainer.appendChild(this.playerOverlay.getElement());
      this.playerOverlay.registerFocusZone();
    }
  }, {
    key: "closePlayer",
    value: function closePlayer() {
      this.isPlayerActive = false;
      videoPlayer.release();
      if (this.playerOverlay) {
        this.playerOverlay.getElement().remove();
        this.playerOverlay = null;
      }
      if (this.appShell) {
        this.appShell.getElement().style.display = "flex";
      }
      this.switchTab(this.currentTab);
    }
  }]);
}();
function bootstrap() {
  try {
    var app = new AppController();
    app.init();
  } catch (err) {
    var boot = document.getElementById("boot-status");
    if (boot) {
      boot.style.display = "block";
      boot.textContent = "ERRO INIT: " + ((err == null ? void 0 : err.message) || err);
      boot.style.color = "#f87171";
    }
  }
}
if (document.readyState === "complete" || document.readyState === "interactive") {
  bootstrap();
} else {
  window.addEventListener("DOMContentLoaded", bootstrap);
}