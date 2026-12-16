"use client";

import React from "react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";

interface AppModalProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	title: string;
	description?: string;
	children: React.ReactNode;
	contentClassName?: string;
}

export function AppModal({
	open,
	onOpenChange,
	title,
	description,
	children,
	contentClassName = "max-h-[90vh] overflow-y-auto rounded-3xl border-slate-200 bg-white p-6 sm:max-w-2xl sm:p-7",
}: AppModalProps) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className={contentClassName}>
				<DialogHeader className="text-left">
					<DialogTitle className="text-lg font-bold text-slate-900">
						{title}
					</DialogTitle>
					{description && (
						<DialogDescription className="text-xs text-slate-500">
							{description}
						</DialogDescription>
					)}
				</DialogHeader>

				{children}
			</DialogContent>
		</Dialog>
	);
}
