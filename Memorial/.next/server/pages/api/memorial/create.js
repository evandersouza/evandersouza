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
exports.id = "pages/api/memorial/create";
exports.ids = ["pages/api/memorial/create"];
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

/***/ "slugify":
/*!**************************!*\
  !*** external "slugify" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("slugify");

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

/***/ "(api)/./node_modules/next/dist/build/webpack/loaders/next-route-loader/index.js?kind=PAGES_API&page=%2Fapi%2Fmemorial%2Fcreate&preferredRegion=&absolutePagePath=.%2Fpages%5Capi%5Cmemorial%5Ccreate.ts&middlewareConfigBase64=e30%3D!":
/*!****************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-route-loader/index.js?kind=PAGES_API&page=%2Fapi%2Fmemorial%2Fcreate&preferredRegion=&absolutePagePath=.%2Fpages%5Capi%5Cmemorial%5Ccreate.ts&middlewareConfigBase64=e30%3D! ***!
  \****************************************************************************************************************************************************************************************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   config: () => (/* binding */ config),\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__),\n/* harmony export */   routeModule: () => (/* binding */ routeModule)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_future_route_modules_pages_api_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/future/route-modules/pages-api/module.compiled */ \"(api)/./node_modules/next/dist/server/future/route-modules/pages-api/module.compiled.js\");\n/* harmony import */ var next_dist_server_future_route_modules_pages_api_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_future_route_modules_pages_api_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/future/route-kind */ \"(api)/./node_modules/next/dist/server/future/route-kind.js\");\n/* harmony import */ var next_dist_build_templates_helpers__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/build/templates/helpers */ \"(api)/./node_modules/next/dist/build/templates/helpers.js\");\n/* harmony import */ var _pages_api_memorial_create_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./pages\\api\\memorial\\create.ts */ \"(api)/./pages/api/memorial/create.ts\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_pages_api_memorial_create_ts__WEBPACK_IMPORTED_MODULE_3__]);\n_pages_api_memorial_create_ts__WEBPACK_IMPORTED_MODULE_3__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n\n\n// Import the userland code.\n\n// Re-export the handler (should be the default export).\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,next_dist_build_templates_helpers__WEBPACK_IMPORTED_MODULE_2__.hoist)(_pages_api_memorial_create_ts__WEBPACK_IMPORTED_MODULE_3__, \"default\"));\n// Re-export config.\nconst config = (0,next_dist_build_templates_helpers__WEBPACK_IMPORTED_MODULE_2__.hoist)(_pages_api_memorial_create_ts__WEBPACK_IMPORTED_MODULE_3__, \"config\");\n// Create and export the route module that will be consumed.\nconst routeModule = new next_dist_server_future_route_modules_pages_api_module_compiled__WEBPACK_IMPORTED_MODULE_0__.PagesAPIRouteModule({\n    definition: {\n        kind: next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.PAGES_API,\n        page: \"/api/memorial/create\",\n        pathname: \"/api/memorial/create\",\n        // The following aren't used in production.\n        bundlePath: \"\",\n        filename: \"\"\n    },\n    userland: _pages_api_memorial_create_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n\n//# sourceMappingURL=pages-api.js.map\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LXJvdXRlLWxvYWRlci9pbmRleC5qcz9raW5kPVBBR0VTX0FQSSZwYWdlPSUyRmFwaSUyRm1lbW9yaWFsJTJGY3JlYXRlJnByZWZlcnJlZFJlZ2lvbj0mYWJzb2x1dGVQYWdlUGF0aD0uJTJGcGFnZXMlNUNhcGklNUNtZW1vcmlhbCU1Q2NyZWF0ZS50cyZtaWRkbGV3YXJlQ29uZmlnQmFzZTY0PWUzMCUzRCEiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7QUFBc0c7QUFDdkM7QUFDTDtBQUMxRDtBQUM4RDtBQUM5RDtBQUNBLGlFQUFlLHdFQUFLLENBQUMsMERBQVEsWUFBWSxFQUFDO0FBQzFDO0FBQ08sZUFBZSx3RUFBSyxDQUFDLDBEQUFRO0FBQ3BDO0FBQ08sd0JBQXdCLGdIQUFtQjtBQUNsRDtBQUNBLGNBQWMseUVBQVM7QUFDdkI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTCxZQUFZO0FBQ1osQ0FBQzs7QUFFRCxxQyIsInNvdXJjZXMiOlsid2VicGFjazovL21lbW9yaWFsLXZpcnR1YWwvP2ViODUiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgUGFnZXNBUElSb3V0ZU1vZHVsZSB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2Z1dHVyZS9yb3V0ZS1tb2R1bGVzL3BhZ2VzLWFwaS9tb2R1bGUuY29tcGlsZWRcIjtcbmltcG9ydCB7IFJvdXRlS2luZCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2Z1dHVyZS9yb3V0ZS1raW5kXCI7XG5pbXBvcnQgeyBob2lzdCB9IGZyb20gXCJuZXh0L2Rpc3QvYnVpbGQvdGVtcGxhdGVzL2hlbHBlcnNcIjtcbi8vIEltcG9ydCB0aGUgdXNlcmxhbmQgY29kZS5cbmltcG9ydCAqIGFzIHVzZXJsYW5kIGZyb20gXCIuL3BhZ2VzXFxcXGFwaVxcXFxtZW1vcmlhbFxcXFxjcmVhdGUudHNcIjtcbi8vIFJlLWV4cG9ydCB0aGUgaGFuZGxlciAoc2hvdWxkIGJlIHRoZSBkZWZhdWx0IGV4cG9ydCkuXG5leHBvcnQgZGVmYXVsdCBob2lzdCh1c2VybGFuZCwgXCJkZWZhdWx0XCIpO1xuLy8gUmUtZXhwb3J0IGNvbmZpZy5cbmV4cG9ydCBjb25zdCBjb25maWcgPSBob2lzdCh1c2VybGFuZCwgXCJjb25maWdcIik7XG4vLyBDcmVhdGUgYW5kIGV4cG9ydCB0aGUgcm91dGUgbW9kdWxlIHRoYXQgd2lsbCBiZSBjb25zdW1lZC5cbmV4cG9ydCBjb25zdCByb3V0ZU1vZHVsZSA9IG5ldyBQYWdlc0FQSVJvdXRlTW9kdWxlKHtcbiAgICBkZWZpbml0aW9uOiB7XG4gICAgICAgIGtpbmQ6IFJvdXRlS2luZC5QQUdFU19BUEksXG4gICAgICAgIHBhZ2U6IFwiL2FwaS9tZW1vcmlhbC9jcmVhdGVcIixcbiAgICAgICAgcGF0aG5hbWU6IFwiL2FwaS9tZW1vcmlhbC9jcmVhdGVcIixcbiAgICAgICAgLy8gVGhlIGZvbGxvd2luZyBhcmVuJ3QgdXNlZCBpbiBwcm9kdWN0aW9uLlxuICAgICAgICBidW5kbGVQYXRoOiBcIlwiLFxuICAgICAgICBmaWxlbmFtZTogXCJcIlxuICAgIH0sXG4gICAgdXNlcmxhbmRcbn0pO1xuXG4vLyMgc291cmNlTWFwcGluZ1VSTD1wYWdlcy1hcGkuanMubWFwIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(api)/./node_modules/next/dist/build/webpack/loaders/next-route-loader/index.js?kind=PAGES_API&page=%2Fapi%2Fmemorial%2Fcreate&preferredRegion=&absolutePagePath=.%2Fpages%5Capi%5Cmemorial%5Ccreate.ts&middlewareConfigBase64=e30%3D!\n");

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

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   db: () => (/* binding */ db)\n/* harmony export */ });\n/* harmony import */ var fs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! fs */ \"fs\");\n/* harmony import */ var fs__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(fs__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var path__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! path */ \"path\");\n/* harmony import */ var path__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(path__WEBPACK_IMPORTED_MODULE_1__);\n\n\nconst dataDir = path__WEBPACK_IMPORTED_MODULE_1___default().join(process.cwd(), \"data\");\nconst usersFile = path__WEBPACK_IMPORTED_MODULE_1___default().join(dataDir, \"users.json\");\nconst memorialsFile = path__WEBPACK_IMPORTED_MODULE_1___default().join(dataDir, \"memorials.json\");\nfunction ensureFiles() {\n    if (!fs__WEBPACK_IMPORTED_MODULE_0___default().existsSync(dataDir)) fs__WEBPACK_IMPORTED_MODULE_0___default().mkdirSync(dataDir, {\n        recursive: true\n    });\n    if (!fs__WEBPACK_IMPORTED_MODULE_0___default().existsSync(usersFile)) fs__WEBPACK_IMPORTED_MODULE_0___default().writeFileSync(usersFile, JSON.stringify([], null, 2));\n    if (!fs__WEBPACK_IMPORTED_MODULE_0___default().existsSync(memorialsFile)) fs__WEBPACK_IMPORTED_MODULE_0___default().writeFileSync(memorialsFile, JSON.stringify([], null, 2));\n}\nconst db = {\n    getUsers () {\n        ensureFiles();\n        return JSON.parse(fs__WEBPACK_IMPORTED_MODULE_0___default().readFileSync(usersFile, \"utf-8\"));\n    },\n    saveUsers (users) {\n        ensureFiles();\n        fs__WEBPACK_IMPORTED_MODULE_0___default().writeFileSync(usersFile, JSON.stringify(users, null, 2));\n    },\n    getMemorials () {\n        ensureFiles();\n        return JSON.parse(fs__WEBPACK_IMPORTED_MODULE_0___default().readFileSync(memorialsFile, \"utf-8\"));\n    },\n    saveMemorials (memorials) {\n        ensureFiles();\n        fs__WEBPACK_IMPORTED_MODULE_0___default().writeFileSync(memorialsFile, JSON.stringify(memorials, null, 2));\n    }\n};\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9saWIvZGIudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7QUFBb0I7QUFDSTtBQUV4QixNQUFNRSxVQUFVRCxnREFBUyxDQUFDRyxRQUFRQyxHQUFHLElBQUk7QUFDekMsTUFBTUMsWUFBWUwsZ0RBQVMsQ0FBQ0MsU0FBUztBQUNyQyxNQUFNSyxnQkFBZ0JOLGdEQUFTLENBQUNDLFNBQVM7QUFFekMsU0FBU007SUFDUCxJQUFJLENBQUNSLG9EQUFhLENBQUNFLFVBQVVGLG1EQUFZLENBQUNFLFNBQVM7UUFBRVMsV0FBVztJQUFLO0lBQ3JFLElBQUksQ0FBQ1gsb0RBQWEsQ0FBQ00sWUFBWU4sdURBQWdCLENBQUNNLFdBQVdPLEtBQUtDLFNBQVMsQ0FBQyxFQUFFLEVBQUUsTUFBTTtJQUNwRixJQUFJLENBQUNkLG9EQUFhLENBQUNPLGdCQUFnQlAsdURBQWdCLENBQUNPLGVBQWVNLEtBQUtDLFNBQVMsQ0FBQyxFQUFFLEVBQUUsTUFBTTtBQUM5RjtBQWtCTyxNQUFNQyxLQUFLO0lBQ2hCQztRQUNFUjtRQUNBLE9BQU9LLEtBQUtJLEtBQUssQ0FBQ2pCLHNEQUFlLENBQUNNLFdBQVc7SUFDL0M7SUFDQWEsV0FBVUMsS0FBYTtRQUNyQlo7UUFDQVIsdURBQWdCLENBQUNNLFdBQVdPLEtBQUtDLFNBQVMsQ0FBQ00sT0FBTyxNQUFNO0lBQzFEO0lBQ0FDO1FBQ0ViO1FBQ0EsT0FBT0ssS0FBS0ksS0FBSyxDQUFDakIsc0RBQWUsQ0FBQ08sZUFBZTtJQUNuRDtJQUNBZSxlQUFjQyxTQUFxQjtRQUNqQ2Y7UUFDQVIsdURBQWdCLENBQUNPLGVBQWVNLEtBQUtDLFNBQVMsQ0FBQ1MsV0FBVyxNQUFNO0lBQ2xFO0FBQ0YsRUFBRSIsInNvdXJjZXMiOlsid2VicGFjazovL21lbW9yaWFsLXZpcnR1YWwvLi9saWIvZGIudHM/MWRmMCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgZnMgZnJvbSAnZnMnO1xuaW1wb3J0IHBhdGggZnJvbSAncGF0aCc7XG5cbmNvbnN0IGRhdGFEaXIgPSBwYXRoLmpvaW4ocHJvY2Vzcy5jd2QoKSwgJ2RhdGEnKTtcbmNvbnN0IHVzZXJzRmlsZSA9IHBhdGguam9pbihkYXRhRGlyLCAndXNlcnMuanNvbicpO1xuY29uc3QgbWVtb3JpYWxzRmlsZSA9IHBhdGguam9pbihkYXRhRGlyLCAnbWVtb3JpYWxzLmpzb24nKTtcblxuZnVuY3Rpb24gZW5zdXJlRmlsZXMoKSB7XG4gIGlmICghZnMuZXhpc3RzU3luYyhkYXRhRGlyKSkgZnMubWtkaXJTeW5jKGRhdGFEaXIsIHsgcmVjdXJzaXZlOiB0cnVlIH0pO1xuICBpZiAoIWZzLmV4aXN0c1N5bmModXNlcnNGaWxlKSkgZnMud3JpdGVGaWxlU3luYyh1c2Vyc0ZpbGUsIEpTT04uc3RyaW5naWZ5KFtdLCBudWxsLCAyKSk7XG4gIGlmICghZnMuZXhpc3RzU3luYyhtZW1vcmlhbHNGaWxlKSkgZnMud3JpdGVGaWxlU3luYyhtZW1vcmlhbHNGaWxlLCBKU09OLnN0cmluZ2lmeShbXSwgbnVsbCwgMikpO1xufVxuXG5leHBvcnQgdHlwZSBVc2VyID0geyBpZDogc3RyaW5nOyBlbWFpbDogc3RyaW5nOyBwYXNzd29yZDogc3RyaW5nIH07XG5leHBvcnQgdHlwZSBNZXNzYWdlID0geyBhdXRob3I6IHN0cmluZzsgdGV4dDogc3RyaW5nOyBjcmVhdGVkQXQ6IHN0cmluZyB9O1xuZXhwb3J0IHR5cGUgTWVtb3JpYWwgPSB7XG4gIGlkOiBzdHJpbmc7XG4gIHVzZXJJZDogc3RyaW5nO1xuICBuYW1lOiBzdHJpbmc7XG4gIHNsdWc6IHN0cmluZztcbiAgYmlydGhEYXRlPzogc3RyaW5nO1xuICBkZWF0aERhdGU/OiBzdHJpbmc7XG4gIGxvY2F0aW9uPzogc3RyaW5nO1xuICBiaW8/OiBzdHJpbmc7XG4gIHBob3Rvczogc3RyaW5nW107XG4gIHZpZGVvczogc3RyaW5nW107XG4gIG1lc3NhZ2VzOiBNZXNzYWdlW107XG59O1xuXG5leHBvcnQgY29uc3QgZGIgPSB7XG4gIGdldFVzZXJzKCk6IFVzZXJbXSB7XG4gICAgZW5zdXJlRmlsZXMoKTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShmcy5yZWFkRmlsZVN5bmModXNlcnNGaWxlLCAndXRmLTgnKSk7XG4gIH0sXG4gIHNhdmVVc2Vycyh1c2VyczogVXNlcltdKSB7XG4gICAgZW5zdXJlRmlsZXMoKTtcbiAgICBmcy53cml0ZUZpbGVTeW5jKHVzZXJzRmlsZSwgSlNPTi5zdHJpbmdpZnkodXNlcnMsIG51bGwsIDIpKTtcbiAgfSxcbiAgZ2V0TWVtb3JpYWxzKCk6IE1lbW9yaWFsW10ge1xuICAgIGVuc3VyZUZpbGVzKCk7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UoZnMucmVhZEZpbGVTeW5jKG1lbW9yaWFsc0ZpbGUsICd1dGYtOCcpKTtcbiAgfSxcbiAgc2F2ZU1lbW9yaWFscyhtZW1vcmlhbHM6IE1lbW9yaWFsW10pIHtcbiAgICBlbnN1cmVGaWxlcygpO1xuICAgIGZzLndyaXRlRmlsZVN5bmMobWVtb3JpYWxzRmlsZSwgSlNPTi5zdHJpbmdpZnkobWVtb3JpYWxzLCBudWxsLCAyKSk7XG4gIH1cbn07XG4iXSwibmFtZXMiOlsiZnMiLCJwYXRoIiwiZGF0YURpciIsImpvaW4iLCJwcm9jZXNzIiwiY3dkIiwidXNlcnNGaWxlIiwibWVtb3JpYWxzRmlsZSIsImVuc3VyZUZpbGVzIiwiZXhpc3RzU3luYyIsIm1rZGlyU3luYyIsInJlY3Vyc2l2ZSIsIndyaXRlRmlsZVN5bmMiLCJKU09OIiwic3RyaW5naWZ5IiwiZGIiLCJnZXRVc2VycyIsInBhcnNlIiwicmVhZEZpbGVTeW5jIiwic2F2ZVVzZXJzIiwidXNlcnMiLCJnZXRNZW1vcmlhbHMiLCJzYXZlTWVtb3JpYWxzIiwibWVtb3JpYWxzIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(api)/./lib/db.ts\n");

