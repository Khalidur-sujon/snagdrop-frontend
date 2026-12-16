import { z } from "zod";

export const registerSchema = z.object({
	name: z
		.string()
		.trim()
		.min(1, "Your full name is required.")
		.max(100, "Name must be at most 100 characters."),
	businessName: z
		.string()
		.trim()
		.min(1, "Business or store name is required.")
		.max(150, "Business name must be at most 150 characters."),
	email: z
		.email("Please enter a valid business email address.")
		.trim()
		.toLowerCase()
		.max(255, "Email must be at most 255 characters."),
	password: z
		.string()
		.min(8, "Password must be at least 8 characters.")
		.max(72, "Password must be at most 72 characters."),
});

export const loginSchema = z.object({
	email: z.email("Please enter a valid business email address."),
	password: z
		.string()
		.min(6, "Password must be at least 6 characters.")
		.max(72, "Password must be at most 72 characters."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export type RegisterFormValues = z.infer<typeof registerSchema>;

export function extractApiError(err: unknown): {
	status?: number;
	message?: string;
} {
	if (typeof err !== "object" || err === null || !("response" in err)) {
		return {};
	}

	const response = (
		err as {
			response?: {
				status?: number;
				data?: { message?: string | string[] };
			};
		}
	).response;

	const rawMessage = response?.data?.message;
	const message = Array.isArray(rawMessage)
		? rawMessage.join(", ")
		: rawMessage;

	return {
		status: response?.status,
		message,
	};
}
