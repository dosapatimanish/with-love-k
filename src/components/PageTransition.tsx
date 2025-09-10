"use client";

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function PageTransition() {
	const ref = useRef<HTMLDivElement | null>(null);
	const [visible, setVisible] = useState(true);

	useEffect(() => {
		const onLoaded = () => {
			if (!ref.current) return;
			const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });
			tl.set(ref.current, { yPercent: -100, opacity: 1 });
			tl.to(ref.current, { yPercent: 0, duration: 0.45 });
			tl.to(ref.current, { yPercent: 100, duration: 0.55, delay: 0.05, onComplete: () => setVisible(false) });
		};
		window.addEventListener('love:loaded', onLoaded, { once: true });
		return () => window.removeEventListener('love:loaded', onLoaded);
	}, []);

	if (!visible) return null;

	return (
		<div ref={ref} style={{
			position: 'fixed', inset: 0,
			background: 'linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0.04))',
			zIndex: 9998,
			pointerEvents: 'none'
		}}/>
	);
}
