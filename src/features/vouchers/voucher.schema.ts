import { z } from "zod";

export const claimCustomerSchema = z.object({
	name: z
		.string()
		.trim()
		.min(1, "Name is required.")
		.max(70, "Name must be at most 70 characters."),
	email: z
		.email("Enter a valid email address.")
		.trim()
		.toLowerCase()
		.min(1, "Email address is required.")
		.max(255, "Email address must be at most 255 characters."),
	phone: z
		.string()
		.trim()
		.min(7, "Phone number must be at least 7 digits.")
		.max(20, "Phone number must be at most 20 characters.")
		.regex(/^\+?[\d\s\-()]+$/, "Enter a valid phone number."),
});

export type ClaimCustomerFormValues = z.infer<typeof claimCustomerSchema>;
