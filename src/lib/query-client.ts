import { MutationCache, QueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/api";

export function makeQueryClient() {
	return new QueryClient({
		mutationCache: new MutationCache({
			onError: (error, _variables, _context, mutation) => {
				if (mutation.meta?.skipGlobalError) return;
				toast.error(getErrorMessage(error));
			},
		}),
		defaultOptions: {
			queries: {
				staleTime: 30 * 1000, // 30 seconds
				retry: 1,
				refetchOnWindowFocus: false,
			},
		},
	});
}
