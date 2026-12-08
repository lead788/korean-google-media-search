'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchGoogleImages: { path: "/rest/google_image_search", method: "POST" },
	searchGoogleNews: { path: "/rest/google_news_search", method: "POST" },
	searchGoogleShopping: { path: "/rest/google_shopping_search", method: "POST" },
	searchGoogleMaps: { path: "/rest/google_maps_search", method: "POST" },
	checkGoogleRank: { path: "/rest/google_rank_check", method: "POST" },
};

/** 이미지 검색 */
function searchGoogleImages(input, options) {
	return request(OPS.searchGoogleImages, input, options);
}

/** 뉴스 검색 */
function searchGoogleNews(input, options) {
	return request(OPS.searchGoogleNews, input, options);
}

/** 쇼핑 검색 */
function searchGoogleShopping(input, options) {
	return request(OPS.searchGoogleShopping, input, options);
}

/** 지도 장소 검색 */
function searchGoogleMaps(input, options) {
	return request(OPS.searchGoogleMaps, input, options);
}

/** 검색 순위 확인 */
function checkGoogleRank(input, options) {
	return request(OPS.checkGoogleRank, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchGoogleImages: bind(searchGoogleImages),
		searchGoogleNews: bind(searchGoogleNews),
		searchGoogleShopping: bind(searchGoogleShopping),
		searchGoogleMaps: bind(searchGoogleMaps),
		checkGoogleRank: bind(checkGoogleRank),
	};
}

module.exports = searchGoogleImages;
module.exports.default = searchGoogleImages;
Object.assign(module.exports, { searchGoogleImages, searchGoogleNews, searchGoogleShopping, searchGoogleMaps, checkGoogleRank, createClient, ApickError });
