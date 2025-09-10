"use client";

import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';

export function FallingHearts({ className }: { className?: string }) {
	const ref = useRef<HTMLDivElement | null>(null);

	const hearts = useMemo(() => {
		return Array.from({ length: 24 }).map((_, i) => {
			const left = `${Math.floor(Math.random() * 100)}%`;
			const delay = Math.random() * 6;
			const duration = 6 + Math.random() * 6;
			const size = 12 + Math.floor(Math.random() * 18);
			const opacity = 0.22 + Math.random() * 0.22;
			return { i, left, delay, duration, size, opacity };
		});
	}, []);

	useEffect(() => {
		if (!ref.current) return;
		const ctx = gsap.context(() => {
			const items = Array.from(ref.current!.querySelectorAll('[data-heart]')) as HTMLElement[];
			items.forEach((el) => {
				const d = Number(el.dataset.duration);
				const delay = Number(el.dataset.delay);
				gsap.fromTo(el, { y: -40 }, { y: (ref.current?.clientHeight || window.innerHeight) + 40, duration: d, delay, ease: 'none', repeat: -1 });
			});
		});
		return () => ctx.revert();
	}, [hearts]);

	return (
		<div ref={ref} aria-hidden className={className} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
			{hearts.map(h => (
				<div key={h.i} data-heart data-duration={h.duration} data-delay={h.delay} style={{
					position: 'absolute', left: h.left, top: -20, opacity: h.opacity,
					filter: 'drop-shadow(0 2px 6px rgba(255,255,255,0.25))'
				}}>
					<svg width={h.size} height={h.size} viewBox="0 0 200 200" fill="none" aria-hidden>
						<path d="M100 170C60 140 30 115 30 80C30 60 45 45 65 45C80 45 90 52 100 65C110 52 120 45 135 45C155 45 170 60 170 80C170 115 140 140 100 170Z" fill="#FFFFFF"/>
					</svg>
				</div>
			))}
		</div>
	);
}
