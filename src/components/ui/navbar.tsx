// src/components/ui/navbar.tsx
"use client";

import React from "react";
import Link from "next/link";
import { Ticket } from "lucide-react";

export function Navbar({
	children,
	className = "",
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<header
			className={`sticky top-0 z-30 border-b border-slate-200/80 bg-[#F8FAFC]/90 backdrop-blur-md ${className}`}
		>
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
				{children}
			</div>
		</header>
	);
}

export function NavbarBrand({ href = "/" }: { href?: string }) {
	return (
		<Link
			href={href}
			className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900"
		>
			<span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#059669] text-white shadow-xs">
				<Ticket className="h-4 w-4" />
			</span>
			<span>SnagDrop</span>
		</Link>
	);
}

export function NavbarNav({ children }: { children: React.ReactNode }) {
	return <nav className="hidden items-center gap-1 md:flex">{children}</nav>;
}

export function NavbarActions({ children }: { children: React.ReactNode }) {
	return <div className="flex items-center gap-2 sm:gap-3">{children}</div>;
}
