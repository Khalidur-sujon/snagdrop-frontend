"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ActionButtonSize = "sm" | "md" | "lg";

const SIZE_CLASSES: Record<ActionButtonSize, string> = {
	sm: "h-9 px-3.5 text-xs",
	md: "h-11 px-4 text-sm sm:h-12 sm:px-6 sm:text-[15px]",
	lg: "h-12 px-6 text-base sm:h-14 sm:px-8",
};

interface ActionButtonProps {
	label: string;
	disabled?: boolean;
	type?: "button" | "submit" | "reset";
	size?: ActionButtonSize;
	fullWidth?: boolean;
	icon?: React.ReactNode;
	iconPosition?: "left" | "right";
	onClick?: React.MouseEventHandler<HTMLButtonElement>;
	className?: string;
}

export function ActionButton({
	label,
	disabled = false,
	type = "button",
	size = "md",
	fullWidth = true,
	icon,
	iconPosition = "left",
	onClick,
	className,
}: ActionButtonProps) {
	return (
		<Button
			type={type}
			disabled={disabled}
			onClick={onClick}
			className={cn(
				"group relative overflow-hidden rounded-xl font-bold shadow-sm transition-all duration-200 ease-out",
				SIZE_CLASSES[size],
				fullWidth ? "w-full" : "w-full sm:w-auto",
				disabled
					? "disabled:cursor-not-allowed disabled:pointer-events-auto disabled:select-none disabled:bg-slate-200 disabled:text-slate-600 disabled:shadow-none"
					: "cursor-pointer bg-emerald-600 text-white shadow-emerald-900/10 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-md hover:shadow-emerald-700/20 active:translate-y-0 active:scale-[0.985]",
				"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 focus-visible:ring-offset-2",
				className,
			)}
		>
			{/* Subtle premium sheen on hover */}
			{!disabled && (
				<span
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 -translate-x-full from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
				/>
			)}

			<span className="relative z-10 inline-flex items-center justify-center gap-2">
				{icon && iconPosition === "left" && (
					<span className="inline-flex shrink-0 items-center transition-transform duration-200 group-hover:-translate-x-0.5">
						{icon}
					</span>
				)}
				<span className="truncate">{label}</span>
				{icon && iconPosition === "right" && (
					<span className="inline-flex shrink-0 items-center transition-transform duration-200 group-hover:translate-x-0.5">
						{icon}
					</span>
				)}
			</span>
		</Button>
	);
}
