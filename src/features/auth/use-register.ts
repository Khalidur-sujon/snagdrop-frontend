"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { handleFormSubmitError } from "@/lib/form-errors";
import { useRegisterMutation } from "./auth.mutations";
import { registerSchema, type RegisterFormValues } from "./auth.schema";

const REGISTER_FIELDS: readonly (keyof RegisterFormValues)[] = [
	"name",
	"businessName",
	"email",
	"password",
];

export function useRegister() {
	const [showPassword, setShowPassword] = useState(false);
	const [formError, setFormError] = useState<string | null>(null);
	const registerMutation = useRegisterMutation();

	const form = useForm<RegisterFormValues>({
		resolver: zodResolver(registerSchema),
		defaultValues: {
			name: "",
			businessName: "",
			email: "",
			password: "",
		},
	});

	const clearFormError = () => {
		setFormError((prev) => (prev ? null : prev));
	};

	const toggleShowPassword = () => {
		setShowPassword((prev) => !prev);
	};

	function onSubmit(values: RegisterFormValues) {
		setFormError(null);
		registerMutation.reset();
		form.clearErrors();

		registerMutation.mutate(values, {
			onSuccess: ({ message, merchant }) => {
				form.reset();
				setShowPassword(false);
				toast.success(
					message ||
						`Welcome, ${merchant.businessName}! Account created successfully.`,
				);
			},
			onError: (err) => {
				handleFormSubmitError(
					err,
					form.setError,
					REGISTER_FIELDS,
					setFormError,
				);
			},
		});
	}

	return {
		...form,
		formError,
		clearFormError,
		isSubmitting: form.formState.isSubmitting || registerMutation.isPending,
		showPassword,
		toggleShowPassword,
		handleFormSubmit: form.handleSubmit(onSubmit),
	};
}
