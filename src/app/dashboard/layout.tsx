"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { authStorage } from "@/lib/api";
import { Navbar, NavbarActions, NavbarBrand } from "@/components/ui/navbar";
import { ActionButton } from "@/components/ui/action-button"; // ঠিক path দিয়ে নিও

export default function DashboardLayout({
	children,
}: {
	children: React.ReactNode;
}) {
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

	return (
		<div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
			{/* Top Merchant Bar */}
			<Navbar className="bg-white/95">
				<NavbarBrand />

				<NavbarActions>
					<ActionButton
						label="Sign out"
						variant="destructive"
						size="sm"
						fullWidth={false}
						icon={<LogOut className="h-3.5 w-3.5" />}
						onClick={handleLogout}
						className="rounded-lg font-semibold text-slate-600"
					/>
				</NavbarActions>
			</Navbar>

			{/* Main Dashboard Content */}
			<main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
				{children}
			</main>
		</div>
	);
}
