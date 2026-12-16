"use client";

import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { handleFormSubmitError } from "@/lib/form-errors";
import { useCreateCampaignMutation } from "./campaign.mutations";
import {
	createCampaignSchema,
	type CreateCampaignFormValues,
	type CreateCampaignParsedValues,
} from "./campaign.schema";
import type { CreateCampaignPayload } from "./campaign.types";

const CREATE_CAMPAIGN_FIELDS: readonly (keyof CreateCampaignFormValues)[] = [
	"title",
	"description",
	"discountType",
	"discountValue",
	"totalQuantity",
	"startsAt",
	"expiresAt",
];

function toIsoString(value: string): string {
	const parsed = new Date(value);
	return Number.isNaN(parsed.getTime()) ? value : parsed.toISOString();
}

export function useCreateCampaign() {
	const [formError, setFormError] = useState<string | null>(null);
	const createCampaignMutation = useCreateCampaignMutation();

	const form = useForm<
		CreateCampaignFormValues,
		unknown,
		CreateCampaignParsedValues
	>({
		resolver: zodResolver(createCampaignSchema) as Resolver<
			CreateCampaignFormValues,
			unknown,
			CreateCampaignParsedValues
		>,
		defaultValues: {
			title: "",
			description: "",
			discountType: "percentage",
			discountValue: 10,
			totalQuantity: 100,
			startsAt: "",
			expiresAt: "",
		},
	});

	const clearFormError = () => {
		setFormError((prev) => (prev ? null : prev));
	};

	function onSubmit(values: CreateCampaignParsedValues) {
		setFormError(null);
		createCampaignMutation.reset();
		form.clearErrors();

		const normalizedDescription =
			values.description && values.description.trim().length > 0
				? values.description.trim()
				: null;

		const payload: CreateCampaignPayload = {
			title: values.title,
			description: normalizedDescription,
			discountType: values.discountType,
			discountValue: values.discountValue,
			totalQuantity: values.totalQuantity,
			startsAt: toIsoString(values.startsAt),
			expiresAt: toIsoString(values.expiresAt),
		};

		createCampaignMutation.mutate(payload, {
			onSuccess: ({ message }) => {
				form.reset();
				toast.success(message || `Campaign  created successfully.`);
			},
			onError: (err) => {
				handleFormSubmitError(
					err,
					form.setError,
					CREATE_CAMPAIGN_FIELDS,
					setFormError,
				);
			},
		});
	}

	return {
		...form,
		formError,
		clearFormError,
		isSubmitting:
			form.formState.isSubmitting || createCampaignMutation.isPending,
		handleFormSubmit: form.handleSubmit(onSubmit),
	};
}
