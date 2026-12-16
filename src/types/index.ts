export interface PaginationMeta {
	page: number;
	limit: number;
	totalItems: number;
	totalPages: number;
}

export interface ErrorMeta {
	timestamp: string;
	[key: string]: unknown;
}

export interface FieldValidationError {
	field: string;
	message: string;
}

export interface ApiErrorDetail {
	type: string;
	details: FieldValidationError[] | Record<string, unknown> | null;
}

export interface ApiResponse<T, M = Record<string, unknown>> {
	code: number;
	message: string;
	data: T;
	meta?: M;
}

export interface ApiErrorResponse {
	code: number;
	message: string;
	error?: ApiErrorDetail;
	meta?: ErrorMeta;
}
