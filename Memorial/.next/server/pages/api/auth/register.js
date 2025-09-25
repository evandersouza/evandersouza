"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/api/auth/register";
exports.ids = ["pages/api/auth/register"];
exports.modules = {

/***/ "cookie":
/*!*************************!*\
  !*** external "cookie" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("cookie");

/***/ }),

/***/ "jsonwebtoken":
/*!*******************************!*\
  !*** external "jsonwebtoken" ***!
  \*******************************/
/***/ ((module) => {

module.exports = require("jsonwebtoken");

/***/ }),

/***/ "next/dist/compiled/next-server/pages-api.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/pages-api.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/pages-api.runtime.dev.js");

/***/ }),

/***/ "uuid":
/*!***********************!*\
  !*** external "uuid" ***!
  \***********************/
/***/ ((module) => {

module.exports = import("uuid");;

/***/ }),

/***/ "fs":
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
/***/ ((module) => {

module.exports = require("fs");

/***/ }),

/***/ "path":
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("path");

/***/ }),

/***/ "(api)/./node_modules/next/dist/build/webpack/loaders/next-route-loader/index.js?kind=PAGES_API&page=%2Fapi%2Fauth%2Fregister&preferredRegion=&absolutePagePath=.%2Fpages%5Capi%5Cauth%5Cregister.ts&middlewareConfigBase64=e30%3D!":
/*!************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-route-loader/index.js?kind=PAGES_API&page=%2Fapi%2Fauth%2Fregister&preferredRegion=&absolutePagePath=.%2Fpages%5Capi%5Cauth%5Cregister.ts&middlewareConfigBase64=e30%3D! ***!
  \************************************************************************************************************************************************************************************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   config: () => (/* binding */ config),\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__),\n/* harmony export */   routeModule: () => (/* binding */ routeModule)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_future_route_modules_pages_api_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/future/route-modules/pages-api/module.compiled */ \"(api)/./node_modules/next/dist/server/future/route-modules/pages-api/module.compiled.js\");\n/* harmony import */ var next_dist_server_future_route_modules_pages_api_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_future_route_modules_pages_api_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/future/route-kind */ \"(api)/./node_modules/next/dist/server/future/route-kind.js\");\n/* harmony import */ var next_dist_build_templates_helpers__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/build/templates/helpers */ \"(api)/./node_modules/next/dist/build/templates/helpers.js\");\n/* harmony import */ var _pages_api_auth_register_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./pages\\api\\auth\\register.ts */ \"(api)/./pages/api/auth/register.ts\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_pages_api_auth_register_ts__WEBPACK_IMPORTED_MODULE_3__]);\n_pages_api_auth_register_ts__WEBPACK_IMPORTED_MODULE_3__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n\n\n// Import the userland code.\n\n// Re-export the handler (should be the default export).\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,next_dist_build_templates_helpers__WEBPACK_IMPORTED_MODULE_2__.hoist)(_pages_api_auth_register_ts__WEBPACK_IMPORTED_MODULE_3__, \"default\"));\n// Re-export config.\nconst config = (0,next_dist_build_templates_helpers__WEBPACK_IMPORTED_MODULE_2__.hoist)(_pages_api_auth_register_ts__WEBPACK_IMPORTED_MODULE_3__, \"config\");\n// Create and export the route module that will be consumed.\nconst routeModule = new next_dist_server_future_route_modules_pages_api_module_compiled__WEBPACK_IMPORTED_MODULE_0__.PagesAPIRouteModule({\n    definition: {\n        kind: next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.PAGES_API,\n        page: \"/api/auth/register\",\n        pathname: \"/api/auth/register\",\n        // The following aren't used in production.\n        bundlePath: \"\",\n        filename: \"\"\n    },\n    userland: _pages_api_auth_register_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n\n//# sourceMappingURL=pages-api.js.map\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LXJvdXRlLWxvYWRlci9pbmRleC5qcz9raW5kPVBBR0VTX0FQSSZwYWdlPSUyRmFwaSUyRmF1dGglMkZyZWdpc3RlciZwcmVmZXJyZWRSZWdpb249JmFic29sdXRlUGFnZVBhdGg9LiUyRnBhZ2VzJTVDYXBpJTVDYXV0aCU1Q3JlZ2lzdGVyLnRzJm1pZGRsZXdhcmVDb25maWdCYXNlNjQ9ZTMwJTNEISIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7OztBQUFzRztBQUN2QztBQUNMO0FBQzFEO0FBQzREO0FBQzVEO0FBQ0EsaUVBQWUsd0VBQUssQ0FBQyx3REFBUSxZQUFZLEVBQUM7QUFDMUM7QUFDTyxlQUFlLHdFQUFLLENBQUMsd0RBQVE7QUFDcEM7QUFDTyx3QkFBd0IsZ0hBQW1CO0FBQ2xEO0FBQ0EsY0FBYyx5RUFBUztBQUN2QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMLFlBQVk7QUFDWixDQUFDOztBQUVELHFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbWVtb3JpYWwtdmlydHVhbC8/NWY2NSJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBQYWdlc0FQSVJvdXRlTW9kdWxlIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvZnV0dXJlL3JvdXRlLW1vZHVsZXMvcGFnZXMtYXBpL21vZHVsZS5jb21waWxlZFwiO1xuaW1wb3J0IHsgUm91dGVLaW5kIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvZnV0dXJlL3JvdXRlLWtpbmRcIjtcbmltcG9ydCB7IGhvaXN0IH0gZnJvbSBcIm5leHQvZGlzdC9idWlsZC90ZW1wbGF0ZXMvaGVscGVyc1wiO1xuLy8gSW1wb3J0IHRoZSB1c2VybGFuZCBjb2RlLlxuaW1wb3J0ICogYXMgdXNlcmxhbmQgZnJvbSBcIi4vcGFnZXNcXFxcYXBpXFxcXGF1dGhcXFxccmVnaXN0ZXIudHNcIjtcbi8vIFJlLWV4cG9ydCB0aGUgaGFuZGxlciAoc2hvdWxkIGJlIHRoZSBkZWZhdWx0IGV4cG9ydCkuXG5leHBvcnQgZGVmYXVsdCBob2lzdCh1c2VybGFuZCwgXCJkZWZhdWx0XCIpO1xuLy8gUmUtZXhwb3J0IGNvbmZpZy5cbmV4cG9ydCBjb25zdCBjb25maWcgPSBob2lzdCh1c2VybGFuZCwgXCJjb25maWdcIik7XG4vLyBDcmVhdGUgYW5kIGV4cG9ydCB0aGUgcm91dGUgbW9kdWxlIHRoYXQgd2lsbCBiZSBjb25zdW1lZC5cbmV4cG9ydCBjb25zdCByb3V0ZU1vZHVsZSA9IG5ldyBQYWdlc0FQSVJvdXRlTW9kdWxlKHtcbiAgICBkZWZpbml0aW9uOiB7XG4gICAgICAgIGtpbmQ6IFJvdXRlS2luZC5QQUdFU19BUEksXG4gICAgICAgIHBhZ2U6IFwiL2FwaS9hdXRoL3JlZ2lzdGVyXCIsXG4gICAgICAgIHBhdGhuYW1lOiBcIi9hcGkvYXV0aC9yZWdpc3RlclwiLFxuICAgICAgICAvLyBUaGUgZm9sbG93aW5nIGFyZW4ndCB1c2VkIGluIHByb2R1Y3Rpb24uXG4gICAgICAgIGJ1bmRsZVBhdGg6IFwiXCIsXG4gICAgICAgIGZpbGVuYW1lOiBcIlwiXG4gICAgfSxcbiAgICB1c2VybGFuZFxufSk7XG5cbi8vIyBzb3VyY2VNYXBwaW5nVVJMPXBhZ2VzLWFwaS5qcy5tYXAiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(api)/./node_modules/next/dist/build/webpack/loaders/next-route-loader/index.js?kind=PAGES_API&page=%2Fapi%2Fauth%2Fregister&preferredRegion=&absolutePagePath=.%2Fpages%5Capi%5Cauth%5Cregister.ts&middlewareConfigBase64=e30%3D!\n");

