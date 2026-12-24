__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"LastFetchStatus",{enumerable:!0,get:function(){return u.LastFetchStatus}}),Object.defineProperty(_e,"ValueSource",{enumerable:!0,get:function(){return u.ValueSource}}),Object.defineProperty(_e,"SDK_VERSION",{enumerable:!0,get:function(){return b}}),_e.getRemoteConfig=function(e,t){return(0,n.getOrCreateModularInstance)(_,p,e)},_e.activate=function(e){return e.activate()},_e.ensureInitialized=function(e){return e.ensureInitialized()},_e.fetchAndActivate=function(e){return e.fetchAndActivate()},_e.fetchConfig=function(e){return e.fetch()},_e.getAll=function(e){return e.getAll()},_e.getBoolean=function(e,t){return e.getBoolean(t)},_e.getNumber=function(e,t){return e.getNumber(t)},_e.getString=function(e,t){return e.getString(t)},_e.getValue=function(e,t){return e.getValue(t)},_e.setLogLevel=function(e,t){},_e.isSupported=function(){return Promise.resolve(!0)},_e.reset=function(e){return e.reset()},_e.setDefaultsFromResource=function(e,t){return e.setDefaultsFromResource(t)},_e.onConfigUpdate=function(e,t){return e.onConfigUpdate(t)},_e.setCustomSignals=async function(e,t){for(const[e,n]of Object.entries(t))if('string'!=typeof n&&'number'!=typeof n&&null!==n)throw new Error(`firebase.remoteConfig().setCustomSignals(): Invalid type for custom signal '${e}': ${typeof n}. Expected 'string', 'number', or 'null'.`);return e._promiseWithConstants(e.native.setCustomSignals(t))};var t=r(d[0]),n=r(d[1]),s=e(r(d[2])),o=e(r(d[3])),u=r(d[4]),l=r(d[5]),c=e(r(d[6]));r(d[7]);const h='remoteConfig',f='NativeRNFBTurboConfig';function v(e){return'success'===e.resultType}class _ extends n.FirebaseModule{constructor(e,t,n){super(e,t,n),this._settings={fetchTimeoutMillis:6e4,minimumFetchIntervalMillis:432e5},this._lastFetchTime=-1,this._lastFetchStatus='no_fetch_yet',this._values={},this._configUpdateListenerCount=0,this._nativeMutationQueue=Promise.resolve()}get defaultConfig(){const e={};return Object.keys(this._values).forEach(t=>{const n=this._values[t];n&&(e[t]=n.value)}),e}set defaultConfig(e){if(!(0,t.isObject)(e))throw new Error("firebase.remoteConfig().defaultConfig: 'defaults' must be an object.");const n=Object.fromEntries(Object.entries(this._values).filter(([,e])=>'default'!==e?.source));this._values=Object.freeze({...Object.fromEntries(Object.entries(e).map(([e,t])=>[e,{value:t,source:'default'}])),...n}),this.setDefaults(e,!0)}get settings(){return{minimumFetchIntervalMillis:this._settings.minimumFetchIntervalMillis,fetchTimeoutMillis:this._settings.fetchTimeoutMillis,fetchTimeMillis:this._settings.fetchTimeoutMillis}}set settings(e){this._settings={minimumFetchIntervalMillis:e.minimumFetchIntervalMillis??this._settings.minimumFetchIntervalMillis,fetchTimeoutMillis:('fetchTimeoutMillis'in e?e.fetchTimeoutMillis:void 0)??('fetchTimeMillis'in e?e.fetchTimeMillis:void 0)??this._settings.fetchTimeoutMillis},this.setConfigSettings(e,!0)}getValue(e){if(!(0,t.isString)(e))throw new Error("firebase.remoteConfig().getValue(): 'key' must be a string value.");if(void 0===this._values||!(0,t.hasOwnProperty)(this._values,e))return new o.default({value:'',source:'static'});const n=this._values[e];return new o.default({value:`${n.value}`,source:n.source})}getBoolean(e){return this.getValue(e).asBoolean()}getNumber(e){return this.getValue(e).asNumber()}getString(e){return this.getValue(e).asString()}getAll(){const e={};return Object.keys(this._values).forEach(t=>{e[t]=this.getValue(t)}),e}get fetchTimeMillis(){return this._lastFetchTime}get lastFetchStatus(){return this._lastFetchStatus}reset(){return t.isIOS?Promise.resolve():this._enqueueNativeMutation(()=>this._promiseWithConstants(this.native.reset()))}setConfigSettings(e,n=!1){const s={fetchTimeout:this._settings.fetchTimeoutMillis/1e3,minimumFetchInterval:this._settings.minimumFetchIntervalMillis/1e3},o=n?'settings':'setConfigSettings';if(!(0,t.isObject)(e))throw new Error(`firebase.remoteConfig().${o}(*): settings must set an object.`);if((0,t.hasOwnProperty)(e,'minimumFetchIntervalMillis')){if(!(0,t.isNumber)(e.minimumFetchIntervalMillis))throw new Error(`firebase.remoteConfig().${o}(): 'settings.minimumFetchIntervalMillis' must be a number type in milliseconds.`);s.minimumFetchInterval=e.minimumFetchIntervalMillis/1e3}if((0,t.hasOwnProperty)(e,'fetchTimeMillis')){if(!(0,t.isNumber)(e.fetchTimeMillis))throw new Error(`firebase.remoteConfig().${o}(): 'settings.fetchTimeMillis' must be a number type in milliseconds.`);s.fetchTimeout=e.fetchTimeMillis/1e3}else if((0,t.hasOwnProperty)(e,'fetchTimeoutMillis')){if(!(0,t.isNumber)(e.fetchTimeoutMillis))throw new Error(`firebase.remoteConfig().${o}(): 'settings.fetchTimeoutMillis' must be a number type in milliseconds.`);s.fetchTimeout=e.fetchTimeoutMillis/1e3}const u={fetchTimeoutMillis:1e3*s.fetchTimeout,minimumFetchIntervalMillis:1e3*s.minimumFetchInterval};return this._settings=u,this._enqueueNativeMutation(()=>this.native.setConfigSettings(s).then(({result:e,constants:t})=>(this._updateFromConstants({...t,fetchTimeout:void 0,minimumFetchInterval:void 0}),e)))}activate(){return this._nativeMutationQueue.then(()=>this._promiseWithConstants(this.native.activate()))}fetch(e){if(!(0,t.isUndefined)(e)&&!(0,t.isNumber)(e))throw new Error("firebase.remoteConfig().fetch(): 'expirationDurationSeconds' must be a number value.");return this._nativeMutationQueue.then(()=>this._promiseWithConstants(this.native.fetch(void 0!==e?e:-1)))}fetchAndActivate(){return this._nativeMutationQueue.then(()=>this._promiseWithConstants(this.native.fetchAndActivate()))}ensureInitialized(){return this._nativeMutationQueue.then(()=>this._promiseWithConstants(this.native.ensureInitialized()))}setDefaults(e,n=!1){const s=n?'defaultConfig':'setDefaults';if(!(0,t.isObject)(e))throw new Error(`firebase.remoteConfig().${s}(): 'defaults' must be an object.`);return this._enqueueNativeMutation(()=>this._promiseWithConstants(this.native.setDefaults(e)))}setDefaultsFromResource(e){if(!(0,t.isString)(e))throw new Error("firebase.remoteConfig().setDefaultsFromResource(): 'resourceName' must be a string value.");return this._enqueueNativeMutation(()=>this._promiseWithConstants(this.native.setDefaultsFromResource(e)))}onConfigUpdate(e){if(!(0,t.isObject)(e)||!(0,t.isFunction)(e.next)||!(0,t.isFunction)(e.error))throw new Error("'observer' expected an object with 'next' and 'error' functions.");let n=!1;const o=this.emitter.addListener(this.eventNameForApp('on_config_updated'),t=>{var n,o;v(t)?e.next((n=t.updatedKeys,{getUpdatedKeys:()=>new Set(n)})):e.error((o=t,s.default.fromEvent(o,h)))});return 0===this._configUpdateListenerCount&&this.native.onConfigUpdated(),this._configUpdateListenerCount++,()=>{n||(n=!0,o.remove(),this._configUpdateListenerCount--,0===this._configUpdateListenerCount&&this.native.removeConfigUpdateRegistration())}}onConfigUpdated(e){const n=(0,t.parseListenerOrObserver)(e);let s=!1;const o=this.emitter.addListener(this.eventNameForApp('on_config_updated'),e=>{v(e)?n({updatedKeys:e.updatedKeys},void 0):n(void 0,{code:e.code,message:e.message,nativeErrorMessage:e.nativeErrorMessage})});return 0===this._configUpdateListenerCount&&this.native.onConfigUpdated(),this._configUpdateListenerCount++,()=>{s||(s=!0,o.remove(),this._configUpdateListenerCount--,0===this._configUpdateListenerCount&&this.native.removeConfigUpdateRegistration())}}_updateFromConstants(e){void 0!==e.lastFetchTime&&(this._lastFetchTime=e.lastFetchTime),void 0!==e.lastFetchStatus&&(this._lastFetchStatus=e.lastFetchStatus),void 0!==e.fetchTimeout&&void 0!==e.minimumFetchInterval&&(this._settings={fetchTimeoutMillis:1e3*e.fetchTimeout,minimumFetchIntervalMillis:1e3*e.minimumFetchInterval}),void 0!==e.values&&(this._values=Object.freeze(e.values))}_promiseWithConstants(e){return e.then(({result:e,constants:t})=>(this._updateFromConstants(t),e))}_enqueueNativeMutation(e){const t=this._nativeMutationQueue.then(e,e);return this._nativeMutationQueue=t.then(()=>{},()=>{}),t}}const p={namespace:h,nativeModuleName:f,nativeEvents:['on_config_updated'],hasMultiAppSupport:!0,hasCustomUrlOrRegionSupport:!1,turboModule:!0},b=l.version;(0,n.setReactNativeModule)(f,c.default)},1355,[1245,1254,1258,1356,1357,1358,1359,1364]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"default",{enumerable:!0,get:function(){return s}});const t=['1','true','t','yes','y','on'];class s{constructor({value:t,source:s}){this._value=t,this._source=s}asBoolean(){return'static'!==this._source&&t.includes(this._value.toLowerCase())}asNumber(){if('static'===this._source)return 0;const t=Number(this._value);return Number.isNaN(t)?0:t}asString(){return this._value}getSource(){return this._source}}},1356,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"LastFetchStatus",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"ValueSource",{enumerable:!0,get:function(){return u}});const t={SUCCESS:'success',FAILURE:'failure',THROTTLED:'throttled',NO_FETCH_YET:'no_fetch_yet'},u={REMOTE:'remote',DEFAULT:'default',STATIC:'static'}},1357,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"version",{enumerable:!0,get:function(){return t}});const t='27.1.1'},1358,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"default",{enumerable:!0,get:function(){return p}}),r(d[0]);var t=r(d[1]),n=r(d[2]);const s={minimumFetchIntervalMillis:432e5,fetchTimeoutMillis:6e4},c={},o={},u={};function l(){const n=globalThis.navigator;n&&!('onLine'in n)&&Object.isExtensible(n)&&Object.defineProperty(n,'onLine',{configurable:!0,value:!0,writable:!0}),(0,t.makeIDBAvailable)()}function f(n,u={}){l();const f={...c[n]??s,...u},h=o[n]??{},v=(0,t.getApp)(n),p=(0,t.getRemoteConfig)(v);return Object.assign(p.settings,f),p.defaultConfig=h,p}function h(t){switch(t){case'success':case'failure':case'no_fetch_yet':case'throttled':return t;case'no-fetch-yet':default:return'no_fetch_yet';case'throttle':return'throttled'}}function v(n,s){const c=(0,t.getAll)(n),o={};for(const t in c){const n=c[t];n&&(o[t]={source:n.getSource(),value:n.asString()})}return{result:s,constants:{values:o,lastFetchTime:-1===n.fetchTimeMillis?0:n.fetchTimeMillis,lastFetchStatus:h(n.lastFetchStatus),minimumFetchInterval:n.settings.minimumFetchIntervalMillis?n.settings.minimumFetchIntervalMillis/1e3:43200,fetchTimeout:n.settings.fetchTimeoutMillis?n.settings.fetchTimeoutMillis/1e3:60}}}var p={activate:s=>(0,n.guard)(async()=>{const n=f(s);return v(n,await(0,t.activate)(n))}),setConfigSettings:(t,s)=>(0,n.guard)(async()=>{const n={minimumFetchIntervalMillis:1e3*s.minimumFetchInterval,fetchTimeoutMillis:1e3*s.fetchTimeout};c[t]=n;return v(f(t,n),void 0)}),fetch:(s,c)=>(0,n.guard)(async()=>{const n={};-1!==c&&(n.minimumFetchIntervalMillis=1e3*c);const o=f(s,n);return await(0,t.fetchConfig)(o),v(o,void 0)}),fetchAndActivate:s=>(0,n.guard)(async()=>{const n=f(s);return v(n,await(0,t.fetchAndActivate)(n))}),ensureInitialized:s=>(0,n.guard)(async()=>{const n=f(s);return await(0,t.ensureInitialized)(n),v(n,void 0)}),setDefaults:(t,s)=>(0,n.guard)(async()=>{o[t]=s;return v(f(t),null)}),setCustomSignals:(s,c)=>(0,n.guard)(async()=>{const n=f(s);return await(0,t.setCustomSignals)(n,c),v(n,void 0)}),onConfigUpdated(s){if(u[s])return;const c=f(s),o={next(t){(0,n.emitEvent)('on_config_updated',{appName:s,resultType:'success',updatedKeys:Array.from(t.getUpdatedKeys())})},error(t){(0,n.emitEvent)('on_config_updated',{appName:s,event:(0,n.getWebError)(t)})},complete(){}};u[s]=(0,t.onConfigUpdate)(c,o)},removeConfigUpdateRegistration(t){const n=u[t];n&&(n(),delete u[t])}}},1359,[1360,1361,1286]);
__d(function(g,r,i,a,m,e,d){},1360,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"getApp",{enumerable:!0,get:function(){return t.getApp}}),Object.defineProperty(e,"makeIDBAvailable",{enumerable:!0,get:function(){return u.makeIDBAvailable}});var t=r(d[0]),n=r(d[1]);Object.keys(n).forEach(function(t){'default'===t||Object.prototype.hasOwnProperty.call(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:function(){return n[t]}})});var u=r(d[2])},1361,[1903,1901,1291]);
__d(function(g,r,i,a,m,e,d){},1364,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0});var t=r(d[0]);Object.keys(t).forEach(function(n){'default'===n||Object.prototype.hasOwnProperty.call(e,n)||Object.defineProperty(e,n,{enumerable:!0,get:function(){return t[n]}})})},1901,[1902]);
__d(function(g,r,_i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"activate",{enumerable:!0,get:function(){return _}}),Object.defineProperty(_e,"ensureInitialized",{enumerable:!0,get:function(){return E}}),Object.defineProperty(_e,"fetchAndActivate",{enumerable:!0,get:function(){return ie}}),Object.defineProperty(_e,"fetchConfig",{enumerable:!0,get:function(){return M}}),Object.defineProperty(_e,"getAll",{enumerable:!0,get:function(){return S}}),Object.defineProperty(_e,"getBoolean",{enumerable:!0,get:function(){return I}}),Object.defineProperty(_e,"getNumber",{enumerable:!0,get:function(){return T}}),Object.defineProperty(_e,"getRemoteConfig",{enumerable:!0,get:function(){return C}}),Object.defineProperty(_e,"getString",{enumerable:!0,get:function(){return k}}),Object.defineProperty(_e,"getValue",{enumerable:!0,get:function(){return R}}),Object.defineProperty(_e,"isSupported",{enumerable:!0,get:function(){return ae}}),Object.defineProperty(_e,"onConfigUpdate",{enumerable:!0,get:function(){return P}}),Object.defineProperty(_e,"setCustomSignals",{enumerable:!0,get:function(){return x}}),Object.defineProperty(_e,"setLogLevel",{enumerable:!0,get:function(){return F}});var e=r(d[0]),t=r(d[1]),s=r(d[2]),i=r(d[3]);r(d[4]);const n="@firebase/remote-config",o="0.9.3";
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class c{constructor(){this.listeners=[]}addEventListener(e){this.listeners.push(e)}abort(){this.listeners.forEach(e=>e())}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const l='remote-config',h=250,u=500,f={"already-initialized":'Remote Config already initialized',"registration-window":'Undefined window object. This SDK only supports usage in a browser environment.',"registration-project-id":'Undefined project identifier. Check Firebase app initialization.',"registration-api-key":'Undefined API key. Check Firebase app initialization.',"registration-app-id":'Undefined app identifier. Check Firebase app initialization.',"storage-open":'Error thrown when opening storage. Original error: {$originalErrorMessage}.',"storage-get":'Error thrown when reading from storage. Original error: {$originalErrorMessage}.',"storage-set":'Error thrown when writing to storage. Original error: {$originalErrorMessage}.',"storage-delete":'Error thrown when deleting from storage. Original error: {$originalErrorMessage}.',"fetch-client-network":"Fetch client failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-timeout":"The config fetch request timed out.  Configure timeout using \"fetchTimeoutMillis\" SDK setting.","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Configure timeout using \"fetchTimeoutMillis\" SDK setting. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","fetch-client-parse":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status":'Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.',"indexed-db-unavailable":'Indexed DB is not supported by current browser',"custom-signal-max-allowed-signals":'Setting more than {$maxSignals} custom signals is not supported.',"stream-error":'The stream was not able to connect to the backend: {$originalErrorMessage}.',"realtime-unavailable":'The Realtime service is unavailable: {$originalErrorMessage}',"update-message-invalid":'The stream invalidation message was unparsable: {$originalErrorMessage}',"update-not-fetched":'Unable to fetch the latest config: {$originalErrorMessage}',"analytics-unavailable":'Connection to Firebase Analytics failed: {$originalErrorMessage}'},p=new t.ErrorFactory('remoteconfig','Remote Config',f);function b(e,s){return e instanceof t.FirebaseError&&-1!==e.code.indexOf(s)}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const v=['1','true','t','yes','y','on'];class w{constructor(e,t=""){this._source=e,this._value=t}asString(){return this._value}asBoolean(){return'static'!==this._source&&v.indexOf(this._value.toLowerCase())>=0}asNumber(){if('static'===this._source)return 0;let e=Number(this._value);return isNaN(e)&&(e=0),e}getSource(){return this._source}}class y{constructor(e){this.storage=e._storage,this.logger=e._logger,this.analyticsProvider=e._analyticsProvider}async updateActiveExperiments(e){const t=await this.storage.getActiveExperiments()||new Set,s=this.createExperimentInfoMap(e);return this.addActiveExperiments(s),this.removeInactiveExperiments(t,s),this.storage.setActiveExperiments(new Set(s.keys()))}createExperimentInfoMap(e){const t=new Map;for(const s of e)t.set(s.experimentId,s);return t}addActiveExperiments(e){const t={};for(const[s,i]of e.entries())t[`firebase${s}`]=i.variantId;this.addExperimentToAnalytics(t)}removeInactiveExperiments(e,t){const s={};for(const i of e)t.has(i)||(s[`firebase${i}`]=null);this.addExperimentToAnalytics(s)}addExperimentToAnalytics(e){if(0!==Object.keys(e).length)try{const t=this.analyticsProvider.getImmediate({optional:!0});t?(t.setUserProperties(e),t.logEvent("set_firebase_experiment_state")):this.logger.warn("Analytics import failed. Verify if you have imported Firebase Analytics in your app code.")}catch(e){throw p.create("analytics-unavailable",{originalErrorMessage:e?.message})}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function C(s=(0,e.getApp)(),i={}){s=(0,t.getModularInstance)(s);const n=(0,e._getProvider)(s,l);if(n.isInitialized()){const e=n.getOptions();if((0,t.deepEqual)(e,i))return n.getImmediate();throw p.create("already-initialized")}n.initialize({options:i});const o=n.getImmediate();return i.initialFetchResponse&&(o._initializePromise=Promise.all([o._storage.setLastSuccessfulFetchResponse(i.initialFetchResponse),o._storage.setActiveConfigEtag(i.initialFetchResponse?.eTag||''),o._storage.setActiveConfigTemplateVersion(i.initialFetchResponse.templateVersion||0),o._storageCache.setLastSuccessfulFetchTimestampMillis(Date.now()),o._storageCache.setLastFetchStatus('success'),o._storageCache.setActiveConfig(i.initialFetchResponse?.config||{})]).then(),o._isInitializationComplete=!0),o}async function _(e){const s=(0,t.getModularInstance)(e),[i,n]=await Promise.all([s._storage.getLastSuccessfulFetchResponse(),s._storage.getActiveConfigEtag()]);if(!(i&&i.config&&i.eTag&&i.templateVersion&&i.eTag!==n))return!1;const o=new y(s).updateActiveExperiments(i.experiments||[]);return await Promise.all([s._storageCache.setActiveConfig(i.config),s._storage.setActiveConfigEtag(i.eTag),s._storage.setActiveConfigTemplateVersion(i.templateVersion),o]),!0}function E(e){const s=(0,t.getModularInstance)(e);return s._initializePromise||(s._initializePromise=s._storageCache.loadFromStorage().then(()=>{s._isInitializationComplete=!0})),s._initializePromise}async function M(e){const s=(0,t.getModularInstance)(e),i=new c;setTimeout(async()=>{i.abort()},s.settings.fetchTimeoutMillis);const n=s._storageCache.getCustomSignals();n&&s._logger.debug(`Fetching config with custom signals: ${JSON.stringify(n)}`);try{await s._client.fetch({cacheMaxAgeMillis:s.settings.minimumFetchIntervalMillis,signal:i,customSignals:n}),await s._storageCache.setLastFetchStatus('success')}catch(e){const t=b(e,"fetch-throttle")?'throttle':'failure';throw await s._storageCache.setLastFetchStatus(t),e}}function S(e){const s=(0,t.getModularInstance)(e);return A(s._storageCache.getActiveConfig(),s.defaultConfig).reduce((t,s)=>(t[s]=R(e,s),t),{})}function I(e,s){return R((0,t.getModularInstance)(e),s).asBoolean()}function T(e,s){return R((0,t.getModularInstance)(e),s).asNumber()}function k(e,s){return R((0,t.getModularInstance)(e),s).asString()}function R(e,s){const i=(0,t.getModularInstance)(e);i._isInitializationComplete||i._logger.debug(`A value was requested for key "${s}" before SDK initialization completed. Await on ensureInitialized if the intent was to get a previously activated value.`);const n=i._storageCache.getActiveConfig();return n&&void 0!==n[s]?new w('remote',n[s]):i.defaultConfig&&void 0!==i.defaultConfig[s]?new w('default',String(i.defaultConfig[s])):(i._logger.debug(`Returning static value for key "${s}". Define a default or remote value if this is unintentional.`),new w('static'))}function F(e,s){const n=(0,t.getModularInstance)(e);switch(s){case'debug':n._logger.logLevel=i.LogLevel.DEBUG;break;case'silent':n._logger.logLevel=i.LogLevel.SILENT;break;default:n._logger.logLevel=i.LogLevel.ERROR}}function A(e={},t={}){return Object.keys({...e,...t})}async function x(e,s){const i=(0,t.getModularInstance)(e);if(0!==Object.keys(s).length){for(const e in s){if(e.length>h)return void i._logger.error(`Custom signal key ${e} is too long, max allowed length is ${h}.`);const t=s[e];if('string'==typeof t&&t.length>u)return void i._logger.error(`Value supplied for custom signal ${e} is too long, max allowed length is ${u}.`)}try{await i._storageCache.setCustomSignals(s)}catch(e){i._logger.error(`Error encountered while setting custom signals: ${e}`)}}}function P(e,s){const i=(0,t.getModularInstance)(e);return i._realtimeHandler.addObserver(s),()=>{i._realtimeHandler.removeObserver(s)}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class L{constructor(e,t,s,i){this.client=e,this.storage=t,this.storageCache=s,this.logger=i}isCachedDataFresh(e,t){if(!t)return this.logger.debug('Config fetch cache check. Cache unpopulated.'),!1;const s=Date.now()-t,i=s<=e;return this.logger.debug(`Config fetch cache check. Cache age millis: ${s}. Cache max age millis (minimumFetchIntervalMillis setting): ${e}. Is cache hit: ${i}.`),i}async fetch(e){const[t,s]=await Promise.all([this.storage.getLastSuccessfulFetchTimestampMillis(),this.storage.getLastSuccessfulFetchResponse()]);if(s&&this.isCachedDataFresh(e.cacheMaxAgeMillis,t))return s;e.eTag=s&&s.eTag;const i=await this.client.fetch(e),n=[this.storageCache.setLastSuccessfulFetchTimestampMillis(Date.now())];return 200===i.status&&n.push(this.storage.setLastSuccessfulFetchResponse(i)),await Promise.all(n),i}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function O(e=navigator){return e.languages&&e.languages[0]||e.language}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class D{constructor(e,t,s,i,n,o){this.firebaseInstallations=e,this.sdkVersion=t,this.namespace=s,this.projectId=i,this.apiKey=n,this.appId=o}async fetch(e){const[t,s]=await Promise.all([this.firebaseInstallations.getId(),this.firebaseInstallations.getToken()]),i=`${window.FIREBASE_REMOTE_CONFIG_URL_BASE||'https://firebaseremoteconfig.googleapis.com'}/v1/projects/${this.projectId}/namespaces/${this.namespace}:fetch?key=${this.apiKey}`,n={'Content-Type':'application/json','Content-Encoding':'gzip','If-None-Match':e.eTag||'*'},o={sdk_version:this.sdkVersion,app_instance_id:t,app_instance_id_token:s,app_id:this.appId,language_code:O(),custom_signals:e.customSignals},c={method:'POST',headers:n,body:JSON.stringify(o)},l=fetch(i,c),h=new Promise((t,s)=>{e.signal.addEventListener(()=>{const e=new Error('The operation was aborted.');e.name='AbortError',s(e)})});let u;try{await Promise.race([l,h]),u=await l}catch(e){let t="fetch-client-network";throw'AbortError'===e?.name&&(t="fetch-timeout"),p.create(t,{originalErrorMessage:e?.message})}let f=u.status;const b=u.headers.get('ETag')||void 0;let v,w,y,C,_;if(200===u.status){let e;try{e=await u.json()}catch(e){throw p.create("fetch-client-parse",{originalErrorMessage:e?.message})}v=e.entries,w=e.state,y=e.templateVersion,C=e.experimentDescriptions,_=e.rolloutMetadata}if('INSTANCE_STATE_UNSPECIFIED'===w?f=500:'NO_CHANGE'===w?f=304:'NO_TEMPLATE'!==w&&'EMPTY_CONFIG'!==w||(v={},C=[],_=[]),304!==f&&200!==f)throw p.create("fetch-status",{httpStatus:f});return{status:f,eTag:b,config:v,templateVersion:y,experiments:C,rollouts:_}}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function B(e,t){return new Promise((s,i)=>{const n=Math.max(t-Date.now(),0),o=setTimeout(s,n);e.addEventListener(()=>{clearTimeout(o),i(p.create("fetch-throttle",{throttleEndTimeMillis:t}))})})}function j(e){if(!(e instanceof t.FirebaseError&&e.customData))return!1;const s=Number(e.customData.httpStatus);return 429===s||500===s||503===s||504===s}class N{constructor(e,t){this.client=e,this.storage=t}async fetch(e){const t=await this.storage.getThrottleMetadata()||{backoffCount:0,throttleEndTimeMillis:Date.now()};return this.attemptFetch(e,t)}async attemptFetch(e,{throttleEndTimeMillis:s,backoffCount:i}){await B(e.signal,s);try{const t=await this.client.fetch(e);return await this.storage.deleteThrottleMetadata(),t}catch(s){if(!j(s))throw s;const n={throttleEndTimeMillis:Date.now()+(0,t.calculateBackoffMillis)(i),backoffCount:i+1};return await this.storage.setThrottleMetadata(n),this.attemptFetch(e,n)}}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ${get fetchTimeMillis(){return this._storageCache.getLastSuccessfulFetchTimestampMillis()||-1}get lastFetchStatus(){return this._storageCache.getLastFetchStatus()||'no-fetch-yet'}constructor(e,t,s,i,n,o,c){this.app=e,this._client=t,this._storageCache=s,this._storage=i,this._logger=n,this._realtimeHandler=o,this._analyticsProvider=c,this._isInitializationComplete=!1,this.settings={fetchTimeoutMillis:6e4,minimumFetchIntervalMillis:432e5},this.defaultConfig={}}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function V(e,t){const s=e.target.error||void 0;return p.create(t,{originalErrorMessage:s&&s?.message})}const H='app_namespace_store';function z(){return new Promise((e,t)=>{try{const s=indexedDB.open("firebase_remote_config",1);s.onerror=e=>{t(V(e,"storage-open"))},s.onsuccess=t=>{e(t.target.result)},s.onupgradeneeded=e=>{const t=e.target.result;if(0===e.oldVersion)t.createObjectStore(H,{keyPath:'compositeKey'})}}catch(e){t(p.create("storage-open",{originalErrorMessage:e?.message}))}})}class U{getLastFetchStatus(){return this.get('last_fetch_status')}setLastFetchStatus(e){return this.set('last_fetch_status',e)}getLastSuccessfulFetchTimestampMillis(){return this.get('last_successful_fetch_timestamp_millis')}setLastSuccessfulFetchTimestampMillis(e){return this.set('last_successful_fetch_timestamp_millis',e)}getLastSuccessfulFetchResponse(){return this.get('last_successful_fetch_response')}setLastSuccessfulFetchResponse(e){return this.set('last_successful_fetch_response',e)}getActiveConfig(){return this.get('active_config')}setActiveConfig(e){return this.set('active_config',e)}getActiveConfigEtag(){return this.get('active_config_etag')}setActiveConfigEtag(e){return this.set('active_config_etag',e)}getActiveExperiments(){return this.get('active_experiments')}setActiveExperiments(e){return this.set('active_experiments',e)}getThrottleMetadata(){return this.get('throttle_metadata')}setThrottleMetadata(e){return this.set('throttle_metadata',e)}deleteThrottleMetadata(){return this.delete('throttle_metadata')}getCustomSignals(){return this.get('custom_signals')}getRealtimeBackoffMetadata(){return this.get('realtime_backoff_metadata')}setRealtimeBackoffMetadata(e){return this.set('realtime_backoff_metadata',e)}getActiveConfigTemplateVersion(){return this.get('last_known_template_version')}setActiveConfigTemplateVersion(e){return this.set('last_known_template_version',e)}}class K extends U{constructor(e,t,s,i=z()){super(),this.appId=e,this.appName=t,this.namespace=s,this.openDbPromise=i}async setCustomSignals(e){const t=(await this.openDbPromise).transaction([H],'readwrite'),s=q(e,await this.getWithTransaction('custom_signals',t)||{});return await this.setWithTransaction('custom_signals',s,t),s}async getWithTransaction(e,t){return new Promise((s,i)=>{const n=t.objectStore(H),o=this.createCompositeKey(e);try{const e=n.get(o);e.onerror=e=>{i(V(e,"storage-get"))},e.onsuccess=e=>{const t=e.target.result;s(t?t.value:void 0)}}catch(e){i(p.create("storage-get",{originalErrorMessage:e?.message}))}})}async setWithTransaction(e,t,s){return new Promise((i,n)=>{const o=s.objectStore(H),c=this.createCompositeKey(e);try{const e=o.put({compositeKey:c,value:t});e.onerror=e=>{n(V(e,"storage-set"))},e.onsuccess=()=>{i()}}catch(e){n(p.create("storage-set",{originalErrorMessage:e?.message}))}})}async get(e){const t=(await this.openDbPromise).transaction([H],'readonly');return this.getWithTransaction(e,t)}async set(e,t){const s=(await this.openDbPromise).transaction([H],'readwrite');return this.setWithTransaction(e,t,s)}async delete(e){const t=await this.openDbPromise;return new Promise((s,i)=>{const n=t.transaction([H],'readwrite').objectStore(H),o=this.createCompositeKey(e);try{const e=n.delete(o);e.onerror=e=>{i(V(e,"storage-delete"))},e.onsuccess=()=>{s()}}catch(e){i(p.create("storage-delete",{originalErrorMessage:e?.message}))}})}createCompositeKey(e){return[this.appId,this.appName,this.namespace,e].join()}}class W extends U{constructor(){super(...arguments),this.storage={}}async get(e){return Promise.resolve(this.storage[e])}async set(e,t){return this.storage[e]=t,Promise.resolve(void 0)}async delete(e){return this.storage[e]=void 0,Promise.resolve()}async setCustomSignals(e){const t=this.storage.custom_signals||{};return this.storage.custom_signals=q(e,t),Promise.resolve(this.storage.custom_signals)}}function q(e,t){const s={...t,...e},i=Object.fromEntries(Object.entries(s).filter(([e,t])=>null!==t).map(([e,t])=>'number'==typeof t?[e,t.toString()]:[e,t]));if(Object.keys(i).length>100)throw p.create("custom-signal-max-allowed-signals",{maxSignals:100});return i}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class G{constructor(e){this.storage=e}getLastFetchStatus(){return this.lastFetchStatus}getLastSuccessfulFetchTimestampMillis(){return this.lastSuccessfulFetchTimestampMillis}getActiveConfig(){return this.activeConfig}getCustomSignals(){return this.customSignals}async loadFromStorage(){const e=this.storage.getLastFetchStatus(),t=this.storage.getLastSuccessfulFetchTimestampMillis(),s=this.storage.getActiveConfig(),i=this.storage.getCustomSignals(),n=await e;n&&(this.lastFetchStatus=n);const o=await t;o&&(this.lastSuccessfulFetchTimestampMillis=o);const c=await s;c&&(this.activeConfig=c);const l=await i;l&&(this.customSignals=l)}setLastFetchStatus(e){return this.lastFetchStatus=e,this.storage.setLastFetchStatus(e)}setLastSuccessfulFetchTimestampMillis(e){return this.lastSuccessfulFetchTimestampMillis=e,this.storage.setLastSuccessfulFetchTimestampMillis(e)}setActiveConfig(e){return this.activeConfig=e,this.storage.setActiveConfig(e)}async setCustomSignals(e){this.customSignals=await this.storage.setCustomSignals(e)}}
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class J{constructor(e){this.allowedEvents_=e,this.listeners_={},(0,t.assert)(Array.isArray(e)&&e.length>0,'Requires a non-empty array')}trigger(e,...t){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let e=0;e<s.length;e++)s[e].callback.apply(s[e].context,t)}}on(e,t,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:s});const i=this.getInitialEvent(e);i&&t.apply(s,i)}off(e,t,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let e=0;e<i.length;e++)if(i[e].callback===t&&(!s||s===i[e].context))return void i.splice(e,1)}validateEventType_(e){(0,t.assert)(this.allowedEvents_.find(t=>t===e),'Unknown event: '+e)}}
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class X extends J{static getInstance(){return new X}constructor(){let e,t;super(['visible']),'undefined'!=typeof document&&void 0!==document.addEventListener&&(void 0!==document.hidden?(t='visibilitychange',e='hidden'):void 0!==document.mozHidden?(t='mozvisibilitychange',e='mozHidden'):void 0!==document.msHidden?(t='msvisibilitychange',e='msHidden'):void 0!==document.webkitHidden&&(t='webkitvisibilitychange',e='webkitHidden')),this.visible_=!0,t&&document.addEventListener(t,()=>{const t=!document[e];t!==this.visible_&&(this.visible_=t,this.trigger('visible',t))},!1)}getInitialEvent(e){return(0,t.assert)('visible'===e,'Unknown event type: '+e),[this.visible_]}}
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Y='X-Goog-Api-Key',Q='X-Goog-Firebase-Installations-Auth',Z='featureDisabled',ee='retryIntervalSeconds',te='latestTemplateVersionNumber';class se{constructor(e,t,s,i,n,o,c,l,h,u){this.firebaseInstallations=e,this.storage=t,this.sdkVersion=s,this.namespace=i,this.projectId=n,this.apiKey=o,this.appId=c,this.logger=l,this.storageCache=h,this.cachingClient=u,this.observers=new Set,this.isConnectionActive=!1,this.isRealtimeDisabled=!1,this.httpRetriesRemaining=8,this.isInBackground=!1,this.decoder=new TextDecoder('utf-8'),this.isClosingConnection=!1,this.propagateError=e=>this.observers.forEach(t=>t.error?.(e)),this.isStatusCodeRetryable=e=>!e||[408,429,502,503,504].includes(e),this.setRetriesRemaining(),X.getInstance().on('visible',this.onVisibilityChange,this)}async setRetriesRemaining(){const e=await this.storage.getRealtimeBackoffMetadata(),t=e?.numFailedStreams||0;this.httpRetriesRemaining=Math.max(8-t,1)}async updateBackoffMetadataWithLastFailedStreamConnectionTime(e){const s=((await this.storage.getRealtimeBackoffMetadata())?.numFailedStreams||0)+1,i=(0,t.calculateBackoffMillis)(s,6e4,2);await this.storage.setRealtimeBackoffMetadata({backoffEndTimeMillis:new Date(e.getTime()+i),numFailedStreams:s})}async updateBackoffMetadataWithRetryInterval(e){const t=Date.now(),s=new Date(t+1e3*e);await this.storage.setRealtimeBackoffMetadata({backoffEndTimeMillis:s,numFailedStreams:0}),await this.retryHttpConnectionWhenBackoffEnds()}async closeRealtimeHttpConnection(){if(!this.isClosingConnection){this.isClosingConnection=!0;try{this.reader&&await this.reader.cancel()}catch(e){this.logger.debug('Failed to cancel the reader, connection was lost.')}finally{this.reader=void 0}this.controller&&(await this.controller.abort(),this.controller=void 0),this.isClosingConnection=!1}}async resetRealtimeBackoff(){await this.storage.setRealtimeBackoffMetadata({backoffEndTimeMillis:new Date(-1),numFailedStreams:0})}resetRetryCount(){this.httpRetriesRemaining=8}async establishRealtimeConnection(e,t,s,i){const n=await this.storage.getActiveConfigEtag(),o=await this.storage.getActiveConfigTemplateVersion(),c={[Y]:this.apiKey,[Q]:s,'Content-Type':'application/json',Accept:'application/json','If-None-Match':n||'*','Content-Encoding':'gzip'},l={project:this.projectId,namespace:this.namespace,lastKnownVersionNumber:o,appId:this.appId,sdkVersion:this.sdkVersion,appInstanceId:t};return await fetch(e,{method:'POST',headers:c,body:JSON.stringify(l),signal:i})}getRealtimeUrl(){const e=`${window.FIREBASE_REMOTE_CONFIG_URL_BASE||'https://firebaseremoteconfigrealtime.googleapis.com'}/v1/projects/${this.projectId}/namespaces/${this.namespace}:streamFetchInvalidations?key=${this.apiKey}`;return new URL(e)}async createRealtimeConnection(){const[e,t]=await Promise.all([this.firebaseInstallations.getId(),this.firebaseInstallations.getToken(!1)]);this.controller=new AbortController;const s=this.getRealtimeUrl();return await this.establishRealtimeConnection(s,e,t,this.controller.signal)}async retryHttpConnectionWhenBackoffEnds(){let e=await this.storage.getRealtimeBackoffMetadata();e||(e={backoffEndTimeMillis:new Date(-1),numFailedStreams:0});const t=new Date(e.backoffEndTimeMillis).getTime(),s=Date.now(),i=Math.max(0,t-s);await this.makeRealtimeHttpConnection(i)}setIsHttpConnectionRunning(e){this.isConnectionActive=e}checkAndSetHttpConnectionFlagIfNotRunning(){const e=this.canEstablishStreamConnection();return e&&this.setIsHttpConnectionRunning(!0),e}fetchResponseIsUpToDate(e,t){return null!=e.config&&e.templateVersion?e.templateVersion>=t:'success'===this.storageCache.getLastFetchStatus()}parseAndValidateConfigUpdateMessage(e){const t=e.indexOf('{'),s=e.indexOf('}',t);return t<0||s<0||t>=s?'':e.substring(t,s+1)}isEventListenersEmpty(){return 0===this.observers.size}getRandomInt(e){return Math.floor(Math.random()*e)}executeAllListenerCallbacks(e){this.observers.forEach(t=>t.next(e))}getChangedParams(e,t,s,i){const n=new Set,o=new Set(Object.keys(e||{})),c=new Set(Object.keys(t||{})),l=s.experiments||[],h=i?.experiments||[],u=this.createExperimentsMap(l),f=this.createExperimentsMap(h),p=s.rollouts||[],b=i?.rollouts||[],v=this.createRolloutsMap(p),w=this.createRolloutsMap(b);for(const s of o){if(!c.has(s)||e[s]!==t[s]){n.add(s);continue}if(u.has(s)!==f.has(s)){n.add(s);continue}const i=u.get(s),o=f.get(s);if(i&&o&&!this.areExperimentsEqual(i,o)){n.add(s);continue}if(v.has(s)!==w.has(s)){n.add(s);continue}const l=v.get(s),h=w.get(s);l&&h&&!this.areRolloutsEqual(l,h)&&n.add(s)}for(const e of c)o.has(e)||n.add(e);return n}areExperimentsEqual(e,t){return e.experimentId===t.experimentId&&e.variantId===t.variantId&&e.timeToLiveMillis===t.timeToLiveMillis&&e.triggerTimeoutMillis===t.triggerTimeoutMillis}areRolloutsEqual(e,t){if(e.size!==t.size)return!1;for(const[s,i]of e)if(t.get(s)!==i)return!1;return!0}createExperimentsMap(e){const t=new Map;for(const s of e)if(s.affectedParameterKeys&&!s.experimentId.startsWith("_exp_rollout"))for(const e of s.affectedParameterKeys)t.set(e,s);return t}createRolloutsMap(e){const t=new Map;for(const s of e){const e=s.rolloutId,i=s.variantId,n=s.affectedParameterKeys||[];for(const s of n){let n=t.get(s);n||(n=new Map,t.set(s,n)),n.set(e,i)}}return t}async fetchLatestConfig(e,t){const s=e-1,i=3-s,n=this.storageCache.getCustomSignals();n&&this.logger.debug(`Fetching config with custom signals: ${JSON.stringify(n)}`);const o=new c;try{const e={cacheMaxAgeMillis:0,signal:o,customSignals:n,fetchType:'REALTIME',fetchAttempt:i},c=await this.storage.getLastSuccessfulFetchResponse(),l=await this.cachingClient.fetch(e);let h=await this.storage.getActiveConfig();if(!this.fetchResponseIsUpToDate(l,t))return this.logger.debug("Fetched template version is the same as SDK's current version. Retrying fetch."),void await this.autoFetch(s,t);if(null==l.config)return void this.logger.debug('The fetch succeeded, but the backend had no updates.');null==h&&(h={});const u=this.getChangedParams(l.config,h,l,c);if(0===u.size)return void this.logger.debug('Config was fetched, but no params changed.');const f={getUpdatedKeys:()=>new Set(u)};this.executeAllListenerCallbacks(f)}catch(e){const t=e instanceof Error?e.message:String(e),s=p.create("update-not-fetched",{originalErrorMessage:`Failed to auto-fetch config update: ${t}`});this.propagateError(s)}}async autoFetch(e,t){if(0===e){const e=p.create("update-not-fetched",{originalErrorMessage:'Unable to fetch the latest version of the template.'});return void this.propagateError(e)}const s=1e3*this.getRandomInt(4);await new Promise(e=>setTimeout(e,s)),await this.fetchLatestConfig(e,t)}async handleNotifications(e){let t,s='';for(;;){const{done:i,value:n}=await e.read();if(i)break;if(t=this.decoder.decode(n,{stream:!0}),s+=t,t.includes('}')){if(s=this.parseAndValidateConfigUpdateMessage(s),0===s.length)continue;try{const e=JSON.parse(s);if(this.isEventListenersEmpty())break;if(Z in e&&!0===e[Z]){const e=p.create("realtime-unavailable",{originalErrorMessage:'The server is temporarily unavailable. Try again in a few minutes.'});this.propagateError(e);break}if(te in e){const t=await this.storage.getActiveConfigTemplateVersion(),s=Number(e[te]);t&&s>t&&await this.autoFetch(3,s)}if(ee in e){const t=Number(e[ee]);await this.updateBackoffMetadataWithRetryInterval(t)}}catch(e){this.logger.debug('Unable to parse latest config update message.',e);const t=e instanceof Error?e.message:String(e);this.propagateError(p.create("update-message-invalid",{originalErrorMessage:t}))}s=''}}}async listenForNotifications(e){try{await this.handleNotifications(e)}catch(e){this.isInBackground||this.logger.debug('Real-time connection was closed due to an exception.')}}async prepareAndBeginRealtimeHttpStream(){if(!this.checkAndSetHttpConnectionFlagIfNotRunning())return;let e=await this.storage.getRealtimeBackoffMetadata();e||(e={backoffEndTimeMillis:new Date(-1),numFailedStreams:0});const t=e.backoffEndTimeMillis.getTime();if(Date.now()<t)return void await this.retryHttpConnectionWhenBackoffEnds();let s,i;try{if(s=await this.createRealtimeConnection(),i=s.status,s.ok&&s.body){this.resetRetryCount(),await this.resetRealtimeBackoff();const e=s.body.getReader();this.reader=e,await this.listenForNotifications(e)}}catch(e){this.isInBackground?this.resetRetryCount():this.logger.debug('Exception connecting to real-time RC backend. Retrying the connection...:',e)}finally{const e=this.isInBackground;if(await this.closeRealtimeHttpConnection(),this.setIsHttpConnectionRunning(!1),!this.isInBackground)if(e)this.resetRetryCount(),await this.retryHttpConnectionWhenBackoffEnds();else{const e=void 0===i||this.isStatusCodeRetryable(i);if(e&&await this.updateBackoffMetadataWithLastFailedStreamConnectionTime(new Date),e||s?.ok)await this.retryHttpConnectionWhenBackoffEnds();else{const e=`Unable to connect to the server. HTTP status code: ${i}`,t=p.create("stream-error",{originalErrorMessage:e});this.propagateError(t)}}}}canEstablishStreamConnection(){const e=this.observers.size>0,t=!this.isRealtimeDisabled,s=!this.isConnectionActive,i=!this.isInBackground;return e&&t&&s&&i}async makeRealtimeHttpConnection(e){if(this.canEstablishStreamConnection())if(this.httpRetriesRemaining>0)this.httpRetriesRemaining--,await new Promise(t=>setTimeout(t,e)),this.prepareAndBeginRealtimeHttpStream();else if(!this.isInBackground){const e=p.create("stream-error",{originalErrorMessage:'Unable to connect to the server. Check your connection and try again.'});this.propagateError(e)}}async beginRealtime(){this.observers.size>0&&await this.makeRealtimeHttpConnection(0)}addObserver(e){this.observers.add(e),this.beginRealtime()}removeObserver(e){this.observers.has(e)&&this.observers.delete(e)}async onVisibilityChange(e){this.isInBackground=!e,e?e&&await this.beginRealtime():await this.closeRealtimeHttpConnection()}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
async function ie(e){return e=(0,t.getModularInstance)(e),await M(e),_(e)}async function ae(){if(!(0,t.isIndexedDBAvailable)())return!1;try{return await(0,t.validateIndexedDBOpenable)()}catch(e){return!1}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */(0,e._registerComponent)(new s.Component(l,function(s,{options:o}){const c=s.getProvider('app').getImmediate(),l=s.getProvider('installations-internal').getImmediate(),h=s.getProvider('analytics-internal'),{projectId:u,apiKey:f,appId:b}=c.options;if(!u)throw p.create("registration-project-id");if(!f)throw p.create("registration-api-key");if(!b)throw p.create("registration-app-id");const v=o?.templateId||'firebase',w=(0,t.isIndexedDBAvailable)()?new K(b,c.name,v):new W,y=new G(w),C=new i.Logger(n);C.logLevel=i.LogLevel.ERROR;const _=new D(l,e.SDK_VERSION,v,u,f,b),M=new N(_,w),S=new L(M,w,y,C),I=new se(l,w,e.SDK_VERSION,v,u,f,b,C,y,S),T=new $(c,S,y,w,C,I,h);return E(T),T},"PUBLIC").setMultipleInstances(!0)),(0,e.registerVersion)(n,o),(0,e.registerVersion)(n,o,'esm2020')},1902,[1904,1905,1906,1907,1908]);