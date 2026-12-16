import axios from "axios";
import type { ApiErrorResponse, FieldValidationError } from "@/types";

const TOKEN_KEY = "snagdrop_merchant_token";

export interface ApiError extends Error {
	status?: number;
	errorType?: string;
	fieldErrors: FieldValidationError[];
	friendlyMessage: string;
}

export const authStorage = {
	getToken: () => {
		if (typeof window === "undefined") return null;
		return localStorage.getItem(TOKEN_KEY);
	},
	setToken: (token: string) => {
		if (typeof window !== "undefined") {
			localStorage.setItem(TOKEN_KEY, token);
		}
	},
	clearToken: () => {
		if (typeof window !== "undefined") {
			localStorage.removeItem(TOKEN_KEY);
		}
	},
};

export const api = axios.create({
	baseURL:
		process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api",
	headers: {
		"Content-Type": "application/json",
	},
	timeout: 10000,
});

api.interceptors.request.use((config) => {
	const token = authStorage.getToken();
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

function extractFieldErrors(
	details:
		| FieldValidationError[]
		| Record<string, unknown>
		| null
		| undefined,
): FieldValidationError[] {
	if (!Array.isArray(details)) return [];
	return details.filter(
		(item): item is FieldValidationError =>
			typeof item === "object" &&
			item !== null &&
			typeof item.field === "string" &&
			typeof item.message === "string",
	);
}

function getFriendlyErrorMessage(
	error: unknown,
	fieldErrors: FieldValidationError[],
): string {
	if (!axios.isAxiosError<ApiErrorResponse>(error)) {
		return "Something went wrong. Please try again.";
	}

	if (!error.response) {
		return "Could not reach the server. Please check your connection and try again.";
	}

	const payload = error.response.data;

	if (payload?.error?.type === "VALIDATION_ERROR" && fieldErrors.length > 0) {
		return fieldErrors.map((f) => `${f.field}: ${f.message}`).join(", ");
	}

	if (
		typeof payload?.message === "string" &&
		payload.message.trim().length > 0
	) {
		return payload.message;
	}

	return "Request failed. Please try again.";
}

api.interceptors.response.use(
	(response) => response,
	(error) => {
		const status = axios.isAxiosError<ApiErrorResponse>(error)
			? error.response?.status
			: undefined;

		const payload = axios.isAxiosError<ApiErrorResponse>(error)
			? error.response?.data
			: undefined;

		const fieldErrors = extractFieldErrors(payload?.error?.details);
		const friendlyMessage = getFriendlyErrorMessage(error, fieldErrors);

		if (
			status === 401 &&
			typeof window !== "undefined" &&
			window.location.pathname.startsWith("/dashboard")
		) {
			authStorage.clearToken();
			window.location.href = "/login";
		}

		const enrichedError = error as ApiError;
		enrichedError.status = status;
		enrichedError.errorType = payload?.error?.type;
		enrichedError.fieldErrors = fieldErrors;
		enrichedError.friendlyMessage = friendlyMessage;

		return Promise.reject(enrichedError);
	},
);

export function getErrorMessage(
	error: unknown,
	fallback = "Something went wrong. Please try again.",
): string {
	if (axios.isAxiosError<{ message?: string | string[] }>(error)) {
		const msg = error.response?.data?.message;
		if (Array.isArray(msg)) {
			return msg[0] || fallback;
		}
		if (typeof msg === "string" && msg.trim()) {
			return msg;
		}
		return error.message || fallback;
	}

	if (error instanceof Error && error.message) {
		return error.message;
	}

	return fallback;
}
