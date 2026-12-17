import { api } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/endpoints";
import type { ApiResponse } from "@/types";
import type {
	ClaimVoucherPayload,
	ClaimVoucherResponse,
} from "./voucher.types";

export const voucherService = {
	claim: async (
		payload: ClaimVoucherPayload,
	): Promise<ApiResponse<ClaimVoucherResponse>> => {
		const res = await api.post<ApiResponse<ClaimVoucherResponse>>(
			API_ENDPOINTS.VOUCHERS.CLAIM,
			payload,
		);
		return res.data;
	},
};