/***/ }),

/***/ "(api)/./lib/auth.ts":
/*!*********************!*\
  !*** ./lib/auth.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   authCookie: () => (/* binding */ authCookie),\n/* harmony export */   signToken: () => (/* binding */ signToken),\n/* harmony export */   verifyToken: () => (/* binding */ verifyToken)\n/* harmony export */ });\n/* harmony import */ var jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jsonwebtoken */ \"jsonwebtoken\");\n/* harmony import */ var jsonwebtoken__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var cookie__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! cookie */ \"cookie\");\n/* harmony import */ var cookie__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(cookie__WEBPACK_IMPORTED_MODULE_1__);\n\n\nconst JWT_SECRET = process.env.JWT_SECRET || \"dev-secret-change-me\";\nfunction signToken(payload) {\n    return jsonwebtoken__WEBPACK_IMPORTED_MODULE_0___default().sign(payload, JWT_SECRET, {\n        expiresIn: \"7d\"\n    });\n}\nfunction verifyToken(token) {\n    try {\n        return jsonwebtoken__WEBPACK_IMPORTED_MODULE_0___default().verify(token, JWT_SECRET);\n    } catch  {\n        return null;\n    }\n}\nfunction authCookie(token) {\n    return (0,cookie__WEBPACK_IMPORTED_MODULE_1__.serialize)(\"token\", token, {\n        httpOnly: true,\n        secure: false,\n        sameSite: \"lax\",\n        path: \"/\",\n        maxAge: 7 * 24 * 60 * 60\n    });\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9saWIvYXV0aC50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O0FBQStCO0FBQ0k7QUFFbkMsTUFBTUUsYUFBYUMsUUFBUUMsR0FBRyxDQUFDRixVQUFVLElBQUk7QUFJdEMsU0FBU0csVUFBVUMsT0FBa0I7SUFDMUMsT0FBT04sd0RBQVEsQ0FBQ00sU0FBU0osWUFBWTtRQUFFTSxXQUFXO0lBQUs7QUFDekQ7QUFFTyxTQUFTQyxZQUFZQyxLQUFhO0lBQ3ZDLElBQUk7UUFBRSxPQUFPViwwREFBVSxDQUFDVSxPQUFPUjtJQUEwQixFQUFFLE9BQU07UUFBRSxPQUFPO0lBQU07QUFDbEY7QUFFTyxTQUFTVSxXQUFXRixLQUFhO0lBQ3RDLE9BQU9ULGlEQUFTQSxDQUFDLFNBQVNTLE9BQU87UUFDL0JHLFVBQVU7UUFDVkMsUUFBUTtRQUNSQyxVQUFVO1FBQ1ZDLE1BQU07UUFDTkMsUUFBUSxJQUFJLEtBQUssS0FBSztJQUN4QjtBQUNGIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbWVtb3JpYWwtdmlydHVhbC8uL2xpYi9hdXRoLnRzP2JmN2UiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGp3dCBmcm9tICdqc29ud2VidG9rZW4nO1xuaW1wb3J0IHsgc2VyaWFsaXplIH0gZnJvbSAnY29va2llJztcblxuY29uc3QgSldUX1NFQ1JFVCA9IHByb2Nlc3MuZW52LkpXVF9TRUNSRVQgfHwgJ2Rldi1zZWNyZXQtY2hhbmdlLW1lJztcblxuZXhwb3J0IHR5cGUgQXV0aFRva2VuID0geyB1aWQ6IHN0cmluZzsgZW1haWw6IHN0cmluZyB9O1xuXG5leHBvcnQgZnVuY3Rpb24gc2lnblRva2VuKHBheWxvYWQ6IEF1dGhUb2tlbikge1xuICByZXR1cm4gand0LnNpZ24ocGF5bG9hZCwgSldUX1NFQ1JFVCwgeyBleHBpcmVzSW46ICc3ZCcgfSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB2ZXJpZnlUb2tlbih0b2tlbjogc3RyaW5nKTogQXV0aFRva2VuIHwgbnVsbCB7XG4gIHRyeSB7IHJldHVybiBqd3QudmVyaWZ5KHRva2VuLCBKV1RfU0VDUkVUKSBhcyBBdXRoVG9rZW47IH0gY2F0Y2ggeyByZXR1cm4gbnVsbDsgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gYXV0aENvb2tpZSh0b2tlbjogc3RyaW5nKSB7XG4gIHJldHVybiBzZXJpYWxpemUoJ3Rva2VuJywgdG9rZW4sIHtcbiAgICBodHRwT25seTogdHJ1ZSxcbiAgICBzZWN1cmU6IGZhbHNlLFxuICAgIHNhbWVTaXRlOiAnbGF4JyxcbiAgICBwYXRoOiAnLycsXG4gICAgbWF4QWdlOiA3ICogMjQgKiA2MCAqIDYwLFxuICB9KTtcbn1cblxuIl0sIm5hbWVzIjpbImp3dCIsInNlcmlhbGl6ZSIsIkpXVF9TRUNSRVQiLCJwcm9jZXNzIiwiZW52Iiwic2lnblRva2VuIiwicGF5bG9hZCIsInNpZ24iLCJleHBpcmVzSW4iLCJ2ZXJpZnlUb2tlbiIsInRva2VuIiwidmVyaWZ5IiwiYXV0aENvb2tpZSIsImh0dHBPbmx5Iiwic2VjdXJlIiwic2FtZVNpdGUiLCJwYXRoIiwibWF4QWdlIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(api)/./lib/auth.ts\n");

