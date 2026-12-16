import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authStorage } from "@/lib/api";
import { authService } from "./auth.service";
import type { LoginPayload, RegisterPayload } from "./auth.types";

type RouterInstance = ReturnType<typeof useRouter>;

function completeAuthSession(
	router: RouterInstance,
	accessToken?: string,
	redirectTo = "/dashboard",
) {
	if (!accessToken) {
		throw new Error("Missing access token in authentication response");
	}

	authStorage.setToken(accessToken);
	router.push(redirectTo);
	router.refresh();
}

export function useRegisterMutation() {
	const router = useRouter();

	return useMutation({
		meta: { skipGlobalError: true },
		mutationFn: async (payload: RegisterPayload) => {
			const res = await authService.register(payload);

			return {
				accessToken: res.data.accessToken,
				merchant: res.data.merchant,
				message: res.message,
			};
		},
		onSuccess: ({ accessToken }) => {
			completeAuthSession(router, accessToken);
		},
	});
}

export function useLoginMutation() {
	const router = useRouter();

	return useMutation({
		meta: { skipGlobalError: true },
		mutationFn: async (payload: LoginPayload) => {
			const res = await authService.login(payload);

			return {
				accessToken: res.data.accessToken,
				message: res.message,
			};
		},
		onSuccess: ({ accessToken }) => {
			completeAuthSession(router, accessToken);
		},
	});
}
