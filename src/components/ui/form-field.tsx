"use client";

import React from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FormFieldProps {
	id: string;
	label: string;
	type?: React.HTMLInputTypeAttribute;
	placeholder?: string;
	autoComplete?: string;
	icon?: React.ReactNode;
	rightElement?: React.ReactNode;
	registration: UseFormRegisterReturn;
	error?: FieldError;
}

function FormField({
	id,
	label,
	type = "text",
	placeholder,
	autoComplete,
	icon,
	rightElement,
	registration,
	error,
}: FormFieldProps) {
	return (
		<div className="space-y-1.5">
			<Label
				htmlFor={id}
				className="text-xs font-semibold uppercase tracking-wider text-slate-600"
			>
				{label}
			</Label>
			<div className="relative">
				{icon && (
					<span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400">
						{icon}
					</span>
				)}
				<Input
					id={id}
					type={type}
					autoComplete={autoComplete}
					placeholder={placeholder}
					{...registration}
					className={`h-11 rounded-xl border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-emerald-600 focus-visible:ring-emerald-500/20 ${
						icon ? "pl-10" : "pl-3.5"
					} ${rightElement ? "pr-10" : "pr-3.5"}`}
				/>
				{rightElement && (
					<div className="absolute top-1/2 right-3 -translate-y-1/2">
						{rightElement}
					</div>
				)}
			</div>
			{error && (
				<p className="text-xs font-medium text-red-600">
					{error.message}
				</p>
			)}
		</div>
	);
}

export default FormField;
