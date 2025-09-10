"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

function withFaces(url: string) {
	const hasQuery = url.includes('?');
	const join = hasQuery ? '&' : '?';
	return `${url}${join}crop=faces&facepad=2`;
}

const slides = [
	{ src: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=1600&auto=format&fit=crop', alt: 'Torii gate', caption: '神社 — Shrine' },
	{ src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop', alt: 'Kyoto alley', caption: '京都 — Kyoto' },
	{ src: withFaces('https://images.unsplash.com/photo-1605773433673-f46852ff81c9?q=80&w=1600&auto=format&fit=crop'), alt: 'Portrait', caption: '顔 — Faces' }
];

export function HeroCarousel() {
	const ref = useRef<HTMLDivElement | null>(null);
	const intervalRef = useRef<number | null>(null);

	useEffect(() => {
		if (!ref.current) return;
		const items = Array.from(ref.current.querySelectorAll('.slide')) as HTMLElement[];
		if (items.length === 0) return;

		// Initialize visibility
		items.forEach((el, i) => gsap.set(el, { opacity: i === 0 ? 1 : 0 }));
		let index = 0;
		const cycle = () => {
			const prev = items[index];
			index = (index + 1) % items.length;
			const next = items[index];
			gsap.to(prev, { opacity: 0, duration: 0.8, ease: 'power2.out' });
			gsap.to(next, { opacity: 1, duration: 0.8, ease: 'power2.out' });
		};

		intervalRef.current = window.setInterval(cycle, 2800);
		return () => {
			if (intervalRef.current) window.clearInterval(intervalRef.current);
		};
	}, []);

	return (
		<div style={{ position: 'relative', height: 220, borderRadius: 16, overflow: 'hidden' }}>
			{slides.map((s, i) => (
				<div key={i} className="slide" style={{ position: 'absolute', inset: 0 }}>
					<img alt={s.alt} src={s.src} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', filter: 'grayscale(100%) contrast(115%)' }} />
					<div style={{ position: 'absolute', left: 12, bottom: 8, background: 'rgba(0,0,0,0.4)', padding: '6px 10px', borderRadius: 999, fontSize: 12 }}>
						{s.caption}
					</div>
				</div>
			))}
		</div>
	);
}
