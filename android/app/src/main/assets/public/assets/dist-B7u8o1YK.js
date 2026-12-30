import { t as __commonJSMin } from "./rolldown-runtime-C78Zp_UF.js";
// node_modules/onesignal-cordova-plugin/dist/PushSubscriptionNamespace.js
var require_PushSubscriptionNamespace = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.default = function() {
		function PushSubscription() {
			this._subscriptionObserverList = [];
		}
		PushSubscription.prototype._processFunctionList = function(array, param) {
			for (var i = 0; i < array.length; i++) array[i](param);
		};
		/**
		* Sets initial Push Subscription properties and adds observer for changes.
		* This internal method is kept to support the deprecated methods {@link id}, {@link token}, {@link optedIn}.
		*/
		PushSubscription.prototype._setPropertiesAndObserver = function() {
			var _this = this;
			/**
			* Receive push Id
			* @param obj
			*/
			var getIdCallback = function(id) {
				_this._id = id;
			};
			window.cordova.exec(getIdCallback, function() {}, "OneSignalPush", "getPushSubscriptionId");
			/**
			* Receive token
			* @param obj
			*/
			var getTokenCallback = function(token) {
				_this._token = token;
			};
			window.cordova.exec(getTokenCallback, function() {}, "OneSignalPush", "getPushSubscriptionToken");
			/**
			* Receive opted-in status
			* @param granted
			*/
			var getOptedInCallback = function(granted) {
				_this._optedIn = granted;
			};
			window.cordova.exec(getOptedInCallback, function() {}, "OneSignalPush", "getPushSubscriptionOptedIn");
			this.addEventListener("change", function(subscriptionChange) {
				_this._id = subscriptionChange.current.id;
				_this._token = subscriptionChange.current.token;
				_this._optedIn = subscriptionChange.current.optedIn;
			});
		};
		Object.defineProperty(PushSubscription.prototype, "id", {
			/**
			* @deprecated This method is deprecated. It has been replaced by {@link getIdAsync}.
			*/
			get: function() {
				console.warn("OneSignal: This method has been deprecated. Use getIdAsync instead for getting push subscription id.");
				return this._id;
			},
			enumerable: false,
			configurable: true
		});
		Object.defineProperty(PushSubscription.prototype, "token", {
			/**
			* @deprecated This method is deprecated. It has been replaced by {@link getTokenAsync}.
			*/
			get: function() {
				console.warn("OneSignal: This method has been deprecated. Use getTokenAsync instead for getting push subscription token.");
				return this._token;
			},
			enumerable: false,
			configurable: true
		});
		Object.defineProperty(PushSubscription.prototype, "optedIn", {
			/**
			* @deprecated This method is deprecated. It has been replaced by {@link getOptedInAsync}.
			*/
			get: function() {
				console.warn("OneSignal: This method has been deprecated. Use getOptedInAsync instead for getting push subscription opted in status.");
				return this._optedIn || false;
			},
			enumerable: false,
			configurable: true
		});
		/**
		* The readonly push subscription ID.
		* @returns {Promise<string | null>}
		*/
		PushSubscription.prototype.getIdAsync = function() {
			return new Promise(function(resolve, reject) {
				window.cordova.exec(resolve, reject, "OneSignalPush", "getPushSubscriptionId");
			});
		};
		/**
		* The readonly push token.
		* @returns {Promise<string | null>}
		*/
		PushSubscription.prototype.getTokenAsync = function() {
			return new Promise(function(resolve, reject) {
				window.cordova.exec(resolve, reject, "OneSignalPush", "getPushSubscriptionToken");
			});
		};
		/**
		* Gets a boolean value indicating whether the current user is opted in to push notifications.
		* This returns true when the app has notifications permission and optOut() is NOT called.
		* Note: Does not take into account the existence of the subscription ID and push token.
		* This boolean may return true but push notifications may still not be received by the user.
		* @returns {Promise<boolean>}
		*/
		PushSubscription.prototype.getOptedInAsync = function() {
			return new Promise(function(resolve, reject) {
				window.cordova.exec(resolve, reject, "OneSignalPush", "getPushSubscriptionOptedIn");
			});
		};
		/**
		* Add a callback that fires when the OneSignal push subscription state changes.
		* @param  {(event: PushSubscriptionChangedState)=>void} listener
		* @returns void
		*/
		PushSubscription.prototype.addEventListener = function(event, listener) {
			var _this = this;
			this._subscriptionObserverList.push(listener);
			var subscriptionCallBackProcessor = function(state) {
				_this._processFunctionList(_this._subscriptionObserverList, state);
			};
			window.cordova.exec(subscriptionCallBackProcessor, function() {}, "OneSignalPush", "addPushSubscriptionObserver", []);
		};
		/**
		* Remove a push subscription observer that has been previously added.
		* @param  {(event: PushSubscriptionChangedState)=>void} listener
		* @returns void
		*/
		PushSubscription.prototype.removeEventListener = function(event, listener) {
			var index = this._subscriptionObserverList.indexOf(listener);
			if (index !== -1) this._subscriptionObserverList.splice(index, 1);
		};
		/**
		* Call this method to receive push notifications on the device or to resume receiving of push notifications after calling optOut. If needed, this method will prompt the user for push notifications permission.
		* @returns void
		*/
		PushSubscription.prototype.optIn = function() {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "optInPushSubscription");
		};
		/**
		* If at any point you want the user to stop receiving push notifications on the current device (regardless of system-level permission status), you can call this method to opt out.
		* @returns void
		*/
		PushSubscription.prototype.optOut = function() {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "optOutPushSubscription");
		};
		return PushSubscription;
	}();
}));
// node_modules/onesignal-cordova-plugin/dist/UserNamespace.js
var require_UserNamespace = /* @__PURE__ */ __commonJSMin(((exports, module, this$3) => {
	var __awaiter = this$3 && this$3.__awaiter || function(thisArg, _arguments, P, generator) {
		function adopt(value) {
			return value instanceof P ? value : new P(function(resolve) {
				resolve(value);
			});
		}
		return new (P || (P = Promise))(function(resolve, reject) {
			function fulfilled(value) {
				try {
					step(generator.next(value));
				} catch (e) {
					reject(e);
				}
			}
			function rejected(value) {
				try {
					step(generator["throw"](value));
				} catch (e) {
					reject(e);
				}
			}
			function step(result) {
				result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
			}
			step((generator = generator.apply(thisArg, _arguments || [])).next());
		});
	};
	var __generator = this$3 && this$3.__generator || function(thisArg, body) {
		var _ = {
			label: 0,
			sent: function() {
				if (t[0] & 1) throw t[1];
				return t[1];
			},
			trys: [],
			ops: []
		}, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
		return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() {
			return this;
		}), g;
		function verb(n) {
			return function(v) {
				return step([n, v]);
			};
		}
		function step(op) {
			if (f) throw new TypeError("Generator is already executing.");
			while (g && (g = 0, op[0] && (_ = 0)), _) try {
				if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
				if (y = 0, t) op = [op[0] & 2, t.value];
				switch (op[0]) {
					case 0:
					case 1:
						t = op;
						break;
					case 4:
						_.label++;
						return {
							value: op[1],
							done: false
						};
					case 5:
						_.label++;
						y = op[1];
						op = [0];
						continue;
					case 7:
						op = _.ops.pop();
						_.trys.pop();
						continue;
					default:
						if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
							_ = 0;
							continue;
						}
						if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
							_.label = op[1];
							break;
						}
						if (op[0] === 6 && _.label < t[1]) {
							_.label = t[1];
							t = op;
							break;
						}
						if (t && _.label < t[2]) {
							_.label = t[2];
							_.ops.push(op);
							break;
						}
						if (t[2]) _.ops.pop();
						_.trys.pop();
						continue;
				}
				op = body.call(thisArg, _);
			} catch (e) {
				op = [6, e];
				y = 0;
			} finally {
				f = t = 0;
			}
			if (op[0] & 5) throw op[1];
			return {
				value: op[0] ? op[1] : void 0,
				done: true
			};
		}
	};
	var __importDefault = this$3 && this$3.__importDefault || function(mod) {
		return mod && mod.__esModule ? mod : { "default": mod };
	};
	Object.defineProperty(exports, "__esModule", { value: true });
	var PushSubscriptionNamespace_1 = __importDefault(require_PushSubscriptionNamespace());
	exports.default = function() {
		function User() {
			this.pushSubscription = new PushSubscriptionNamespace_1.default();
			this._userStateObserverList = [];
		}
		User.prototype._processFunctionList = function(array, param) {
			for (var i = 0; i < array.length; i++) array[i](param);
		};
		/**
		* Explicitly set a 2-character language code for the user.
		* @param  {string} language
		* @returns void
		*/
		User.prototype.setLanguage = function(language) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "setLanguage", [language]);
		};
		/**
		* Aliases
		*/
		/**
		* Set an alias for the current user. If this alias label already exists on this user, it will be overwritten with the new alias id.
		* @param  {string} label
		* @param  {string} id
		* @returns void
		*/
		User.prototype.addAlias = function(label, id) {
			var _a = {};
			var jsonKeyValue = (_a[label] = id, _a);
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "addAliases", [jsonKeyValue]);
		};
		/**
		* Set aliases for the current user. If any alias already exists, it will be overwritten to the new values.
		* @param {object} aliases
		* @returns void
		*/
		User.prototype.addAliases = function(aliases) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "addAliases", [aliases]);
		};
		/**
		* Remove an alias from the current user.
		* @param  {string} label
		* @returns void
		*/
		User.prototype.removeAlias = function(label) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "removeAliases", [label]);
		};
		/**
		* Remove aliases from the current user.
		* @param  {string[]} labels
		* @returns void
		*/
		User.prototype.removeAliases = function(labels) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "removeAliases", labels);
		};
		/**
		* Email
		*/
		/**
		* Add a new email subscription to the current user.
		* @param  {string} email
		* @returns void
		*/
		User.prototype.addEmail = function(email) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "addEmail", [email]);
		};
		/**
		* Remove an email subscription from the current user. Returns false if the specified email does not exist on the user within the SDK, and no request will be made.
		* @param {string} email
		* @returns void
		*/
		User.prototype.removeEmail = function(email) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "removeEmail", [email]);
		};
		/**
		* SMS
		*/
		/**
		* Add a new SMS subscription to the current user.
		* @param  {string} smsNumber
		* @returns void
		*/
		User.prototype.addSms = function(smsNumber) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "addSms", [smsNumber]);
		};
		/**
		* Remove an SMS subscription from the current user. Returns false if the specified SMS number does not exist on the user within the SDK, and no request will be made.
		* @param {string} smsNumber
		* @returns void
		*/
		User.prototype.removeSms = function(smsNumber) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "removeSms", [smsNumber]);
		};
		/**
		* Tags
		*/
		/**
		* Add a tag for the current user. Tags are key:value string pairs used as building blocks for targeting specific users and/or personalizing messages. If the tag key already exists, it will be replaced with the value provided here.
		* @param  {string} key
		* @param  {string} value
		* @returns void
		*/
		User.prototype.addTag = function(key, value) {
			var _a = {};
			var jsonKeyValue = (_a[key] = value, _a);
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "addTags", [jsonKeyValue]);
		};
		/**
		* Add multiple tags for the current user. Tags are key:value string pairs used as building blocks for targeting specific users and/or personalizing messages. If the tag key already exists, it will be replaced with the value provided here.
		* @param  {object} tags
		* @returns void
		*/
		User.prototype.addTags = function(tags) {
			var convertedTags = tags;
			Object.keys(tags).forEach(function(key) {
				if (typeof convertedTags[key] !== "string") convertedTags[key] = JSON.stringify(convertedTags[key]);
			});
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "addTags", [convertedTags]);
		};
		/**
		* Remove the data tag with the provided key from the current user.
		* @param  {string} key
		* @returns void
		*/
		User.prototype.removeTag = function(key) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "removeTags", [key]);
		};
		/**
		* Remove multiple tags with the provided keys from the current user.
		* @param  {string[]} keys
		* @returns void
		*/
		User.prototype.removeTags = function(keys) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "removeTags", keys);
		};
		/** Returns the local tags for the current user.
		* @returns Promise<{ [key: string]: string }>
		*/
		User.prototype.getTags = function() {
			return new Promise(function(resolve, reject) {
				window.cordova.exec(resolve, reject, "OneSignalPush", "getTags", []);
			});
		};
		/**
		* Add a callback that fires when the OneSignal User state changes.
		* Important: When using the observer to retrieve the onesignalId, check the externalId as well to confirm the values are associated with the expected user.
		* @param  {(event: UserChangedState)=>void} listener
		* @returns void
		*/
		User.prototype.addEventListener = function(event, listener) {
			var _this = this;
			this._userStateObserverList.push(listener);
			var userCallBackProcessor = function(state) {
				_this._processFunctionList(_this._userStateObserverList, state);
			};
			window.cordova.exec(userCallBackProcessor, function() {}, "OneSignalPush", "addUserStateObserver", []);
		};
		/**
		* Remove a User State observer that has been previously added.
		* @param  {(event: UserChangedState)=>void} listener
		* @returns void
		*/
		User.prototype.removeEventListener = function(event, listener) {
			var index = this._userStateObserverList.indexOf(listener);
			if (index !== -1) this._userStateObserverList.splice(index, 1);
		};
		/**
		* Get the nullable OneSignal Id associated with the current user.
		* @returns {Promise<string | null>}
		*/
		User.prototype.getOnesignalId = function() {
			return __awaiter(this, void 0, void 0, function() {
				return __generator(this, function(_a) {
					return [2, new Promise(function(resolve, reject) {
						window.cordova.exec(resolve, reject, "OneSignalPush", "getOnesignalId", []);
					})];
				});
			});
		};
		/**
		* Get the nullable External Id associated with the current user.
		* @returns {Promise<string | null>}
		*/
		User.prototype.getExternalId = function() {
			return __awaiter(this, void 0, void 0, function() {
				return __generator(this, function(_a) {
					return [2, new Promise(function(resolve, reject) {
						window.cordova.exec(resolve, reject, "OneSignalPush", "getExternalId", []);
					})];
				});
			});
		};
		return User;
	}();
}));
// node_modules/onesignal-cordova-plugin/dist/DebugNamespace.js
var require_DebugNamespace = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.LogLevel = void 0;
	var LogLevel;
	(function(LogLevel) {
		LogLevel[LogLevel["None"] = 0] = "None";
		LogLevel[LogLevel["Fatal"] = 1] = "Fatal";
		LogLevel[LogLevel["Error"] = 2] = "Error";
		LogLevel[LogLevel["Warn"] = 3] = "Warn";
		LogLevel[LogLevel["Info"] = 4] = "Info";
		LogLevel[LogLevel["Debug"] = 5] = "Debug";
		LogLevel[LogLevel["Verbose"] = 6] = "Verbose";
	})(LogLevel || (exports.LogLevel = LogLevel = {}));
	exports.default = function() {
		function Debug() {}
		/**
		* Enable logging to help debug if you run into an issue setting up OneSignal.
		* @param  {LogLevel} logLevel - Sets the logging level to print to the Android LogCat log or Xcode log.
		* @returns void
		*/
		Debug.prototype.setLogLevel = function(logLevel) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "setLogLevel", [logLevel]);
		};
		/**
		* Enable logging to help debug if you run into an issue setting up OneSignal.
		* @param  {LogLevel} visualLogLevel - Sets the logging level to show as alert dialogs.
		* @returns void
		*/
		Debug.prototype.setAlertLevel = function(visualLogLevel) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "setAlertLevel", [visualLogLevel]);
		};
		return Debug;
	}();
}));
// node_modules/onesignal-cordova-plugin/dist/SessionNamespace.js
var require_SessionNamespace = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.default = function() {
		function Session() {}
		/**
		* Outcomes
		*/
		/**
		* Add an outcome with the provided name, captured against the current session.
		* @param  {string} name
		* @returns void
		*/
		Session.prototype.addOutcome = function(name) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "addOutcome", [name]);
		};
		/**
		* Add a unique outcome with the provided name, captured against the current session.
		* @param  {string} name
		* @returns void
		*/
		Session.prototype.addUniqueOutcome = function(name) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "addUniqueOutcome", [name]);
		};
		/**
		* Add an outcome with the provided name and value, captured against the current session.
		* @param  {string} name
		* @param  {number} value
		* @returns void
		*/
		Session.prototype.addOutcomeWithValue = function(name, value) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "addOutcomeWithValue", [name, value]);
		};
		return Session;
	}();
}));
// node_modules/onesignal-cordova-plugin/dist/LocationNamespace.js
var require_LocationNamespace = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.default = function() {
		function Location() {}
		/**
		* Location
		*/
		/**
		* Prompts the user for location permissions to allow geotagging from the OneSignal dashboard.
		* @returns void
		*/
		Location.prototype.requestPermission = function() {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "requestLocationPermission", []);
		};
		/**
		* Disable or enable location collection (defaults to enabled if your app has location permission).
		* @param  {boolean} shared
		* @returns void
		*/
		Location.prototype.setShared = function(shared) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "setLocationShared", [shared]);
		};
		/**
		* Whether location is currently shared with OneSignal.
		* @returns {Promise<boolean>}
		*/
		Location.prototype.isShared = function() {
			return new Promise(function(resolve, reject) {
				window.cordova.exec(resolve, reject, "OneSignalPush", "isLocationShared", []);
			});
		};
		return Location;
	}();
}));
// node_modules/onesignal-cordova-plugin/dist/InAppMessagesNamespace.js
var require_InAppMessagesNamespace = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.default = function() {
		function InAppMessages() {
			this._inAppMessageClickListeners = [];
			this._willDisplayInAppMessageListeners = [];
			this._didDisplayInAppMessageListeners = [];
			this._willDismissInAppMessageListeners = [];
			this._didDismissInAppMessageListeners = [];
		}
		InAppMessages.prototype._processFunctionList = function(array, param) {
			for (var i = 0; i < array.length; i++) array[i](param);
		};
		/**
		* Add event listeners for In-App Message click and/or lifecycle events.
		* @param event
		* @param listener
		* @returns
		*/
		InAppMessages.prototype.addEventListener = function(event, listener) {
			var _this = this;
			if (event === "click") {
				this._inAppMessageClickListeners.push(listener);
				var inAppMessageClickListener = function(json) {
					_this._processFunctionList(_this._inAppMessageClickListeners, json);
				};
				window.cordova.exec(inAppMessageClickListener, function() {}, "OneSignalPush", "setInAppMessageClickHandler", []);
			} else if (event === "willDisplay") {
				this._willDisplayInAppMessageListeners.push(listener);
				var willDisplayCallBackProcessor = function(event) {
					_this._processFunctionList(_this._willDisplayInAppMessageListeners, event);
				};
				window.cordova.exec(willDisplayCallBackProcessor, function() {}, "OneSignalPush", "setOnWillDisplayInAppMessageHandler", []);
			} else if (event === "didDisplay") {
				this._didDisplayInAppMessageListeners.push(listener);
				var didDisplayCallBackProcessor = function(event) {
					_this._processFunctionList(_this._didDisplayInAppMessageListeners, event);
				};
				window.cordova.exec(didDisplayCallBackProcessor, function() {}, "OneSignalPush", "setOnDidDisplayInAppMessageHandler", []);
			} else if (event === "willDismiss") {
				this._willDismissInAppMessageListeners.push(listener);
				var willDismissInAppMessageProcessor = function(event) {
					_this._processFunctionList(_this._willDismissInAppMessageListeners, event);
				};
				window.cordova.exec(willDismissInAppMessageProcessor, function() {}, "OneSignalPush", "setOnWillDismissInAppMessageHandler", []);
			} else if (event === "didDismiss") {
				this._didDismissInAppMessageListeners.push(listener);
				var didDismissInAppMessageCallBackProcessor = function(event) {
					_this._processFunctionList(_this._didDismissInAppMessageListeners, event);
				};
				window.cordova.exec(didDismissInAppMessageCallBackProcessor, function() {}, "OneSignalPush", "setOnDidDismissInAppMessageHandler", []);
			} else return;
		};
		/**
		* Remove event listeners for In-App Message click and/or lifecycle events.
		* @param event
		* @param listener
		* @returns
		*/
		InAppMessages.prototype.removeEventListener = function(event, listener) {
			if (event === "click") {
				var index = this._inAppMessageClickListeners.indexOf(listener);
				if (index !== -1) this._inAppMessageClickListeners.splice(index, 1);
			} else if (event === "willDisplay") {
				var index = this._willDisplayInAppMessageListeners.indexOf(listener);
				if (index !== -1) this._willDisplayInAppMessageListeners.splice(index, 1);
			} else if (event === "didDisplay") {
				var index = this._didDisplayInAppMessageListeners.indexOf(listener);
				if (index !== -1) this._willDisplayInAppMessageListeners.splice(index, 1);
			} else if (event === "willDismiss") {
				var index = this._willDismissInAppMessageListeners.indexOf(listener);
				if (index !== -1) this._willDismissInAppMessageListeners.splice(index, 1);
			} else if (event === "didDismiss") {
				var index = this._didDismissInAppMessageListeners.indexOf(listener);
				if (index !== -1) this._didDismissInAppMessageListeners.splice(index, 1);
			} else return;
		};
		/**
		* Add a trigger for the current user. Triggers are currently explicitly used to determine whether a specific IAM should be displayed to the user.
		* @param  {string} key
		* @param  {string} value
		* @returns void
		*/
		InAppMessages.prototype.addTrigger = function(key, value) {
			var _a = {};
			var obj = (_a[key] = value, _a);
			this.addTriggers(obj);
		};
		/**
		* Add multiple triggers for the current user. Triggers are currently explicitly used to determine whether a specific IAM should be displayed to the user.
		* @param  {[key: string]: string} triggers
		* @returns void
		*/
		InAppMessages.prototype.addTriggers = function(triggers) {
			Object.keys(triggers).forEach(function(key) {
				if (typeof triggers[key] !== "string") triggers[key] = JSON.stringify(triggers[key]);
			});
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "addTriggers", [triggers]);
		};
		/**
		* Remove the trigger with the provided key from the current user.
		* @param  {string} key
		* @returns void
		*/
		InAppMessages.prototype.removeTrigger = function(key) {
			this.removeTriggers([key]);
		};
		/**
		* Remove multiple triggers from the current user.
		* @param  {string[]} keys
		* @returns void
		*/
		InAppMessages.prototype.removeTriggers = function(keys) {
			if (!Array.isArray(keys)) console.error("OneSignal: removeTriggers: argument must be of type Array");
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "removeTriggers", [keys]);
		};
		/**
		* Clear all triggers from the current user.
		* @returns void
		*/
		InAppMessages.prototype.clearTriggers = function() {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "clearTriggers");
		};
		/**
		* Set whether in-app messaging is currently paused.
		* When set to true no IAM will be presented to the user regardless of whether they qualify for them.
		* When set to 'false` any IAMs the user qualifies for will be presented to the user at the appropriate time.
		* @param  {boolean} pause
		* @returns void
		*/
		InAppMessages.prototype.setPaused = function(pause) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "setPaused", [pause]);
		};
		/**
		* Whether in-app messaging is currently paused.
		* @returns {Promise<boolean>}
		*/
		InAppMessages.prototype.getPaused = function() {
			return new Promise(function(resolve, reject) {
				window.cordova.exec(resolve, reject, "OneSignalPush", "isPaused", []);
			});
		};
		return InAppMessages;
	}();
}));
// node_modules/onesignal-cordova-plugin/dist/OSNotification.js
var require_OSNotification = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.OSNotification = void 0;
	exports.OSNotification = function() {
		function OSNotification(receivedEvent) {
			this.notificationId = receivedEvent.notificationId;
			this.body = receivedEvent.body;
			this.title = receivedEvent.title;
			this.additionalData = receivedEvent.additionalData;
			if (typeof receivedEvent.rawPayload === "string") this.rawPayload = JSON.parse(receivedEvent.rawPayload);
			else this.rawPayload = receivedEvent.rawPayload;
			this.launchURL = receivedEvent.launchURL;
			this.sound = receivedEvent.sound;
			if (receivedEvent.actionButtons) this.actionButtons = receivedEvent.actionButtons;
			if (receivedEvent.groupKey) this.groupKey = receivedEvent.groupKey;
			if (receivedEvent.ledColor) this.ledColor = receivedEvent.ledColor;
			if (typeof receivedEvent.priority !== "undefined") this.priority = receivedEvent.priority;
			if (receivedEvent.smallIcon) this.smallIcon = receivedEvent.smallIcon;
			if (receivedEvent.largeIcon) this.largeIcon = receivedEvent.largeIcon;
			if (receivedEvent.bigPicture) this.bigPicture = receivedEvent.bigPicture;
			if (receivedEvent.collapseId) this.collapseId = receivedEvent.collapseId;
			if (receivedEvent.groupMessage) this.groupMessage = receivedEvent.groupMessage;
			if (receivedEvent.fromProjectNumber) this.fromProjectNumber = receivedEvent.fromProjectNumber;
			if (receivedEvent.smallIconAccentColor) this.smallIconAccentColor = receivedEvent.smallIconAccentColor;
			if (receivedEvent.lockScreenVisibility) this.lockScreenVisibility = receivedEvent.lockScreenVisibility;
			if (receivedEvent.androidNotificationId) this.androidNotificationId = receivedEvent.androidNotificationId;
			if (receivedEvent.groupedNotifications && receivedEvent.groupedNotifications.length) this.groupedNotifications = receivedEvent.groupedNotifications;
			if (receivedEvent.badge) this.badge = receivedEvent.badge;
			if (receivedEvent.category) this.category = receivedEvent.category;
			if (receivedEvent.threadId) this.threadId = receivedEvent.threadId;
			if (receivedEvent.subtitle) this.subtitle = receivedEvent.subtitle;
			if (receivedEvent.templateId) this.templateId = receivedEvent.templateId;
			if (receivedEvent.attachments) this.attachments = receivedEvent.attachments;
			if (receivedEvent.templateName) this.templateName = receivedEvent.templateName;
			if (receivedEvent.mutableContent) this.mutableContent = receivedEvent.mutableContent;
			if (receivedEvent.badgeIncrement) this.badgeIncrement = receivedEvent.badgeIncrement;
			if (receivedEvent.contentAvailable) this.contentAvailable = receivedEvent.contentAvailable;
			if (receivedEvent.relevanceScore) this.relevanceScore = receivedEvent.relevanceScore;
			if (receivedEvent.interruptionLevel) this.interruptionLevel = receivedEvent.interruptionLevel;
		}
		/**
		* Display the notification.
		* @returns void
		*/
		OSNotification.prototype.display = function() {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "displayNotification", [this.notificationId]);
		};
		return OSNotification;
	}();
}));
// node_modules/onesignal-cordova-plugin/dist/NotificationReceivedEvent.js
var require_NotificationReceivedEvent = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.NotificationWillDisplayEvent = void 0;
	var OSNotification_1 = require_OSNotification();
	exports.NotificationWillDisplayEvent = function() {
		function NotificationWillDisplayEvent(displayEvent) {
			this.notification = new OSNotification_1.OSNotification(displayEvent);
		}
		NotificationWillDisplayEvent.prototype.preventDefault = function(shouldDiscard) {
			if (shouldDiscard === void 0) shouldDiscard = false;
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "preventDefault", [this.notification.notificationId, shouldDiscard]);
		};
		NotificationWillDisplayEvent.prototype.getNotification = function() {
			return this.notification;
		};
		return NotificationWillDisplayEvent;
	}();
}));
// node_modules/onesignal-cordova-plugin/dist/NotificationsNamespace.js
var require_NotificationsNamespace = /* @__PURE__ */ __commonJSMin(((exports, module, this$2) => {
	var __awaiter = this$2 && this$2.__awaiter || function(thisArg, _arguments, P, generator) {
		function adopt(value) {
			return value instanceof P ? value : new P(function(resolve) {
				resolve(value);
			});
		}
		return new (P || (P = Promise))(function(resolve, reject) {
			function fulfilled(value) {
				try {
					step(generator.next(value));
				} catch (e) {
					reject(e);
				}
			}
			function rejected(value) {
				try {
					step(generator["throw"](value));
				} catch (e) {
					reject(e);
				}
			}
			function step(result) {
				result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
			}
			step((generator = generator.apply(thisArg, _arguments || [])).next());
		});
	};
	var __generator = this$2 && this$2.__generator || function(thisArg, body) {
		var _ = {
			label: 0,
			sent: function() {
				if (t[0] & 1) throw t[1];
				return t[1];
			},
			trys: [],
			ops: []
		}, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
		return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() {
			return this;
		}), g;
		function verb(n) {
			return function(v) {
				return step([n, v]);
			};
		}
		function step(op) {
			if (f) throw new TypeError("Generator is already executing.");
			while (g && (g = 0, op[0] && (_ = 0)), _) try {
				if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
				if (y = 0, t) op = [op[0] & 2, t.value];
				switch (op[0]) {
					case 0:
					case 1:
						t = op;
						break;
					case 4:
						_.label++;
						return {
							value: op[1],
							done: false
						};
					case 5:
						_.label++;
						y = op[1];
						op = [0];
						continue;
					case 7:
						op = _.ops.pop();
						_.trys.pop();
						continue;
					default:
						if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
							_ = 0;
							continue;
						}
						if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
							_.label = op[1];
							break;
						}
						if (op[0] === 6 && _.label < t[1]) {
							_.label = t[1];
							t = op;
							break;
						}
						if (t && _.label < t[2]) {
							_.label = t[2];
							_.ops.push(op);
							break;
						}
						if (t[2]) _.ops.pop();
						_.trys.pop();
						continue;
				}
				op = body.call(thisArg, _);
			} catch (e) {
				op = [6, e];
				y = 0;
			} finally {
				f = t = 0;
			}
			if (op[0] & 5) throw op[1];
			return {
				value: op[0] ? op[1] : void 0,
				done: true
			};
		}
	};
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.OSNotificationPermission = void 0;
	var NotificationReceivedEvent_1 = require_NotificationReceivedEvent();
	var OSNotificationPermission;
	(function(OSNotificationPermission) {
		OSNotificationPermission[OSNotificationPermission["NotDetermined"] = 0] = "NotDetermined";
		OSNotificationPermission[OSNotificationPermission["Denied"] = 1] = "Denied";
		OSNotificationPermission[OSNotificationPermission["Authorized"] = 2] = "Authorized";
		OSNotificationPermission[OSNotificationPermission["Provisional"] = 3] = "Provisional";
		OSNotificationPermission[OSNotificationPermission["Ephemeral"] = 4] = "Ephemeral";
	})(OSNotificationPermission || (exports.OSNotificationPermission = OSNotificationPermission = {}));
	exports.default = function() {
		function Notifications() {
			this._permissionObserverList = [];
			this._notificationClickedListeners = [];
			this._notificationWillDisplayListeners = [];
		}
		Notifications.prototype._processFunctionList = function(array, param) {
			for (var i = 0; i < array.length; i++) array[i](param);
		};
		/**
		* Sets initial permission value and adds observer for changes.
		* This internal method is kept to support the deprecated method {@link hasPermission}.
		*/
		Notifications.prototype._setPropertyAndObserver = function() {
			var _this = this;
			var getPermissionCallback = function(granted) {
				_this._permission = granted;
			};
			window.cordova.exec(getPermissionCallback, function() {}, "OneSignalPush", "getPermissionInternal");
			this.addEventListener("permissionChange", function(result) {
				_this._permission = result;
			});
		};
		/**
		* @deprecated This method is deprecated. It has been replaced by {@link getPermissionAsync}.
		*/
		Notifications.prototype.hasPermission = function() {
			return this._permission || false;
		};
		/**
		* Whether this app has push notification permission. Returns true if the user has accepted permissions,
		* or if the app has ephemeral or provisional permission.
		*/
		Notifications.prototype.getPermissionAsync = function() {
			return __awaiter(this, void 0, void 0, function() {
				return __generator(this, function(_a) {
					return [2, new Promise(function(resolve, reject) {
						window.cordova.exec(resolve, reject, "OneSignalPush", "getPermissionInternal");
					})];
				});
			});
		};
		/** iOS Only.
		* Returns the enum for the native permission of the device. It will be one of:
		* OSNotificationPermissionNotDetermined,
		* OSNotificationPermissionDenied,
		* OSNotificationPermissionAuthorized,
		* OSNotificationPermissionProvisional - only available in iOS 12,
		* OSNotificationPermissionEphemeral - only available in iOS 14
		*
		* @returns {Promise<OSNotificationPermission>}
		*
		* */
		Notifications.prototype.permissionNative = function() {
			return new Promise(function(resolve, reject) {
				window.cordova.exec(resolve, reject, "OneSignalPush", "permissionNative", []);
			});
		};
		/**
		* Prompt the user for permission to receive push notifications. This will display the native system prompt to request push notification permission.
		* Use the fallbackToSettings parameter to prompt to open the settings app if a user has already declined push permissions.
		*
		*
		* @param  {boolean} fallbackToSettings
		* @returns {Promise<boolean>}
		*/
		Notifications.prototype.requestPermission = function(fallbackToSettings) {
			var fallback = fallbackToSettings !== null && fallbackToSettings !== void 0 ? fallbackToSettings : false;
			return new Promise(function(resolve, reject) {
				window.cordova.exec(resolve, reject, "OneSignalPush", "requestPermission", [fallback]);
			});
		};
		/**
		* Whether attempting to request notification permission will show a prompt. Returns true if the device has not been prompted for push notification permission already.
		* @returns {Promise<boolean>}
		*/
		Notifications.prototype.canRequestPermission = function() {
			return new Promise(function(resolve, reject) {
				window.cordova.exec(resolve, reject, "OneSignalPush", "canRequestPermission", []);
			});
		};
		/**
		* iOS Only
		*/
		/**
		* Instead of having to prompt the user for permission to send them push notifications, your app can request provisional authorization.
		*
		* For more information: https://documentation.onesignal.com/docs/ios-customizations#provisional-push-notifications
		*
		* @param  {(response: boolean)=>void} handler
		* @returns void
		*/
		Notifications.prototype.registerForProvisionalAuthorization = function(handler) {
			window.cordova.exec(handler, function() {}, "OneSignalPush", "registerForProvisionalAuthorization", []);
		};
		/**
		* Add listeners for notification events.
		* @param event
		* @param listener
		* @returns
		*/
		Notifications.prototype.addEventListener = function(event, listener) {
			var _this = this;
			if (event === "click") {
				this._notificationClickedListeners.push(listener);
				var clickParsingHandler = function(json) {
					_this._processFunctionList(_this._notificationClickedListeners, json);
				};
				window.cordova.exec(clickParsingHandler, function() {}, "OneSignalPush", "addNotificationClickListener", []);
			} else if (event === "foregroundWillDisplay") {
				this._notificationWillDisplayListeners.push(listener);
				var foregroundParsingHandler = function(notification) {
					_this._notificationWillDisplayListeners.forEach(function(listener) {
						listener(new NotificationReceivedEvent_1.NotificationWillDisplayEvent(notification));
					});
					window.cordova.exec(function() {}, function() {}, "OneSignalPush", "proceedWithWillDisplay", [notification.notificationId]);
				};
				window.cordova.exec(foregroundParsingHandler, function() {}, "OneSignalPush", "addForegroundLifecycleListener", []);
			} else if (event === "permissionChange") {
				this._permissionObserverList.push(listener);
				var permissionCallBackProcessor = function(state) {
					_this._processFunctionList(_this._permissionObserverList, state);
				};
				window.cordova.exec(permissionCallBackProcessor, function() {}, "OneSignalPush", "addPermissionObserver", []);
			} else return;
		};
		/**
		* Remove listeners for notification events.
		* @param event
		* @param listener
		* @returns
		*/
		Notifications.prototype.removeEventListener = function(event, listener) {
			if (event === "click") {
				var index = this._notificationClickedListeners.indexOf(listener);
				if (index !== -1) this._notificationClickedListeners.splice(index, 1);
			} else if (event === "foregroundWillDisplay") {
				var index = this._notificationWillDisplayListeners.indexOf(listener);
				if (index !== -1) this._notificationWillDisplayListeners.splice(index, 1);
			} else if (event === "permissionChange") {
				var index = this._permissionObserverList.indexOf(listener);
				if (index !== -1) this._permissionObserverList.splice(index, 1);
			} else return;
		};
		/**
		* Removes all OneSignal notifications.
		* @returns void
		*/
		Notifications.prototype.clearAll = function() {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "clearAllNotifications", []);
		};
		/**
		* Android Only
		*/
		/**
		* Android only.
		* Cancels a single OneSignal notification based on its Android notification integer ID. Use instead of Android's [android.app.NotificationManager.cancel], otherwise the notification will be restored when your app is restarted.
		* @param  {number} id - notification id to cancel
		* @returns void
		*/
		Notifications.prototype.removeNotification = function(id) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "removeNotification", [id]);
		};
		/**
		* Android only.
		* Cancels a group of OneSignal notifications with the provided group key. Grouping notifications is a OneSignal concept, there is no [android.app.NotificationManager] equivalent.
		* @param  {string} id - notification group id to cancel
		* @returns void
		*/
		Notifications.prototype.removeGroupedNotifications = function(id) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "removeGroupedNotifications", [id]);
		};
		return Notifications;
	}();
}));
// node_modules/onesignal-cordova-plugin/dist/LiveActivitiesNamespace.js
var require_LiveActivitiesNamespace = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.default = function() {
		function LiveActivities() {}
		/**
		* Enter a live activity
		* @param  {string} activityId
		* @param  {string} token
		* @param  {Function} onSuccess
		* @param  {Function} onFailure
		* @returns void
		*/
		LiveActivities.prototype.enter = function(activityId, token, onSuccess, onFailure) {
			if (onSuccess == null) onSuccess = function() {};
			if (onFailure == null) onFailure = function() {};
			window.cordova.exec(onSuccess, onFailure, "OneSignalPush", "enterLiveActivity", [activityId, token]);
		};
		/**
		* Exit a live activity
		* @param  {string} activityId
		* @param  {Function} onSuccess
		* @param  {Function} onFailure
		* @returns void
		*/
		LiveActivities.prototype.exit = function(activityId, onSuccess, onFailure) {
			if (onSuccess == null) onSuccess = function() {};
			if (onFailure == null) onFailure = function() {};
			window.cordova.exec(onSuccess, onFailure, "OneSignalPush", "exitLiveActivity", [activityId]);
		};
		/**
		* Indicate this device is capable of receiving pushToStart live activities for the
		* `activityType`. The `activityType` **must** be the name of the struct conforming
		* to `ActivityAttributes` that will be used to start the live activity.
		*
		* Only applies to iOS
		*
		* @param {string} activityType: The name of the specific `ActivityAttributes` structure tied
		* to the live activity.
		* @param {string} token: The activity type's pushToStart token.
		*/
		LiveActivities.prototype.setPushToStartToken = function(activityType, token) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "setPushToStartToken", [activityType, token]);
		};
		/**
		* Indicate this device is no longer capable of receiving pushToStart live activities
		* for the `activityType`. The `activityType` **must** be the name of the struct conforming
		* to `ActivityAttributes` that will be used to start the live activity.
		*
		* Only applies to iOS
		*
		* @param {string} activityType: The name of the specific `ActivityAttributes` structure tied
		* to the live activity.
		*/
		LiveActivities.prototype.removePushToStartToken = function(activityType) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "removePushToStartToken", [activityType]);
		};
		/**
		* Enable the OneSignalSDK to setup the default`DefaultLiveActivityAttributes` structure,
		* which conforms to the `OneSignalLiveActivityAttributes`. When using this function, the
		* widget attributes are owned by the OneSignal SDK, which will allow the SDK to handle the
		* entire lifecycle of the live activity.  All that is needed from an app-perspective is to
		* create a Live Activity widget in a widget extension, with a `ActivityConfiguration` for
		* `DefaultLiveActivityAttributes`. This is most useful for users that (1) only have one Live
		* Activity widget and (2) are using a cross-platform framework and do not want to create the
		* cross-platform <-> iOS native bindings to manage ActivityKit.
		*
		* Only applies to iOS
		*
		* @param {LiveActivitySetupOptions} options: An optional structure to provide for more granular setup options.
		*/
		LiveActivities.prototype.setupDefault = function(options) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "setupDefaultLiveActivity", [options]);
		};
		/**
		* Start a new LiveActivity that is modelled by the default`DefaultLiveActivityAttributes`
		* structure. The `DefaultLiveActivityAttributes` is initialized with the dynamic `attributes`
		* and `content` passed in.
		*
		* Only applies to iOS
		*
		* @param {string} activityId: The activity identifier the live activity on this device will be started
		* and eligible to receive updates for.
		* @param {object} attributes: A dynamic type containing the static attributes passed into `DefaultLiveActivityAttributes`.
		* @param {object} content: A dynamic type containing the content attributes passed into `DefaultLiveActivityAttributes`.
		*/
		LiveActivities.prototype.startDefault = function(activityId, attributes, content) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "startDefaultLiveActivity", [
				activityId,
				attributes,
				content
			]);
		};
		return LiveActivities;
	}();
}));
// node_modules/onesignal-cordova-plugin/dist/index.js
var require_dist = /* @__PURE__ */ __commonJSMin(((exports, module, this$1) => {
	/**
	* Modified MIT License
	*
	* Copyright 2019 OneSignal
	*
	* Permission is hereby granted, free of charge, to any person obtaining a copy
	* of this software and associated documentation files (the "Software"), to deal
	* in the Software without restriction, including without limitation the rights
	* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
	* copies of the Software, and to permit persons to whom the Software is
	* furnished to do so, subject to the following conditions:
	*
	* 1. The above copyright notice and this permission notice shall be included in
	* all copies or substantial portions of the Software.
	*
	* 2. All copies of substantial portions of the Software may only be used in connection
	* with services provided by OneSignal.
	*
	* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
	* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
	* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
	* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
	* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
	* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
	* THE SOFTWARE.
	*/
	var __importDefault = this$1 && this$1.__importDefault || function(mod) {
		return mod && mod.__esModule ? mod : { "default": mod };
	};
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.NotificationWillDisplayEvent = exports.OSNotificationPermission = exports.OSNotification = exports.LogLevel = exports.OneSignalPlugin = void 0;
	var UserNamespace_1 = __importDefault(require_UserNamespace());
	var DebugNamespace_1 = __importDefault(require_DebugNamespace());
	var SessionNamespace_1 = __importDefault(require_SessionNamespace());
	var LocationNamespace_1 = __importDefault(require_LocationNamespace());
	var InAppMessagesNamespace_1 = __importDefault(require_InAppMessagesNamespace());
	var NotificationsNamespace_1 = __importDefault(require_NotificationsNamespace());
	var LiveActivitiesNamespace_1 = __importDefault(require_LiveActivitiesNamespace());
	var OneSignalPlugin = function() {
		function OneSignalPlugin() {
			this.User = new UserNamespace_1.default();
			this.Debug = new DebugNamespace_1.default();
			this.Session = new SessionNamespace_1.default();
			this.Location = new LocationNamespace_1.default();
			this.InAppMessages = new InAppMessagesNamespace_1.default();
			this.Notifications = new NotificationsNamespace_1.default();
			this.LiveActivities = new LiveActivitiesNamespace_1.default();
			this._appID = "";
		}
		/**
		* Initializes the OneSignal SDK. This should be called during startup of the application.
		* @param  {string} appId
		* @returns void
		*/
		OneSignalPlugin.prototype.initialize = function(appId) {
			var _this = this;
			this._appID = appId;
			var observerCallback = function() {
				_this.User.pushSubscription._setPropertiesAndObserver();
				_this.Notifications._setPropertyAndObserver();
			};
			window.cordova.exec(observerCallback, function() {}, "OneSignalPush", "init", [this._appID]);
		};
		/**
		* Login to OneSignal under the user identified by the [externalId] provided. The act of logging a user into the OneSignal SDK will switch the [user] context to that specific user.
		* @param  {string} externalId
		* @returns void
		*/
		OneSignalPlugin.prototype.login = function(externalId) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "login", [externalId]);
		};
		/**
		* Logout the user previously logged in via [login]. The [user] property now references a new device-scoped user.
		* @param  {string} externalId
		* @returns void
		*/
		OneSignalPlugin.prototype.logout = function() {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "logout");
		};
		/**
		* Determines whether a user must consent to privacy prior to their user data being sent up to OneSignal. This should be set to true prior to the invocation of initialization to ensure compliance.
		* @param  {boolean} required
		* @returns void
		*/
		OneSignalPlugin.prototype.setConsentRequired = function(required) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "setPrivacyConsentRequired", [required]);
		};
		/**
		* Indicates whether privacy consent has been granted. This field is only relevant when the application has opted into data privacy protections.
		* @param  {boolean} granted
		* @returns void
		*/
		OneSignalPlugin.prototype.setConsentGiven = function(granted) {
			window.cordova.exec(function() {}, function() {}, "OneSignalPush", "setPrivacyConsentGiven", [granted]);
		};
		return OneSignalPlugin;
	}();
	exports.OneSignalPlugin = OneSignalPlugin;
	var OneSignal = new OneSignalPlugin();
	if (!window.plugins) window.plugins = {};
	if (!window.plugins.OneSignal) window.plugins.OneSignal = OneSignal;
	var DebugNamespace_2 = require_DebugNamespace();
	Object.defineProperty(exports, "LogLevel", {
		enumerable: true,
		get: function() {
			return DebugNamespace_2.LogLevel;
		}
	});
	var OSNotification_1 = require_OSNotification();
	Object.defineProperty(exports, "OSNotification", {
		enumerable: true,
		get: function() {
			return OSNotification_1.OSNotification;
		}
	});
	var NotificationsNamespace_2 = require_NotificationsNamespace();
	Object.defineProperty(exports, "OSNotificationPermission", {
		enumerable: true,
		get: function() {
			return NotificationsNamespace_2.OSNotificationPermission;
		}
	});
	var NotificationReceivedEvent_1 = require_NotificationReceivedEvent();
	Object.defineProperty(exports, "NotificationWillDisplayEvent", {
		enumerable: true,
		get: function() {
			return NotificationReceivedEvent_1.NotificationWillDisplayEvent;
		}
	});
	exports.default = OneSignal;
}));
export default require_dist();