/***/ }),

/***/ "(api)/./lib/db.ts":
/*!*******************!*\
  !*** ./lib/db.ts ***!
  \*******************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   db: () => (/* binding */ db)\n/* harmony export */ });\n/* harmony import */ var fs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! fs */ \"fs\");\n/* harmony import */ var fs__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(fs__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var path__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! path */ \"path\");\n/* harmony import */ var path__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(path__WEBPACK_IMPORTED_MODULE_1__);\n\n\nconst dataDir = path__WEBPACK_IMPORTED_MODULE_1___default().join(process.cwd(), \"data\");\nconst usersFile = path__WEBPACK_IMPORTED_MODULE_1___default().join(dataDir, \"users.json\");\nconst memorialsFile = path__WEBPACK_IMPORTED_MODULE_1___default().join(dataDir, \"memorials.json\");\nfunction ensureFiles() {\n    if (!fs__WEBPACK_IMPORTED_MODULE_0___default().existsSync(dataDir)) fs__WEBPACK_IMPORTED_MODULE_0___default().mkdirSync(dataDir, {\n        recursive: true\n    });\n    if (!fs__WEBPACK_IMPORTED_MODULE_0___default().existsSync(usersFile)) fs__WEBPACK_IMPORTED_MODULE_0___default().writeFileSync(usersFile, JSON.stringify([], null, 2));\n    if (!fs__WEBPACK_IMPORTED_MODULE_0___default().existsSync(memorialsFile)) fs__WEBPACK_IMPORTED_MODULE_0___default().writeFileSync(memorialsFile, JSON.stringify([], null, 2));\n}\nconst db = {\n    getUsers () {\n        ensureFiles();\n        return JSON.parse(fs__WEBPACK_IMPORTED_MODULE_0___default().readFileSync(usersFile, \"utf-8\"));\n    },\n    saveUsers (users) {\n        ensureFiles();\n        fs__WEBPACK_IMPORTED_MODULE_0___default().writeFileSync(usersFile, JSON.stringify(users, null, 2));\n    },\n    getMemorials () {\n        ensureFiles();\n        return JSON.parse(fs__WEBPACK_IMPORTED_MODULE_0___default().readFileSync(memorialsFile, \"utf-8\"));\n    },\n    saveMemorials (memorials) {\n        ensureFiles();\n        fs__WEBPACK_IMPORTED_MODULE_0___default().writeFileSync(memorialsFile, JSON.stringify(memorials, null, 2));\n    }\n};\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9saWIvZGIudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7QUFBb0I7QUFDSTtBQUV4QixNQUFNRSxVQUFVRCxnREFBUyxDQUFDRyxRQUFRQyxHQUFHLElBQUk7QUFDekMsTUFBTUMsWUFBWUwsZ0RBQVMsQ0FBQ0MsU0FBUztBQUNyQyxNQUFNSyxnQkFBZ0JOLGdEQUFTLENBQUNDLFNBQVM7QUFFekMsU0FBU007SUFDUCxJQUFJLENBQUNSLG9EQUFhLENBQUNFLFVBQVVGLG1EQUFZLENBQUNFLFNBQVM7UUFBRVMsV0FBVztJQUFLO0lBQ3JFLElBQUksQ0FBQ1gsb0RBQWEsQ0FBQ00sWUFBWU4sdURBQWdCLENBQUNNLFdBQVdPLEtBQUtDLFNBQVMsQ0FBQyxFQUFFLEVBQUUsTUFBTTtJQUNwRixJQUFJLENBQUNkLG9EQUFhLENBQUNPLGdCQUFnQlAsdURBQWdCLENBQUNPLGVBQWVNLEtBQUtDLFNBQVMsQ0FBQyxFQUFFLEVBQUUsTUFBTTtBQUM5RjtBQWlCTyxNQUFNQyxLQUFLO0lBQ2hCQztRQUNFUjtRQUNBLE9BQU9LLEtBQUtJLEtBQUssQ0FBQ2pCLHNEQUFlLENBQUNNLFdBQVc7SUFDL0M7SUFDQWEsV0FBVUMsS0FBYTtRQUNyQlo7UUFDQVIsdURBQWdCLENBQUNNLFdBQVdPLEtBQUtDLFNBQVMsQ0FBQ00sT0FBTyxNQUFNO0lBQzFEO0lBQ0FDO1FBQ0ViO1FBQ0EsT0FBT0ssS0FBS0ksS0FBSyxDQUFDakIsc0RBQWUsQ0FBQ08sZUFBZTtJQUNuRDtJQUNBZSxlQUFjQyxTQUFxQjtRQUNqQ2Y7UUFDQVIsdURBQWdCLENBQUNPLGVBQWVNLEtBQUtDLFNBQVMsQ0FBQ1MsV0FBVyxNQUFNO0lBQ2xFO0FBQ0YsRUFBRSIsInNvdXJjZXMiOlsid2VicGFjazovL21lbW9yaWFsLXZpcnR1YWwvLi9saWIvZGIudHM/MWRmMCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgZnMgZnJvbSAnZnMnO1xuaW1wb3J0IHBhdGggZnJvbSAncGF0aCc7XG5cbmNvbnN0IGRhdGFEaXIgPSBwYXRoLmpvaW4ocHJvY2Vzcy5jd2QoKSwgJ2RhdGEnKTtcbmNvbnN0IHVzZXJzRmlsZSA9IHBhdGguam9pbihkYXRhRGlyLCAndXNlcnMuanNvbicpO1xuY29uc3QgbWVtb3JpYWxzRmlsZSA9IHBhdGguam9pbihkYXRhRGlyLCAnbWVtb3JpYWxzLmpzb24nKTtcblxuZnVuY3Rpb24gZW5zdXJlRmlsZXMoKSB7XG4gIGlmICghZnMuZXhpc3RzU3luYyhkYXRhRGlyKSkgZnMubWtkaXJTeW5jKGRhdGFEaXIsIHsgcmVjdXJzaXZlOiB0cnVlIH0pO1xuICBpZiAoIWZzLmV4aXN0c1N5bmModXNlcnNGaWxlKSkgZnMud3JpdGVGaWxlU3luYyh1c2Vyc0ZpbGUsIEpTT04uc3RyaW5naWZ5KFtdLCBudWxsLCAyKSk7XG4gIGlmICghZnMuZXhpc3RzU3luYyhtZW1vcmlhbHNGaWxlKSkgZnMud3JpdGVGaWxlU3luYyhtZW1vcmlhbHNGaWxlLCBKU09OLnN0cmluZ2lmeShbXSwgbnVsbCwgMikpO1xufVxuXG5leHBvcnQgdHlwZSBVc2VyID0geyBpZDogc3RyaW5nOyBlbWFpbDogc3RyaW5nOyBwYXNzd29yZDogc3RyaW5nIH07XG5leHBvcnQgdHlwZSBNZXNzYWdlID0geyBhdXRob3I6IHN0cmluZzsgdGV4dDogc3RyaW5nOyBjcmVhdGVkQXQ6IHN0cmluZyB9O1xuZXhwb3J0IHR5cGUgTWVtb3JpYWwgPSB7XG4gIGlkOiBzdHJpbmc7XG4gIHVzZXJJZDogc3RyaW5nO1xuICBuYW1lOiBzdHJpbmc7XG4gIHNsdWc6IHN0cmluZztcbiAgYmlydGhEYXRlPzogc3RyaW5nO1xuICBkZWF0aERhdGU/OiBzdHJpbmc7XG4gIGJpbz86IHN0cmluZztcbiAgcGhvdG9zOiBzdHJpbmdbXTtcbiAgdmlkZW9zOiBzdHJpbmdbXTtcbiAgbWVzc2FnZXM6IE1lc3NhZ2VbXTtcbn07XG5cbmV4cG9ydCBjb25zdCBkYiA9IHtcbiAgZ2V0VXNlcnMoKTogVXNlcltdIHtcbiAgICBlbnN1cmVGaWxlcygpO1xuICAgIHJldHVybiBKU09OLnBhcnNlKGZzLnJlYWRGaWxlU3luYyh1c2Vyc0ZpbGUsICd1dGYtOCcpKTtcbiAgfSxcbiAgc2F2ZVVzZXJzKHVzZXJzOiBVc2VyW10pIHtcbiAgICBlbnN1cmVGaWxlcygpO1xuICAgIGZzLndyaXRlRmlsZVN5bmModXNlcnNGaWxlLCBKU09OLnN0cmluZ2lmeSh1c2VycywgbnVsbCwgMikpO1xuICB9LFxuICBnZXRNZW1vcmlhbHMoKTogTWVtb3JpYWxbXSB7XG4gICAgZW5zdXJlRmlsZXMoKTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShmcy5yZWFkRmlsZVN5bmMobWVtb3JpYWxzRmlsZSwgJ3V0Zi04JykpO1xuICB9LFxuICBzYXZlTWVtb3JpYWxzKG1lbW9yaWFsczogTWVtb3JpYWxbXSkge1xuICAgIGVuc3VyZUZpbGVzKCk7XG4gICAgZnMud3JpdGVGaWxlU3luYyhtZW1vcmlhbHNGaWxlLCBKU09OLnN0cmluZ2lmeShtZW1vcmlhbHMsIG51bGwsIDIpKTtcbiAgfVxufTtcblxuIl0sIm5hbWVzIjpbImZzIiwicGF0aCIsImRhdGFEaXIiLCJqb2luIiwicHJvY2VzcyIsImN3ZCIsInVzZXJzRmlsZSIsIm1lbW9yaWFsc0ZpbGUiLCJlbnN1cmVGaWxlcyIsImV4aXN0c1N5bmMiLCJta2RpclN5bmMiLCJyZWN1cnNpdmUiLCJ3cml0ZUZpbGVTeW5jIiwiSlNPTiIsInN0cmluZ2lmeSIsImRiIiwiZ2V0VXNlcnMiLCJwYXJzZSIsInJlYWRGaWxlU3luYyIsInNhdmVVc2VycyIsInVzZXJzIiwiZ2V0TWVtb3JpYWxzIiwic2F2ZU1lbW9yaWFscyIsIm1lbW9yaWFscyJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(api)/./lib/db.ts\n");

