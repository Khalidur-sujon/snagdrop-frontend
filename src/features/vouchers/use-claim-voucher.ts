"use client";

import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleFormSubmitError } from "@/lib/form-errors";
import { useClaimVoucherMutation } from "./voucher.mutations";
import {
	claimCustomerSchema,
	type ClaimCustomerFormValues,
} from "./voucher.schema";
import type {
	ClaimVoucherPayload,
	ClaimVoucherResponse,
} from "./voucher.types";

const CLAIM_VOUCHER_FIELDS: readonly (keyof ClaimCustomerFormValues)[] = [
	"name",
	"email",
	"phone",
];

interface UseClaimVoucherOptions {
	campaignId: string;
	onSuccess?: (voucher: ClaimVoucherResponse) => void;
}

export function useClaimVoucher({
	campaignId,
	onSuccess,
}: UseClaimVoucherOptions) {
	const [formError, setFormError] = useState<string | null>(null);
	const claimVoucherMutation = useClaimVoucherMutation();

	const form = useForm<ClaimCustomerFormValues>({
		resolver: zodResolver(
			claimCustomerSchema,
		) as Resolver<ClaimCustomerFormValues>,
		defaultValues: {
			name: "",
			email: "",
			phone: "",
		},
	});

	const clearFormError = () => {
		setFormError((prev) => (prev ? null : prev));
	};

	function onSubmit(values: ClaimCustomerFormValues) {
		setFormError(null);
		claimVoucherMutation.reset();
		form.clearErrors();

		const payload: ClaimVoucherPayload = {
			campaignId,
			name: values.name,
			email: values.email,
			phone: values.phone,
		};

		claimVoucherMutation.mutate(payload, {
			onSuccess: ({ data }) => {
				form.reset();
				onSuccess?.({
					code: data.code,
				});
			},
			onError: (err) => {
				handleFormSubmitError(
					err,
					form.setError,
					CLAIM_VOUCHER_FIELDS,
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
			form.formState.isSubmitting || claimVoucherMutation.isPending,
		handleFormSubmit: form.handleSubmit(onSubmit),
	};
}