/***/ }),

/***/ "(api)/./pages/api/memorial/create.ts":
/*!**************************************!*\
  !*** ./pages/api/memorial/create.ts ***!
  \**************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ handler)\n/* harmony export */ });\n/* harmony import */ var slugify__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! slugify */ \"slugify\");\n/* harmony import */ var slugify__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(slugify__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var uuid__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! uuid */ \"uuid\");\n/* harmony import */ var _lib_db__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../lib/db */ \"(api)/./lib/db.ts\");\n/* harmony import */ var _lib_auth__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../lib/auth */ \"(api)/./lib/auth.ts\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([uuid__WEBPACK_IMPORTED_MODULE_1__]);\nuuid__WEBPACK_IMPORTED_MODULE_1__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n\n\n\nfunction handler(req, res) {\n    if (req.method !== \"POST\") return res.status(405).end();\n    const token = req.cookies.token;\n    const payload = token ? (0,_lib_auth__WEBPACK_IMPORTED_MODULE_3__.verifyToken)(token) : null;\n    if (!payload) return res.status(401).json({\n        error: \"N\\xe3o autenticado\"\n    });\n    const { name, birthDate, deathDate, location, bio, photos = [], videos = [], messages = [] } = req.body || {};\n    if (!name) return res.status(400).json({\n        error: \"Nome \\xe9 obrigat\\xf3rio\"\n    });\n    const slug = slugify__WEBPACK_IMPORTED_MODULE_0___default()(name, {\n        lower: true,\n        strict: true\n    });\n    const existing = _lib_db__WEBPACK_IMPORTED_MODULE_2__.db.getMemorials();\n    if (existing.find((m)=>m.slug === slug)) return res.status(409).json({\n        error: \"J\\xe1 existe memorial com este nome (slug)\"\n    });\n    const memorial = {\n        id: (0,uuid__WEBPACK_IMPORTED_MODULE_1__.v4)(),\n        userId: payload.uid,\n        name,\n        slug,\n        birthDate,\n        deathDate,\n        location,\n        bio,\n        photos,\n        videos,\n        messages\n    };\n    existing.push(memorial);\n    _lib_db__WEBPACK_IMPORTED_MODULE_2__.db.saveMemorials(existing);\n    res.json({\n        ok: true,\n        slug\n    });\n}\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9wYWdlcy9hcGkvbWVtb3JpYWwvY3JlYXRlLnRzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7OztBQUM4QjtBQUNJO0FBQ2E7QUFDQztBQUVqQyxTQUFTSyxRQUFRQyxHQUFtQixFQUFFQyxHQUFvQjtJQUN2RSxJQUFJRCxJQUFJRSxNQUFNLEtBQUssUUFBUSxPQUFPRCxJQUFJRSxNQUFNLENBQUMsS0FBS0MsR0FBRztJQUNyRCxNQUFNQyxRQUFRTCxJQUFJTSxPQUFPLENBQUNELEtBQUs7SUFDL0IsTUFBTUUsVUFBVUYsUUFBUVAsc0RBQVdBLENBQUNPLFNBQVM7SUFDN0MsSUFBSSxDQUFDRSxTQUFTLE9BQU9OLElBQUlFLE1BQU0sQ0FBQyxLQUFLSyxJQUFJLENBQUM7UUFBRUMsT0FBTztJQUFrQjtJQUVyRSxNQUFNLEVBQUVDLElBQUksRUFBRUMsU0FBUyxFQUFFQyxTQUFTLEVBQUVDLFFBQVEsRUFBRUMsR0FBRyxFQUFFQyxTQUFTLEVBQUUsRUFBRUMsU0FBUyxFQUFFLEVBQUVDLFdBQVcsRUFBRSxFQUFFLEdBQUdqQixJQUFJa0IsSUFBSSxJQUFJLENBQUM7SUFDNUcsSUFBSSxDQUFDUixNQUFNLE9BQU9ULElBQUlFLE1BQU0sQ0FBQyxLQUFLSyxJQUFJLENBQUM7UUFBRUMsT0FBTztJQUFxQjtJQUVyRSxNQUFNVSxPQUFPekIsOENBQU9BLENBQUNnQixNQUFNO1FBQUVVLE9BQU87UUFBTUMsUUFBUTtJQUFLO0lBQ3ZELE1BQU1DLFdBQVd6Qix1Q0FBRUEsQ0FBQzBCLFlBQVk7SUFDaEMsSUFBSUQsU0FBU0UsSUFBSSxDQUFDQyxDQUFBQSxJQUFLQSxFQUFFTixJQUFJLEtBQUtBLE9BQU8sT0FBT2xCLElBQUlFLE1BQU0sQ0FBQyxLQUFLSyxJQUFJLENBQUM7UUFBRUMsT0FBTztJQUEwQztJQUV4SCxNQUFNaUIsV0FBcUI7UUFBRUMsSUFBSS9CLHdDQUFJQTtRQUFJZ0MsUUFBUXJCLFFBQVFzQixHQUFHO1FBQUVuQjtRQUFNUztRQUFNUjtRQUFXQztRQUFXQztRQUFVQztRQUFLQztRQUFRQztRQUFRQztJQUFTO0lBQ3hJSyxTQUFTUSxJQUFJLENBQUNKO0lBQ2Q3Qix1Q0FBRUEsQ0FBQ2tDLGFBQWEsQ0FBQ1Q7SUFDakJyQixJQUFJTyxJQUFJLENBQUM7UUFBRXdCLElBQUk7UUFBTWI7SUFBSztBQUM1QiIsInNvdXJjZXMiOlsid2VicGFjazovL21lbW9yaWFsLXZpcnR1YWwvLi9wYWdlcy9hcGkvbWVtb3JpYWwvY3JlYXRlLnRzP2NlMjkiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHR5cGUgeyBOZXh0QXBpUmVxdWVzdCwgTmV4dEFwaVJlc3BvbnNlIH0gZnJvbSAnbmV4dCc7XG5pbXBvcnQgc2x1Z2lmeSBmcm9tICdzbHVnaWZ5JztcbmltcG9ydCB7IHY0IGFzIHV1aWQgfSBmcm9tICd1dWlkJztcbmltcG9ydCB7IGRiLCBNZW1vcmlhbCB9IGZyb20gJy4uLy4uLy4uL2xpYi9kYic7XG5pbXBvcnQgeyB2ZXJpZnlUb2tlbiB9IGZyb20gJy4uLy4uLy4uL2xpYi9hdXRoJztcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gaGFuZGxlcihyZXE6IE5leHRBcGlSZXF1ZXN0LCByZXM6IE5leHRBcGlSZXNwb25zZSkge1xuICBpZiAocmVxLm1ldGhvZCAhPT0gJ1BPU1QnKSByZXR1cm4gcmVzLnN0YXR1cyg0MDUpLmVuZCgpO1xuICBjb25zdCB0b2tlbiA9IHJlcS5jb29raWVzLnRva2VuO1xuICBjb25zdCBwYXlsb2FkID0gdG9rZW4gPyB2ZXJpZnlUb2tlbih0b2tlbikgOiBudWxsO1xuICBpZiAoIXBheWxvYWQpIHJldHVybiByZXMuc3RhdHVzKDQwMSkuanNvbih7IGVycm9yOiAnTsOjbyBhdXRlbnRpY2FkbycgfSk7XG5cbiAgY29uc3QgeyBuYW1lLCBiaXJ0aERhdGUsIGRlYXRoRGF0ZSwgbG9jYXRpb24sIGJpbywgcGhvdG9zID0gW10sIHZpZGVvcyA9IFtdLCBtZXNzYWdlcyA9IFtdIH0gPSByZXEuYm9keSB8fCB7fTtcbiAgaWYgKCFuYW1lKSByZXR1cm4gcmVzLnN0YXR1cyg0MDApLmpzb24oeyBlcnJvcjogJ05vbWUgw6kgb2JyaWdhdMOzcmlvJyB9KTtcblxuICBjb25zdCBzbHVnID0gc2x1Z2lmeShuYW1lLCB7IGxvd2VyOiB0cnVlLCBzdHJpY3Q6IHRydWUgfSk7XG4gIGNvbnN0IGV4aXN0aW5nID0gZGIuZ2V0TWVtb3JpYWxzKCk7XG4gIGlmIChleGlzdGluZy5maW5kKG0gPT4gbS5zbHVnID09PSBzbHVnKSkgcmV0dXJuIHJlcy5zdGF0dXMoNDA5KS5qc29uKHsgZXJyb3I6ICdKw6EgZXhpc3RlIG1lbW9yaWFsIGNvbSBlc3RlIG5vbWUgKHNsdWcpJyB9KTtcblxuICBjb25zdCBtZW1vcmlhbDogTWVtb3JpYWwgPSB7IGlkOiB1dWlkKCksIHVzZXJJZDogcGF5bG9hZC51aWQsIG5hbWUsIHNsdWcsIGJpcnRoRGF0ZSwgZGVhdGhEYXRlLCBsb2NhdGlvbiwgYmlvLCBwaG90b3MsIHZpZGVvcywgbWVzc2FnZXMgfTtcbiAgZXhpc3RpbmcucHVzaChtZW1vcmlhbCk7XG4gIGRiLnNhdmVNZW1vcmlhbHMoZXhpc3RpbmcpO1xuICByZXMuanNvbih7IG9rOiB0cnVlLCBzbHVnIH0pO1xufVxuIl0sIm5hbWVzIjpbInNsdWdpZnkiLCJ2NCIsInV1aWQiLCJkYiIsInZlcmlmeVRva2VuIiwiaGFuZGxlciIsInJlcSIsInJlcyIsIm1ldGhvZCIsInN0YXR1cyIsImVuZCIsInRva2VuIiwiY29va2llcyIsInBheWxvYWQiLCJqc29uIiwiZXJyb3IiLCJuYW1lIiwiYmlydGhEYXRlIiwiZGVhdGhEYXRlIiwibG9jYXRpb24iLCJiaW8iLCJwaG90b3MiLCJ2aWRlb3MiLCJtZXNzYWdlcyIsImJvZHkiLCJzbHVnIiwibG93ZXIiLCJzdHJpY3QiLCJleGlzdGluZyIsImdldE1lbW9yaWFscyIsImZpbmQiLCJtIiwibWVtb3JpYWwiLCJpZCIsInVzZXJJZCIsInVpZCIsInB1c2giLCJzYXZlTWVtb3JpYWxzIiwib2siXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(api)/./pages/api/memorial/create.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next"], () => (__webpack_exec__("(api)/./node_modules/next/dist/build/webpack/loaders/next-route-loader/index.js?kind=PAGES_API&page=%2Fapi%2Fmemorial%2Fcreate&preferredRegion=&absolutePagePath=.%2Fpages%5Capi%5Cmemorial%5Ccreate.ts&middlewareConfigBase64=e30%3D!")));
module.exports = __webpack_exports__;

})();