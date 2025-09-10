"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const quotes = [
	"In a world of noise, your silence is my favorite song.",
	"We met by chance, we stay by choice.",
	"Your kindness is the plot twist my life needed.",
	"Even in grayscale, you color my world.",
	"In every lifetime, I will find you sooner.",
	"Love is the courage to be ordinary together.",
	"Home is the way you look at me in crowded rooms.",
	"I keep choosing you in small ways, daily and forever."
];

export function QuotesMarquee() {
	const wrapRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!wrapRef.current) return;
		const ctx = gsap.context(() => {
			const inner = wrapRef.current!.querySelector('.marquee-inner') as HTMLDivElement;
			if (!inner) return;
			const width = inner.scrollWidth / 2;
			gsap.fromTo(
				inner,
				{ x: 0 },
				{ x: -width, duration: 26, ease: 'none', repeat: -1 },
			);
			gsap.to('.marquee-item', { opacity: 0.8, duration: 1.5, yoyo: true, repeat: -1, stagger: 0.4, ease: 'sine.inOut' });
		});
		return () => ctx.revert();
	}, []);

	return (
		<div style={{ overflow: 'hidden', borderTop: '1px solid #1f1f1f', borderBottom: '1px solid #1f1f1f' }}>
			<div ref={wrapRef} className="container" style={{ padding: '28px 0', opacity: 0.95 }}>
				<div className="marquee-inner" style={{ display: 'flex', gap: 32, whiteSpace: 'nowrap' }}>
					{[...quotes, ...quotes].map((q, i) => (
						<span key={i} className="mono marquee-item" style={{ color: '#ffffffc9', fontSize: 14 }}>
							{q}
						</span>
					))}
				</div>
			</div>
		</div>
	);
} 