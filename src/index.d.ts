export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface SearchGoogleImagesInput {
	/** 검색어입니다. 500자를 넘는 부분은 잘라서 검색합니다. 예: `제주도 바다` */
	keyword: string;
	/** 결과 페이지 번호 1~5입니다. 생략하거나 숫자가 아니면 1입니다. 1페이지는 1~20번째, 5페이지는 81~100번째 결과입니다. 6 이상이면 범위 오류입니다. */
	page?: number;
}
/** 이미지 검색 */
export function searchGoogleImages(input: SearchGoogleImagesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface SearchGoogleNewsInput {
	/** 검색어 1~200자입니다. 앞뒤 공백은 지웁니다. 예: `반도체 수출` */
	keyword: string;
	/** 결과 페이지 번호 1~10입니다. 생략하거나 숫자가 아니면 1, 10보다 크면 10으로 조회합니다. 페이지마다 약 10건씩 이어집니다. */
	page?: number;
}
/** 뉴스 검색 */
export function searchGoogleNews(input: SearchGoogleNewsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface SearchGoogleShoppingInput {
	/** 검색어 1~200자입니다. 상품명·모델명을 구체적으로 넣을수록 결과가 정확합니다. 예: `무선 이어폰`, `노이즈캔슬링 블루투스 이어폰` */
	keyword: string;
	/** 결과 페이지 번호 1~10입니다. 생략하거나 숫자가 아니면 1, 10보다 크면 10으로 조회합니다. 페이지마다 약 20건씩 이어집니다. */
	page?: number;
}
/** 쇼핑 검색 */
export function searchGoogleShopping(input: SearchGoogleShoppingInput, options?: ApickOptions): Promise<ApickResponse>;

export interface SearchGoogleMapsInput {
	/** 장소 검색어 1~200자입니다. 지역명 + 업종·상호 형태를 권장합니다. 예: `강남역 카페` */
	keyword: string;
}
/** 지도 장소 검색 */
export function searchGoogleMaps(input: SearchGoogleMapsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CheckGoogleRankInput {
	/** 순위를 확인할 검색어 1~200자입니다. 예: `주소 검색 API` */
	keyword: string;
	/** 순위를 확인할 도메인입니다. `apick.app`처럼 도메인만 보내도 되고 `https://www.apick.app/dev_guide`처럼 주소를 보내도 도메인만 뽑아 씁니다. 앞의 `www.`는 지우며, `blog.apick.app` 같은 하위 도메인 결과도 함께 찾습니다. */
	domain: string;
}
/** 검색 순위 확인 */
export function checkGoogleRank(input: CheckGoogleRankInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	searchGoogleImages(input: SearchGoogleImagesInput, options?: ApickOptions): Promise<ApickResponse>;
	searchGoogleNews(input: SearchGoogleNewsInput, options?: ApickOptions): Promise<ApickResponse>;
	searchGoogleShopping(input: SearchGoogleShoppingInput, options?: ApickOptions): Promise<ApickResponse>;
	searchGoogleMaps(input: SearchGoogleMapsInput, options?: ApickOptions): Promise<ApickResponse>;
	checkGoogleRank(input: CheckGoogleRankInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof searchGoogleImages;
export default main;
