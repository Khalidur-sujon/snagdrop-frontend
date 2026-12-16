import { z } from "zod";
import { CAMPAIGN_DISCOUNT_TYPES } from "./campaign.types";

export const createCampaignSchema = z
	.object({
		title: z
			.string()
			.trim()
			.min(1, "Title is required")
			.max(150, "Title must be at most 150 characters")
			.regex(/[a-zA-Z]/, "Title must contain at least one letter"),
		description: z
			.string()
			.trim()
			.max(1000, "Description must be at most 1000 characters")
			.optional()
			.nullable(),
		discountType: z.enum(CAMPAIGN_DISCOUNT_TYPES, {
			message: "Discount type is required",
		}),
		discountValue: z.coerce
			.number({ message: "Discount value must be a number" })
			.int("Discount value must be a whole number")
			.min(1, "Discount value must be at least 1")
			.max(5000, "Discount value must be at most 5000"),
		totalQuantity: z.coerce
			.number({ message: "Total quantity must be a number" })
			.int("Total quantity must be a whole number")
			.min(1, "Total quantity must be at least 1"),
		startsAt: z.string().min(1, "Start date is required"),
		expiresAt: z.string().min(1, "Expiry date is required"),
	})
	.superRefine((data, ctx) => {
		if (data.discountType === "percentage" && data.discountValue > 100) {
			ctx.addIssue({
				code: "custom",
				path: ["discountValue"],
				message: "Percentage discount cannot exceed 100",
			});
		}

		const start = new Date(data.startsAt);
		const end = new Date(data.expiresAt);

		if (
			!Number.isNaN(start.getTime()) &&
			!Number.isNaN(end.getTime()) &&
			end <= start
		) {
			ctx.addIssue({
				code: "custom",
				path: ["expiresAt"],
				message: "Expiry date must be after start date",
			});
		}
	});

export type CreateCampaignFormValues = z.input<typeof createCampaignSchema>;
export type CreateCampaignParsedValues = z.output<typeof createCampaignSchema>;
