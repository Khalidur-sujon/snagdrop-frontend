"use client";

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "./landing.data";

export function FaqSection() {
	return (
		<section className="border-t border-slate-200/80 bg-white py-16 sm:py-20">
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
					<div className="lg:col-span-4">
						<p className="text-xs font-bold tracking-wider text-[#059669] uppercase">
							FAQ
						</p>
						<h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
							Common questions.
						</h2>
						<p className="mt-3 text-sm leading-relaxed text-slate-600">
							How claims, limits, and counter checks behave in
							practice.
						</p>
					</div>

					<div className="lg:col-span-8">
						<Accordion
							defaultValue={["faq-0"]}
							className="w-full border-t border-slate-200/90"
						>
							{FAQS.map((item, idx) => (
								<AccordionItem
									key={item.q}
									value={`faq-${idx}`}
									className="border-slate-200/90"
								>
									<AccordionTrigger className="cursor-pointer py-4 text-left text-sm font-semibold text-slate-900 hover:text-[#047857] hover:no-underline sm:text-base data-[state=open]:text-[#047857]">
										{item.q}
									</AccordionTrigger>
									<AccordionContent className="pr-8 pb-4 text-sm leading-relaxed text-slate-600">
										{item.a}
									</AccordionContent>
								</AccordionItem>
							))}
						</Accordion>
					</div>
				</div>
			</div>
		</section>
	);
}