/***/ }),

/***/ "(api)/./pages/api/auth/register.ts":
/*!************************************!*\
  !*** ./pages/api/auth/register.ts ***!
  \************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ handler)\n/* harmony export */ });\n/* harmony import */ var _lib_db__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../lib/db */ \"(api)/./lib/db.ts\");\n/* harmony import */ var uuid__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! uuid */ \"uuid\");\n/* harmony import */ var _lib_auth__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../lib/auth */ \"(api)/./lib/auth.ts\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([uuid__WEBPACK_IMPORTED_MODULE_1__]);\nuuid__WEBPACK_IMPORTED_MODULE_1__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n\n\nfunction handler(req, res) {\n    if (req.method !== \"POST\") return res.status(405).end();\n    const { email, password } = req.body || {};\n    if (!email || !password) return res.status(400).json({\n        error: \"Email e senha s\\xe3o obrigat\\xf3rios\"\n    });\n    const users = _lib_db__WEBPACK_IMPORTED_MODULE_0__.db.getUsers();\n    if (users.find((u)=>u.email === email)) return res.status(409).json({\n        error: \"E-mail j\\xe1 cadastrado\"\n    });\n    const user = {\n        id: (0,uuid__WEBPACK_IMPORTED_MODULE_1__.v4)(),\n        email,\n        password\n    };\n    users.push(user);\n    _lib_db__WEBPACK_IMPORTED_MODULE_0__.db.saveUsers(users);\n    const token = (0,_lib_auth__WEBPACK_IMPORTED_MODULE_2__.signToken)({\n        uid: user.id,\n        email: user.email\n    });\n    res.setHeader(\"Set-Cookie\", (0,_lib_auth__WEBPACK_IMPORTED_MODULE_2__.authCookie)(token));\n    res.json({\n        ok: true\n    });\n}\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9wYWdlcy9hcGkvYXV0aC9yZWdpc3Rlci50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O0FBQzJDO0FBQ1Q7QUFDd0I7QUFFM0MsU0FBU0ssUUFBUUMsR0FBbUIsRUFBRUMsR0FBb0I7SUFDdkUsSUFBSUQsSUFBSUUsTUFBTSxLQUFLLFFBQVEsT0FBT0QsSUFBSUUsTUFBTSxDQUFDLEtBQUtDLEdBQUc7SUFDckQsTUFBTSxFQUFFQyxLQUFLLEVBQUVDLFFBQVEsRUFBRSxHQUFHTixJQUFJTyxJQUFJLElBQUksQ0FBQztJQUN6QyxJQUFJLENBQUNGLFNBQVMsQ0FBQ0MsVUFBVSxPQUFPTCxJQUFJRSxNQUFNLENBQUMsS0FBS0ssSUFBSSxDQUFDO1FBQUVDLE9BQU87SUFBaUM7SUFFL0YsTUFBTUMsUUFBUWhCLHVDQUFFQSxDQUFDaUIsUUFBUTtJQUN6QixJQUFJRCxNQUFNRSxJQUFJLENBQUNDLENBQUFBLElBQUtBLEVBQUVSLEtBQUssS0FBS0EsUUFBUSxPQUFPSixJQUFJRSxNQUFNLENBQUMsS0FBS0ssSUFBSSxDQUFDO1FBQUVDLE9BQU87SUFBdUI7SUFDcEcsTUFBTUssT0FBYTtRQUFFQyxJQUFJbkIsd0NBQUlBO1FBQUlTO1FBQU9DO0lBQVM7SUFDakRJLE1BQU1NLElBQUksQ0FBQ0Y7SUFDWHBCLHVDQUFFQSxDQUFDdUIsU0FBUyxDQUFDUDtJQUViLE1BQU1RLFFBQVFyQixvREFBU0EsQ0FBQztRQUFFc0IsS0FBS0wsS0FBS0MsRUFBRTtRQUFFVixPQUFPUyxLQUFLVCxLQUFLO0lBQUM7SUFDMURKLElBQUltQixTQUFTLENBQUMsY0FBY3RCLHFEQUFVQSxDQUFDb0I7SUFDdkNqQixJQUFJTyxJQUFJLENBQUM7UUFBRWEsSUFBSTtJQUFLO0FBQ3RCIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbWVtb3JpYWwtdmlydHVhbC8uL3BhZ2VzL2FwaS9hdXRoL3JlZ2lzdGVyLnRzPzEzYzAiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHR5cGUgeyBOZXh0QXBpUmVxdWVzdCwgTmV4dEFwaVJlc3BvbnNlIH0gZnJvbSAnbmV4dCc7XG5pbXBvcnQgeyBkYiwgVXNlciB9IGZyb20gJy4uLy4uLy4uL2xpYi9kYic7XG5pbXBvcnQgeyB2NCBhcyB1dWlkIH0gZnJvbSAndXVpZCc7XG5pbXBvcnQgeyBzaWduVG9rZW4sIGF1dGhDb29raWUgfSBmcm9tICcuLi8uLi8uLi9saWIvYXV0aCc7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGhhbmRsZXIocmVxOiBOZXh0QXBpUmVxdWVzdCwgcmVzOiBOZXh0QXBpUmVzcG9uc2UpIHtcbiAgaWYgKHJlcS5tZXRob2QgIT09ICdQT1NUJykgcmV0dXJuIHJlcy5zdGF0dXMoNDA1KS5lbmQoKTtcbiAgY29uc3QgeyBlbWFpbCwgcGFzc3dvcmQgfSA9IHJlcS5ib2R5IHx8IHt9O1xuICBpZiAoIWVtYWlsIHx8ICFwYXNzd29yZCkgcmV0dXJuIHJlcy5zdGF0dXMoNDAwKS5qc29uKHsgZXJyb3I6ICdFbWFpbCBlIHNlbmhhIHPDo28gb2JyaWdhdMOzcmlvcycgfSk7XG5cbiAgY29uc3QgdXNlcnMgPSBkYi5nZXRVc2VycygpO1xuICBpZiAodXNlcnMuZmluZCh1ID0+IHUuZW1haWwgPT09IGVtYWlsKSkgcmV0dXJuIHJlcy5zdGF0dXMoNDA5KS5qc29uKHsgZXJyb3I6ICdFLW1haWwgasOhIGNhZGFzdHJhZG8nIH0pO1xuICBjb25zdCB1c2VyOiBVc2VyID0geyBpZDogdXVpZCgpLCBlbWFpbCwgcGFzc3dvcmQgfTtcbiAgdXNlcnMucHVzaCh1c2VyKTtcbiAgZGIuc2F2ZVVzZXJzKHVzZXJzKTtcblxuICBjb25zdCB0b2tlbiA9IHNpZ25Ub2tlbih7IHVpZDogdXNlci5pZCwgZW1haWw6IHVzZXIuZW1haWwgfSk7XG4gIHJlcy5zZXRIZWFkZXIoJ1NldC1Db29raWUnLCBhdXRoQ29va2llKHRva2VuKSk7XG4gIHJlcy5qc29uKHsgb2s6IHRydWUgfSk7XG59XG5cbiJdLCJuYW1lcyI6WyJkYiIsInY0IiwidXVpZCIsInNpZ25Ub2tlbiIsImF1dGhDb29raWUiLCJoYW5kbGVyIiwicmVxIiwicmVzIiwibWV0aG9kIiwic3RhdHVzIiwiZW5kIiwiZW1haWwiLCJwYXNzd29yZCIsImJvZHkiLCJqc29uIiwiZXJyb3IiLCJ1c2VycyIsImdldFVzZXJzIiwiZmluZCIsInUiLCJ1c2VyIiwiaWQiLCJwdXNoIiwic2F2ZVVzZXJzIiwidG9rZW4iLCJ1aWQiLCJzZXRIZWFkZXIiLCJvayJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(api)/./pages/api/auth/register.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next"], () => (__webpack_exec__("(api)/./node_modules/next/dist/build/webpack/loaders/next-route-loader/index.js?kind=PAGES_API&page=%2Fapi%2Fauth%2Fregister&preferredRegion=&absolutePagePath=.%2Fpages%5Capi%5Cauth%5Cregister.ts&middlewareConfigBase64=e30%3D!")));
module.exports = __webpack_exports__;

})();