"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined' && gsap.core) {
	gsap.registerPlugin(ScrollTrigger);
}

function withFaces(url: string) {
	const hasQuery = url.includes('?');
	const join = hasQuery ? '&' : '?';
	return `${url}${join}crop=faces&facepad=2&w=1600`;
}

const panels = [
	{ src: 'https://images.unsplash.com/photo-1669846774756-ad6191e86bdf?q=80&w=1600&auto=format&fit=crop', label: '影 — Shadow', pos: '50% 35%' },
	{ src: withFaces('https://images.unsplash.com/photo-1605773433673-f46852ff81c9?q=80&auto=format&fit=crop&ixlib=rb-4.1.0'), label: '顔 — Faces', pos: '50% 40%' },
	{ src: 'https://images.unsplash.com/photo-1625496623803-423eebb293af?q=80&w=1600&auto=format&fit=crop', label: '灯 — Lantern', pos: '50% 50%' }
];

export function GothicHeroGallery() {
	const ref = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!ref.current) return;
		const ctx = gsap.context(() => {
			const rows = gsap.utils.toArray(ref.current!.querySelectorAll('.ghg-row')) as HTMLElement[];
			rows.forEach((row, i) => {
				gsap.fromTo(row, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: i * 0.06, ease: 'power2.out' });
			});

			const imgs = Array.from(ref.current!.querySelectorAll<HTMLImageElement>('.ghg-panel img'));
			imgs.forEach(img => img.style.willChange = 'transform');
			const setters = imgs.map(img => ({
				setX: gsap.quickTo(img, 'x', { duration: 0.4, ease: 'sine.out', overwrite: true }),
				setY: gsap.quickTo(img, 'y', { duration: 0.4, ease: 'sine.out', overwrite: true })
			}));

			let rect = ref.current!.getBoundingClientRect();
			const onResize = () => { rect = ref.current!.getBoundingClientRect(); };
			const onMove = (e: MouseEvent) => {
				const x = (e.clientX - rect.left) / rect.width - 0.5;
				const y = (e.clientY - rect.top) / rect.height - 0.5;
				for (const s of setters) {
					s.setX(x * 10);
					s.setY(y * 6);
				}
			};
			window.addEventListener('resize', onResize, { passive: true });
			ref.current!.addEventListener('mousemove', onMove, { passive: true });
			return () => {
				ref.current && ref.current.removeEventListener('mousemove', onMove as any);
				window.removeEventListener('resize', onResize as any);
			};
		});
		return () => ctx.revert();
	}, []);

	return (
		<div ref={ref} className="container" style={{ marginTop: 24 }}>
			<div className="ghg-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
				{panels.map((p, i) => (
					<div key={i} className="ghg-panel" style={{ position: 'relative', height: 180, overflow: 'hidden', borderRadius: 14 }}>
						<img alt={p.label} src={p.src} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos, filter: 'grayscale(100%) contrast(120%)' }} />
						<div style={{ position: 'absolute', right: 10, bottom: 8, fontSize: 12, letterSpacing: '0.2em', background: 'rgba(0,0,0,0.4)', padding: '4px 8px', borderRadius: 999 }}>{p.label}</div>
					</div>
				))}
			</div>
		</div>
	);
}
