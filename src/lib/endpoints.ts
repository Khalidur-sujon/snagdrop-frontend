export const API_ENDPOINTS = {
	HEALTH: "/health",
	AUTH: {
		REGISTER: "/auth/register",
		LOGIN: "/auth/login",
	},
	CAMPAIGNS: {
		PUBLIC_BY_SLUG: (slug: string) =>
			`/campaigns/public/${encodeURIComponent(slug)}`,
		LIST: "/campaigns",
		SUMMARY: "/campaigns/summary",
		BY_ID: (id: string) => `/campaigns/${encodeURIComponent(id)}`,
		CREATE: "/campaigns",
	},
	VOUCHERS: {
		SEARCH: "/vouchers/search",
		CLAIM: "/vouchers/claim",
		REDEEM: "/vouchers/redeem",
	},
} as const;
