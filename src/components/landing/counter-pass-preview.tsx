"use client";

import { useState } from "react";
import { Clock } from "lucide-react";
import { LANDING_META } from "./landing.data";

export function CounterPassPreview() {
	const [redeemed, setRedeemed] = useState(false);
	const pass = LANDING_META.samplePass;

	return (
		<div className="group relative mx-auto max-w-sm rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-200/60 transition-all duration-300 hover:border-emerald-300/80 hover:shadow-2xl hover:shadow-emerald-900/10 motion-safe:hover:-translate-y-1">
			<div
				className={`pointer-events-none absolute inset-x-6 top-0 h-px transition-opacity duration-300 ${
					redeemed
						? "bg-slate-200 opacity-60"
						: "bg-linear-to-r from-transparent via-emerald-500/70 to-transparent opacity-100"
				}`}
			/>

			<div className="flex items-center justify-between gap-2">
				<div>
					<p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
						Counter Preview
					</p>
					<h2 className="mt-0.5 text-base font-bold text-slate-900">
						{pass.merchant}
					</h2>
				</div>
			</div>

			<div
				className={`mt-5 rounded-xl p-4 ring-1 transition-colors duration-300 ring-inset ${
					redeemed
						? "bg-slate-50 ring-slate-200"
						: "bg-emerald-50/70 ring-emerald-200/70"
				}`}
			>
				<p
					className={`text-xs font-semibold tracking-wide uppercase ${
						redeemed ? "text-slate-500" : "text-[#047857]"
					}`}
				>
					Customer Deal
				</p>
				<p className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
					{pass.offer}
				</p>
				<p className="mt-1 text-xs text-slate-600">
					{redeemed ? pass.redeemedNote : pass.note}
				</p>
			</div>

			<div className="relative my-5 flex items-center">
				<div className="h-px flex-1 border-t border-dashed border-slate-300 transition-colors group-hover:border-emerald-300" />
				<span className="mx-3 text-[11px] font-medium tracking-widest text-slate-400 uppercase">
					One-Time Pass
				</span>
				<div className="h-px flex-1 border-t border-dashed border-slate-300 transition-colors group-hover:border-emerald-300" />
			</div>

			<div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center transition-colors group-hover:bg-white">
				<p className="text-[11px] font-medium tracking-wider text-slate-500 uppercase">
					{redeemed ? "Redeemed Code" : "Active Code"}
				</p>
				<p
					className={`mt-1 font-mono text-xl font-bold tracking-widest transition-all duration-300 ${
						redeemed
							? "scale-95 text-slate-400 line-through decoration-slate-400/70"
							: "scale-100 text-slate-900"
					}`}
				>
					{pass.code}
				</p>
			</div>

			<div className="mt-4 flex items-center justify-between text-xs text-slate-500">
				<span className="inline-flex items-center gap-1">
					<Clock className="h-3.5 w-3.5 text-slate-400" />
					{pass.expiry}
				</span>
			</div>
		</div>
	);
}
