import { api } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/endpoints";
import type { ApiResponse } from "@/types";
import type {
	LoginPayload,
	LoginResponse,
	RegisterPayload,
	RegisterResponse,
} from "./auth.types";

export const authService = {
	register: async (
		payload: RegisterPayload,
	): Promise<ApiResponse<RegisterResponse>> => {
		const res = await api.post<ApiResponse<RegisterResponse>>(
			API_ENDPOINTS.AUTH.REGISTER,
			payload,
		);
		return res.data;
	},

	login: async (
		payload: LoginPayload,
	): Promise<ApiResponse<LoginResponse>> => {
		const res = await api.post<ApiResponse<LoginResponse>>(
			API_ENDPOINTS.AUTH.LOGIN,
			payload,
		);
		return res.data;
	},
};
