import axios from "axios";

const TOKEN_KEY = "snagdrop_merchant_token";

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

// Attach JWT token automatically on merchant requests
api.interceptors.request.use((config) => {
	const token = authStorage.getToken();
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

// Handle expired/invalid token cleanly
api.interceptors.response.use(
	(response) => response,
	(error) => {
		if (
			error.response?.status === 401 &&
			typeof window !== "undefined" &&
			window.location.pathname.startsWith("/dashboard")
		) {
			authStorage.clearToken();
			window.location.href = "/login";
		}
		return Promise.reject(error);
	},
);
