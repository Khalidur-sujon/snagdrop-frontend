"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleFormSubmitError } from "@/lib/form-errors";
import { useLoginMutation } from "./auth.mutations";
import { loginSchema, type LoginFormValues } from "./auth.schema";
import { toast } from "sonner";

const LOGIN_FIELDS: readonly (keyof LoginFormValues)[] = ["email", "password"];

export function useLogin() {
	const [showPassword, setShowPassword] = useState(false);
	const [formError, setFormError] = useState<string | null>(null);
	const loginMutation = useLoginMutation();

	const form = useForm<LoginFormValues>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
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

	function onSubmit(values: LoginFormValues) {
		setFormError(null);
		loginMutation.reset();
		form.clearErrors();

		loginMutation.mutate(values, {
			onSuccess: ({ message }) => {
				form.reset();
				setShowPassword(false);
				toast.success(
					message || `Welcome! You have been logged in successfully.`,
				);
			},
			onError: (err) => {
				handleFormSubmitError(
					err,
					form.setError,
					LOGIN_FIELDS,
					setFormError,
				);
			},
		});
	}

	return {
		...form,
		formError,
		clearFormError,
		isSubmitting: form.formState.isSubmitting || loginMutation.isPending,
		showPassword,
		toggleShowPassword,
		handleFormSubmit: form.handleSubmit(onSubmit),
	};
}
