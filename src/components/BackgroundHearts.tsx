"use client";

import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { HeartIcon } from './HeartIcon';

export function BackgroundHearts() {
	const ref = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!ref.current) return;
		const ctx = gsap.context(() => {
			const items = gsap.utils.toArray(ref.current!.querySelectorAll('.bg-heart')) as HTMLElement[];
			items.forEach((el, i) => {
				gsap.to(el, { y: gsap.utils.random(-20, 20), x: gsap.utils.random(-12, 12), duration: gsap.utils.random(4, 7), repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.2 });
			});
		});
		return () => ctx.revert();
	}, []);

	const hearts = useMemo(() => {
		return [
			{ top: '12%', left: '10%', opacity: 0.08, size: 28 },
			{ top: '22%', left: '74%', opacity: 0.06, size: 22 },
			{ top: '82%', left: '16%', opacity: 0.07, size: 26 },
			{ top: '88%', left: '86%', opacity: 0.05, size: 34 }
		];
	}, []);

	return (
		<div ref={ref} aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
			{hearts.map((h, i) => (
				<div key={i} className="bg-heart" style={{ position: 'absolute', top: h.top, left: h.left, opacity: h.opacity }}>
					<HeartIcon size={h.size} />
				</div>
			))}
		</div>
	);
}
