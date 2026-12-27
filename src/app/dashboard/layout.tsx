"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutGrid, LogOut, ScanLine, Ticket } from "lucide-react";
import { authStorage } from "@/lib/api";

export default function DashboardLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const pathname = usePathname();
	const router = useRouter();
	const [authorized, setAuthorized] = useState(false);

	useEffect(() => {
		const token = authStorage.getToken();
		if (!token) {
			router.replace("/login");
			return;
		}
		setAuthorized(true);
	}, [router]);

	function handleLogout() {
		authStorage.clearToken();
		router.push("/login");
		router.refresh();
	}

	if (!authorized) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-slate-500">
				<div className="flex items-center gap-2.5 text-sm font-medium">
					<span className="h-4 w-4 animate-spin rounded-full border-2 border-[#059669] border-t-transparent" />
					<span>Loading merchant workspace...</span>
				</div>
			</div>
		);
	}

	const navItems = [
		{
			href: "/dashboard",
			label: "Campaigns",
			icon: LayoutGrid,
			active: pathname === "/dashboard",
		},
		{
			href: "/dashboard/redeem",
			label: "Redeem Code",
			icon: ScanLine,
			active: pathname.startsWith("/dashboard/redeem"),
		},
	];

	return (
		<div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
			{/* Top Merchant Bar */}
			<header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
				<div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
					<div className="flex items-center gap-6">
						<Link
							href="/dashboard"
							className="flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-900"
						>
							<span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#059669] text-white shadow-2xs">
								<Ticket className="h-4 w-4" />
							</span>
							<span>SnagDrop</span>
						</Link>

						<nav className="flex items-center gap-1.5">
							{navItems.map((item) => {
								const Icon = item.icon;
								return (
									<Link
										key={item.href}
										href={item.href}
										className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
											item.active
												? "bg-emerald-50 text-[#047857] ring-1 ring-inset ring-emerald-600/20"
												: "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
										}`}
									>
										<Icon className="h-4 w-4" />
										<span>{item.label}</span>
									</Link>
								);
							})}
						</nav>
					</div>

					<button
						type="button"
						onClick={handleLogout}
						className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
					>
						<LogOut className="h-3.5 w-3.5" />
						<span>Sign out</span>
					</button>
				</div>
			</header>

			{/* Main Dashboard Content */}
			<main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
				{children}
			</main>
		</div>
	);
}
