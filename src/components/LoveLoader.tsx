"use client";

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function LoveLoader() {
	const overlayRef = useRef<HTMLDivElement | null>(null);
	const heartRef = useRef<SVGPathElement | null>(null);
	const [progress, setProgress] = useState(0);
	const [done, setDone] = useState(false);

	useEffect(() => {
		const bodyOriginal = document.body.style.overflow;
		document.body.style.overflow = 'hidden';

		const ctx = gsap.context(() => {
			const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

			// Heart pulse
			tl.to(heartRef.current, { scale: 1.12, transformOrigin: '50% 50%', duration: 0.5, repeat: -1, yoyo: true }, 0);

			// Simulated loading progress 0 -> 100
			const progressObj = { p: 0 } as { p: number };
			tl.to(progressObj, {
				p: 100,
				duration: 2.2,
				ease: 'power1.inOut',
				onUpdate: () => setProgress(Math.round(progressObj.p))
			}, 0);

			// Draw heart stroke animation using strokeDashoffset
			if (heartRef.current) {
				const length = heartRef.current.getTotalLength();
				heartRef.current.style.strokeDasharray = String(length);
				heartRef.current.style.strokeDashoffset = String(length);
				tl.to(heartRef.current, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.out' }, 0);
			}

			// Exit/fade overlay after load
			tl.to(overlayRef.current, { opacity: 0, duration: 0.6, ease: 'power2.out', onComplete: () => {
				setDone(true);
				window.dispatchEvent(new CustomEvent('love:loaded'));
			}}, 2.3);
		});

		return () => {
			ctx.revert();
			document.body.style.overflow = bodyOriginal;
		};
	}, []);

	if (done) return null;

	return (
		<div ref={overlayRef} style={{
			position: 'fixed', inset: 0, background: 'var(--bg)', color: 'var(--fg)',
			display: 'grid', placeItems: 'center', zIndex: 9999
		}}>
			<div style={{ display: 'grid', gap: 18, placeItems: 'center', textAlign: 'center' }}>
				<svg width="120" height="120" viewBox="0 0 200 200" fill="none" aria-hidden>
					<path
						ref={heartRef}
						d="M100 170C60 140 30 115 30 80C30 60 45 45 65 45C80 45 90 52 100 65C110 52 120 45 135 45C155 45 170 60 170 80C170 115 140 140 100 170Z"
						stroke="white"
						strokeOpacity="0.9"
						strokeWidth="6"
						fill="transparent"
					/>
				</svg>
				<div className="mono" style={{ color: 'var(--muted)', fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
					Loading love
				</div>
				<div style={{ fontFamily: 'Playfair Display, serif', fontSize: 28, fontWeight: 700 }}>
					{progress}%
				</div>
			</div>
		</div>
	);
}
