"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function AnimeBanner() {
	const ref = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!ref.current) return;
		const ctx = gsap.context(() => {
			gsap.fromTo('.slash', { scaleX: 0 }, { scaleX: 1, transformOrigin: '0% 50%', duration: 0.6, stagger: 0.1, ease: 'power2.out' });
			gsap.fromTo('.kanji', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' });
		});
		return () => ctx.revert();
	}, []);

	return (
		<section ref={ref} className="section" style={{ paddingTop: 40, paddingBottom: 40 }}>
			<div className="container" style={{ position: 'relative' }}>
				<div style={{ display: 'grid', gap: 10, textAlign: 'center' }}>
					<div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
						<div className="slash" style={{ width: 60, height: 2, background: '#fff' }} />
						<div className="slash" style={{ width: 40, height: 2, background: '#fff', opacity: 0.6 }} />
						<div className="slash" style={{ width: 80, height: 2, background: '#fff', opacity: 0.8 }} />
					</div>
					<div className="kanji" style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, letterSpacing: '0.2em' }}>
						愛と影 — Love & Shadow
					</div>
				</div>
			</div>
		</section>
	);
}
